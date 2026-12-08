# Interactive Gujarati Wedding Invitation

React + Vite + Tailwind + Framer Motion. Tap-to-open flow: envelope intro, then an event-selection screen with three cards, then a dedicated full-screen invitation for each event (Engagement, Sangeet, Wedding) with a back button.

## Run

```bash
npm install
npm run dev      # local development
npm run build    # production build in /dist
```

## Deploy to Vercel

Import the repo into Vercel (framework preset: Vite). `vercel.json` is included. No environment variables or backend are needed.

## What to replace before sharing

Everything lives in **`src/data/weddingData.js`**. Values marked `PLACEHOLDER` must be replaced:

- Couple names and family line
- Each event's `startISO` / `endISO`. Use an ISO timestamp with the UTC offset, for example `2027-01-01T18:00:00+05:30`. The dates in the file are development placeholders, not real dates.
- `timeLabel`, `venueName`, `address`, `muhurat` (set `muhurat` to `null` to hide it)
- Closing wording (shown as the footer of the event-selection screen)
- Each event's `cardTagline` (the short descriptor on its card)

## Music

Add four files (paths can be changed in `audioTracks`):

```
public/audio/home.mp3         subtle ambient track for the event-selection screen
public/audio/engagement.mp3
public/audio/sangeet.mp3
public/audio/wedding.mp3
```

Tips: use 128 kbps MP3s that loop cleanly, ideally under 3 MB each.

How it behaves:

- The envelope tap is the user gesture that unlocks audio and starts the `home` track.
- Opening an event crossfades to that event's track; going back crossfades to `home`. Only the active screen's track is audible (the old one fades out while the new one fades in, about 1.4 s, configurable via `music.crossfadeMs`).
- Re-selecting the track that is already playing never restarts it.
- Missing or broken files are skipped quietly. If `home.mp3` is absent the event list is simply silent.
- The mute choice is stored in `sessionStorage` and applies to every screen.
- iOS Safari ignores programmatic volume, so on iPhones the crossfade becomes a clean cut. This is a platform limit.

## Structure

```
src/
  screens/     HomeScreen, EngagementScreen, SangeetScreen, WeddingScreen
  components/  EnvelopeIntro, EventCard, EventScreen (shell + back button),
               MusicControl, CountdownTimer, EventDetails, AddToCalendar,
               GoogleMapsButton, FloatingDecorations, CoupleNames, RevealText,
               Ornaments (SVG art)
  hooks/       useWeddingMusic, useScreenNav, useCountdown
  data/        weddingData.js
  utils/       calendar.js (.ics), format.js (dates, Maps URL)
```

Navigation is plain React state (`useScreenNav`) plus the History API, so the phone's system back gesture returns from an event to the event list. There is no page-level scrolling and no scroll detection. Each screen scrolls inside itself only when its content is taller than the phone.

Fonts (Cormorant Garamond, Great Vibes, Jost, Bebas Neue, Cinzel) load from Google Fonts in `index.html`.

Reduced-motion: animations are shortened or disabled when the device asks for it.
