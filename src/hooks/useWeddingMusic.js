import { useCallback, useEffect, useRef, useState } from 'react';

const MUTE_KEY = 'wedding-invite:muted';

function readMuted() {
  try {
    return sessionStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

function writeMuted(value) {
  try {
    sessionStorage.setItem(MUTE_KEY, value ? '1' : '0');
  } catch {
    /* storage unavailable (private mode) – ignore */
  }
}

/** iOS Safari ignores programmatic volume changes; detect so we can degrade to hard cuts. */
function volumeIsSettable() {
  try {
    const a = new Audio();
    a.volume = 0.5;
    return a.volume === 0.5;
  } catch {
    return false;
  }
}

/**
 * Reusable music manager.
 *
 *   const music = useWeddingMusic({ tracks, masterVolume, crossfadeMs });
 *   music.unlock('engagement')   // call inside the envelope tap (user gesture)
 *   music.setTrack('sangeet')    // crossfades from whatever is playing
 *   music.toggleMute()
 *
 * - One <audio> element per track; only the active one is audible.
 * - Re-selecting the current track is a no-op (no restarts).
 * - Missing or broken files are skipped quietly.
 */
export function useWeddingMusic({ tracks, masterVolume = 0.7, crossfadeMs = 1800 }) {
  const audios = useRef({});
  const gains = useRef({}); // per-track fade level 0..1
  const tweens = useRef({}); // per-track rAF id
  const failed = useRef(new Set());
  const primed = useRef({}); // per-track promise that resolves when the element is unlocked
  const canFade = useRef(true);
  const current = useRef(null);
  const desired = useRef(null);
  const unlocked = useRef(false);
  const mutedRef = useRef(readMuted());

  const [muted, setMuted] = useState(mutedRef.current);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  const applyVolume = useCallback(
    (id) => {
      const a = audios.current[id];
      if (!a) return;
      const g = gains.current[id] ?? 0;
      if (canFade.current) {
        a.volume = Math.min(1, Math.max(0, g * masterVolume));
        a.muted = mutedRef.current;
      } else {
        a.muted = mutedRef.current || g === 0;
      }
    },
    [masterVolume]
  );

  const tween = useCallback(
    (id, to, ms, done) => {
      cancelAnimationFrame(tweens.current[id]);
      const from = gains.current[id] ?? 0;
      if (!canFade.current || ms <= 0 || from === to) {
        gains.current[id] = to;
        applyVolume(id);
        done?.();
        return;
      }
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / ms);
        const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        gains.current[id] = from + (to - from) * eased;
        applyVolume(id);
        if (p < 1) tweens.current[id] = requestAnimationFrame(step);
        else done?.();
      };
      tweens.current[id] = requestAnimationFrame(step);
    },
    [applyVolume]
  );

  const ensureAudio = useCallback(
    (id) => {
      if (audios.current[id]) return audios.current[id];
      const src = tracks[id];
      if (!src) return null;
      const a = new Audio();
      a.preload = 'auto';
      a.loop = true;
      a.volume = 0;
      a.addEventListener('error', () => {
        failed.current.add(id);
      });
      a.src = src;
      audios.current[id] = a;
      gains.current[id] = 0;
      return a;
    },
    [tracks]
  );

  const stopTrack = useCallback(
    (id) => {
      const a = audios.current[id];
      if (!a) return;
      tween(id, 0, crossfadeMs, () => {
        if (current.current !== id) a.pause();
      });
    },
    [tween, crossfadeMs]
  );

  const startTrack = useCallback(
    async (id) => {
      const a = ensureAudio(id);
      if (!a || failed.current.has(id)) return false;
      try {
        await primed.current[id]; // wait for gesture-priming pause to finish
        if (desired.current !== id) return false; // superseded while waiting
        await a.play();
        setPlaying(true);
        tween(id, 1, crossfadeMs);
        return true;
      } catch {
        failed.current.add(id);
        return false;
      }
    },
    [ensureAudio, tween, crossfadeMs]
  );

  const switchTo = useCallback(
    async (id) => {
      desired.current = id;
      if (!unlocked.current) return;
      if (current.current === id) return; // never restart the same track
      const previous = current.current;
      current.current = id;
      if (previous) stopTrack(previous);
      const ok = await startTrack(id);
      if (!ok && current.current === id) current.current = null;
    },
    [startTrack, stopTrack]
  );

  /** Must run inside a user gesture (the envelope tap). */
  const unlock = useCallback(
    (firstId) => {
      if (unlocked.current) return;
      unlocked.current = true;
      canFade.current = volumeIsSettable();
      setStarted(true);
      desired.current = firstId;

      // Prime every element inside the gesture so later programmatic play() works on iOS.
      Object.keys(tracks).forEach((id) => {
        const a = ensureAudio(id);
        if (!a) return;
        if (id === firstId) {
          primed.current[id] = Promise.resolve();
          return;
        }
        a.muted = true;
        primed.current[id] = a
          .play()
          .then(() => {
            a.pause();
            a.currentTime = 0;
            a.muted = mutedRef.current;
          })
          .catch(() => {
            failed.current.add(id);
          });
      });

      current.current = firstId;
      const a = ensureAudio(firstId);
      if (!a) return;
      a.muted = mutedRef.current;
      a.play()
        .then(() => {
          setPlaying(true);
          tween(firstId, 1, 1200);
        })
        .catch(() => {
          failed.current.add(firstId);
          current.current = null;
        });
    },
    [tracks, ensureAudio, tween]
  );

  const toggleMute = useCallback(() => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    writeMuted(next);
    setMuted(next);
    Object.keys(audios.current).forEach(applyVolume);
  }, [applyVolume]);

  // Pause when the tab is hidden, resume when it returns.
  useEffect(() => {
    const onVisibility = () => {
      const id = current.current;
      const a = id && audios.current[id];
      if (!a) return;
      if (document.hidden) a.pause();
      else if (unlocked.current) a.play().catch(() => {});
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Full cleanup on unmount.
  useEffect(() => {
    const tweenMap = tweens.current;
    const audioMap = audios.current;
    return () => {
      Object.values(tweenMap).forEach((id) => cancelAnimationFrame(id));
      Object.values(audioMap).forEach((a) => {
        a.pause();
        a.removeAttribute('src');
        a.load();
      });
    };
  }, []);

  return { unlock, setTrack: switchTo, toggleMute, muted, started, playing };
}
