import { getCollection } from 'astro:content';
import { SITE } from '../config/site';

export interface PublishedDay {
  day: number;
  title: string;
  phase: (typeof SITE.phases)[number]['id'];
  summary: string;
  publishedDate: Date;
  tags: string[];
}

/**
 * Loads all non-draft day entries, enforces unique day numbers (1..90),
 * and returns them sorted ascending by day.
 */
export async function getPublishedDays(): Promise<PublishedDay[]> {
  const entries = await getCollection('days', ({ data }) => !data.draft);

  const seen = new Set<number>();
  const days: PublishedDay[] = [];

  for (const entry of entries) {
    const { day, title, phase, summary, publishedDate, tags } = entry.data;
    if (seen.has(day)) {
      throw new Error(`Duplicate day number found in content collection: Day ${day} (${entry.id})`);
    }
    seen.add(day);
    days.push({
      day,
      title,
      phase,
      summary,
      publishedDate,
      tags,
    });
  }

  return days.sort((a, b) => a.day - b.day);
}

export function padDay(day: number): string {
  return String(day).padStart(2, '0');
}
