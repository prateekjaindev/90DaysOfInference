import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../config/site';

export interface PublishedDay {
  day: number;
  title: string;
  phase: (typeof SITE.phases)[number]['id'];
  summary: string;
  publishedDate: Date;
  tags: string[];
  draft: boolean;
  entry: CollectionEntry<'days'>;
}

/**
 * Loads all non-draft day entries (drafts too in `npm run dev`), enforces unique day numbers (1..90),
 * and returns them sorted ascending by day.
 */
export async function getPublishedDays(): Promise<PublishedDay[]> {
  const entries = await getCollection('days', ({ data }) => import.meta.env.DEV || !data.draft);

  const seen = new Set<number>();
  const days: PublishedDay[] = [];

  for (const entry of entries) {
    const { day, title, phase, summary, publishedDate, tags, draft } = entry.data;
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
      draft,
      entry,
    });
  }

  return days.sort((a, b) => a.day - b.day);
}

export function padDay(day: number): string {
  return String(day).padStart(2, '0');
}
