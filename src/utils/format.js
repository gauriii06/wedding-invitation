/** Formats the date of an event in its own time zone (IST by default). */
export function formatEventDate(event, timeZone = 'Asia/Kolkata') {
  if (event.dateLabel) return event.dateLabel;
  const d = new Date(event.startISO);
  if (Number.isNaN(d.getTime())) return 'DATE_PLACEHOLDER';
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone,
  }).format(d);
}

/** Compact date for cards, e.g. "Fri, 1 Jan 2027". */
export function formatCardDate(event, timeZone = 'Asia/Kolkata') {
  if (event.dateLabel) return event.dateLabel;
  const d = new Date(event.startISO);
  if (Number.isNaN(d.getTime())) return 'DATE_PLACEHOLDER';
  return new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone }).format(d);
}

export function formatShortDate(event, timeZone = 'Asia/Kolkata') {
  const d = new Date(event.startISO);
  if (Number.isNaN(d.getTime())) return { day: '--', month: '---', weekday: '---' };
  const f = (opts) => new Intl.DateTimeFormat('en-IN', { ...opts, timeZone }).format(d);
  return {
    day: f({ day: '2-digit' }),
    month: f({ month: 'short' }).toUpperCase(),
    weekday: f({ weekday: 'short' }).toUpperCase(),
  };
}

export function mapsDirectionsUrl(address) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
}
