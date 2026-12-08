import { useCallback, useEffect, useState } from 'react';

/**
 * Tiny screen navigator: 'home' or one event id.
 * Each screen change pushes a history entry, so the phone's system back
 * gesture/button returns to the event list instead of leaving the site.
 */
export function useScreenNav(eventIds) {
  const [screen, setScreen] = useState('home');

  useEffect(() => {
    try {
      window.history.replaceState({ screen: 'home' }, '');
    } catch {
      /* history unavailable – state-only navigation still works */
    }
    const onPop = (e) => {
      const next = e.state?.screen;
      setScreen(eventIds.includes(next) ? next : 'home');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const open = useCallback(
    (id) => {
      if (!eventIds.includes(id)) return;
      try {
        window.history.pushState({ screen: id }, '');
      } catch {
        /* ignore */
      }
      setScreen(id);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const back = useCallback(() => {
    if (window.history.state?.screen && window.history.state.screen !== 'home') window.history.back();
    else setScreen('home');
  }, []);

  return { screen, open, back };
}
