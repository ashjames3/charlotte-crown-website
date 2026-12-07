import { getCollection, type CollectionEntry } from 'astro:content';

export type EventEntry = CollectionEntry<'events'>;

const TZ = 'America/New_York';

export async function allEvents() {
  const list = await getCollection('events');
  return list.sort((a, b) => a.data.start.getTime() - b.data.start.getTime());
}

// Upcoming is decided again in the browser (see EventCard / countdown scripts),
// so the site never needs a rebuild just because a date passed.
export function isPast(e: EventEntry, now = new Date()) {
  return (e.data.end ?? e.data.start).getTime() < now.getTime();
}

export const fmt = {
  month: (d: Date) => d.toLocaleString('en-US', { month: 'short', timeZone: TZ }),
  day: (d: Date) => d.toLocaleString('en-US', { day: 'numeric', timeZone: TZ }),
  long: (d: Date) => d.toLocaleString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: TZ }),
  time: (d: Date) => d.toLocaleString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: TZ }),
};

export function timeRange(e: EventEntry) {
  return e.data.end ? `${fmt.time(e.data.start)} – ${fmt.time(e.data.end)}` : fmt.time(e.data.start);
}
