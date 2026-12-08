import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import EnvelopeIntro from './components/EnvelopeIntro';
import MusicControl from './components/MusicControl';
import HomeScreen from './screens/HomeScreen';
import EngagementScreen from './screens/EngagementScreen';
import SangeetScreen from './screens/SangeetScreen';
import WeddingScreen from './screens/WeddingScreen';
import { useWeddingMusic } from './hooks/useWeddingMusic';
import { useScreenNav } from './hooks/useScreenNav';
import { EVENT_IDS, audioTracks, couples, eventById, music as musicConfig, screenMusic } from './data/weddingData';

const EVENT_SCREENS = {
  engagement: EngagementScreen,
  sangeet: SangeetScreen,
  wedding: WeddingScreen,
};
const CONTROL_TONE = { home: 'light', engagement: 'light', sangeet: 'dark', wedding: 'royal' };

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const { screen, open, back } = useScreenNav(EVENT_IDS);

  const music = useWeddingMusic({
    tracks: audioTracks,
    masterVolume: musicConfig.masterVolume,
    crossfadeMs: musicConfig.crossfadeMs,
  });
  const { unlock, setTrack, started } = music;

  // The envelope tap is the user gesture that unlocks audio; it starts the ambient home track.
  const handleOpen = useCallback(() => unlock(screenMusic.home), [unlock]);
  const handleDone = useCallback(() => setIntroDone(true), []);

  // One track per screen. setTrack ignores the track that is already playing.
  useEffect(() => {
    if (started) setTrack(screenMusic[screen]);
  }, [screen, started, setTrack]);

  const EventScreenComponent = EVENT_SCREENS[screen];

  return (
    <>
      <AnimatePresence>
        {!introDone && <EnvelopeIntro key="intro" couples={couples} onOpen={handleOpen} onDone={handleDone} />}
      </AnimatePresence>

      <MusicControl
        visible={started && introDone}
        muted={music.muted}
        playing={music.playing}
        onToggle={music.toggleMute}
        tone={CONTROL_TONE[screen]}
      />

      {introDone && (
        <AnimatePresence mode="wait">
          {EventScreenComponent ? (
            <EventScreenComponent key={screen} event={eventById[screen]} onBack={back} />
          ) : (
            <HomeScreen key="home" onOpen={open} />
          )}
        </AnimatePresence>
      )}
    </>
  );
}
