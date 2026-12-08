import { useEffect, useState } from 'react';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

function compute(targetMs) {
  const diff = Math.max(0, targetMs - Date.now()); // never negative
  return {
    days: Math.floor(diff / DAY),
    hours: Math.floor((diff % DAY) / HOUR),
    minutes: Math.floor((diff % HOUR) / MINUTE),
    seconds: Math.floor((diff % MINUTE) / SECOND),
    started: diff === 0,
    invalid: false,
  };
}

/**
 * Counts down to an ISO-8601 timestamp that carries a UTC offset, e.g.
 * "2027-01-01T18:00:00+05:30". Because the offset is part of the string, the
 * result is identical for guests in every time zone.
 */
export function useCountdown(targetISO) {
  const targetMs = Date.parse(targetISO);
  const invalid = Number.isNaN(targetMs);
  const [state, setState] = useState(() =>
    invalid ? { days: 0, hours: 0, minutes: 0, seconds: 0, started: false, invalid: true } : compute(targetMs)
  );

  useEffect(() => {
    if (invalid) return undefined;
    setState(compute(targetMs));
    const id = setInterval(() => {
      const next = compute(targetMs);
      setState(next);
      if (next.started) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [targetMs, invalid]);

  return state;
}
