import type { APIRoute } from 'astro';
import { SITE, getStatusCopy } from '../config/site';
import { getPublishedDays } from '../utils/days';

export const GET: APIRoute = async () => {
  const publishedDays = await getPublishedDays();
  const statusCopy = getStatusCopy(publishedDays.length);

  const authorLinks = [
    `- GitHub: ${SITE.social.github}`,
    `- X: ${SITE.social.x}`,
    ...(SITE.social.linkedin ? [`- LinkedIn: ${SITE.social.linkedin}`] : []),
    `- Email: ${SITE.social.email}`,
  ].join('\n');

  const roadmapLines = SITE.phases
    .map(
      (phase) =>
        `- Days ${phase.startDay}–${phase.endDay}, ${phase.title}: ${phase.topics.join(', ')}`,
    )
    .join('\n');

  const dailyFormatLines = SITE.dailyStructure
    .map((item) => `- ${item.title}: ${item.description}`)
    .join('\n');

  const publishedSection =
    publishedDays.length > 0
      ? [
          '## Published days',
          '',
          ...publishedDays.map(
            (entry) =>
              `- Day ${entry.day}: [${entry.title}](${SITE.url}/days/${entry.day}/) (${entry.publishedDate.toISOString().slice(0, 10)}) — ${entry.summary}`,
          ),
        ].join('\n')
      : [
          '## Published days',
          '',
          'No daily lessons are published yet. All phases are currently coming soon.',
        ].join('\n');

  const body = [
    `# ${SITE.title}`,
    '',
    `> ${SITE.description}`,
    '',
    `Canonical site: ${SITE.url}/`,
    `Source repository: ${SITE.social.repo}`,
    `Author: ${SITE.author.name}`,
    `Status: ${statusCopy}`,
    'Licence: MIT for code, CC BY 4.0 for lessons and content',
    '',
    '## Who it is for',
    '',
    'DevOps, platform, and SRE engineers learning how to serve LLMs reliably in production.',
    'Helpful to know: Linux, containers, basic Kubernetes, and some Python. No ML background needed.',
    '',
    '## Roadmap',
    '',
    roadmapLines,
    '',
    'Note: the roadmap may change as the project progresses.',
    '',
    '## What each day will include',
    '',
    dailyFormatLines,
    '',
    publishedSection,
    '',
    '## Links',
    '',
    authorLinks,
    `- Repository: ${SITE.social.repo}`,
    `- Sitemap: ${SITE.url}/sitemap-index.xml`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
