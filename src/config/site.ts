export interface Phase {
  id: 'foundations' | 'serving-engines' | 'production' | 'scaling' | 'capstone';
  number: number;
  label: string;
  title: string;
  startDay: number;
  endDay: number;
  columns: number;
  topics: readonly string[];
}

export interface SocialLinks {
  github: string;
  repo: string;
  x: string;
  linkedin: string | null;
  email: string;
}

export interface AuthorConfig {
  name: string;
  initials: string;
  xHandle: string;
  /** 2-sentence bio to be filled in later. Kept null to avoid inventing details. */
  bio: string | null;
  /** Path under /public (e.g. "/images/prateek.jpg"), or null for initials fallback. */
  photo: string | null;
  photoAlt: string;
}

export const SITE = {
  title: '90 Days of Inference',
  seoTitle: '90 Days of Inference | LLM Serving for DevOps & SRE',
  description:
    'A public learning journey on serving LLMs in production for DevOps, platform, and SRE engineers. Covers KV cache, vLLM, SGLang, Kubernetes GPUs, scaling, and latency.',
  ogDescription:
    '90 days. 5 phases. Learn to serve LLMs in production from a DevOps perspective — tokens, KV cache, vLLM, SGLang, Kubernetes GPUs, observability, and scaling.',
  url: 'https://90daysofinference.com',
  ogImage: '/og-image.png',
  ogImageAlt: '90 Days of Inference — a 90-day grid tracking LLM inference in production',
  locale: 'en_US',
  totalDays: 90,
  heroLine: "Learn to serve LLMs in production, from a DevOps engineer's point of view.",
  statusLabelStarting: 'Starting soon.',
  statusLabelActive: 'In progress.',
  statusLabelComplete: 'Complete.',
  social: {
    github: 'https://github.com/prateekjaindev',
    repo: 'https://github.com/prateekjaindev/90DaysOfInference',
    x: 'https://x.com/prateekjain',
    linkedin: 'https://www.linkedin.com/in/prateekjaindev/',
    email: 'hello@prateekjain.dev',
  } satisfies SocialLinks,
  author: {
    name: 'Prateek Jain',
    initials: 'PJ',
    xHandle: '@prateekjain',
    bio: "I'm a DevSecOps Architect with 7+ years of experience in cloud, Kubernetes and CI/CD. I'm learning LLM inference because I want to understand how to run these models in production, and I'm sharing what I learn here.",
    photo: '/images/prateek.webp',
    photoAlt: 'Portrait of Prateek Jain',
  } satisfies AuthorConfig,
  phases: [
    {
      id: 'foundations',
      number: 1,
      label: 'P1',
      title: 'Foundations',
      startDay: 1,
      endDay: 20,
      columns: 4,
      topics: ['tokens', 'prefill and decode', 'KV cache', 'GPU memory', 'latency metrics'],
    },
    {
      id: 'serving-engines',
      number: 2,
      label: 'P2',
      title: 'Serving engines',
      startDay: 21,
      endDay: 45,
      columns: 5,
      topics: ['vLLM', 'SGLang', 'batching', 'prefix caching', 'quantization'],
    },
    {
      id: 'production',
      number: 3,
      label: 'P3',
      title: 'Production',
      startDay: 46,
      endDay: 70,
      columns: 5,
      topics: [
        'GPUs on Kubernetes',
        'autoscaling',
        'routing',
        'observability',
        'load testing',
        'cost per token',
      ],
    },
    {
      id: 'scaling',
      number: 4,
      label: 'P4',
      title: 'Scaling',
      startDay: 71,
      endDay: 85,
      columns: 3,
      topics: ['speculative decoding', 'multi-GPU', 'prefill/decode disaggregation'],
    },
    {
      id: 'capstone',
      number: 5,
      label: 'P5',
      title: 'Capstone',
      startDay: 86,
      endDay: 90,
      columns: 1,
      topics: ['deploy, benchmark and write up a full setup'],
    },
  ] as const satisfies readonly Phase[],
  dailyStructure: [
    {
      index: '01',
      title: 'The idea',
      description: 'One concept, explained in infrastructure terms without heavy math.',
    },
    {
      index: '02',
      title: 'A hands-on lab',
      description: 'Commands, manifests, or benchmarks you can run and inspect yourself.',
    },
    {
      index: '03',
      title: 'What broke',
      description: 'Notes from actual mistakes, bottlenecks, and confusing error messages.',
    },
    {
      index: '04',
      title: 'Useful links',
      description: 'Docs, talks, and posts that helped me understand the topic better.',
    },
  ],
} as const;

export function getStatusCopy(publishedCount: number): string {
  const clamped = Math.max(0, Math.min(publishedCount, SITE.totalDays));
  const suffix =
    clamped === 0
      ? SITE.statusLabelStarting
      : clamped >= SITE.totalDays
        ? SITE.statusLabelComplete
        : SITE.statusLabelActive;
  return `Day ${clamped} of ${SITE.totalDays}. ${suffix}`;
}
