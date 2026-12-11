import type { Segment } from '@/lib/types';

/**
 * Home section content (pages table, page "home"). Every field the redesign added is optional: a section falls back to
 * the design text (screens/home.md) when the CMS has none, so older content and the static snapshot keep rendering.
 */
export interface Cta {
  label: string;
  href: string;
}

export interface HeroContent {
  headline: Segment[];
  lead: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  /** "Built for people on the move" / "Riders, senders and businesses" next to the avatars. */
  audienceTitle?: string;
  audienceText?: string;
}

export interface ProductItem {
  key: 'bus' | 'payment' | string;
  title: string;
  text: string;
  journey: string[];
  features: string[];
  cta: Cta;
  /** Chip on the video ("In development"). */
  status?: string;
}

export interface ProductsContent {
  chip?: string;
  title: Segment[];
  intro: string;
  /** "products" after the "02" counter. */
  countLabel?: string;
  items: ProductItem[];
}

/** "Product overview": the bus fare route map. */
export interface BusFareContent {
  chip?: string;
  title: Segment[];
  lead: string;
  hint?: string;
  /** Alt text of the route map (it carries the passenger / bus / operator story). */
  mapAlt?: string;
}

/** "How it works": the four money transfer steps. */
export interface PaymentContent {
  chip?: string;
  title: Segment[];
  lead: string;
  steps: { no: string; label: string; text?: string }[];
}

export interface FocusContent {
  chip?: string;
  title: Segment[];
  description: string;
  pillars: { icon: string; word: string; title: string; text: string }[];
  cta?: Cta;
}

export interface ProjectsContent {
  chip?: string;
  title: Segment[];
  lead: string;
  linkLabel?: string;
}

export interface FaqContent {
  chip?: string;
  /** Old shape: one line per segment. */
  titleLines?: Segment[];
  title?: Segment[];
  lead: string;
  contactLabel?: string;
  contactHref?: string;
}

export interface BlogContent {
  /** Slugs of the posts shown in the Home blog tiles (in order). Falls back to the newest posts. */
  postSlugs?: string[];
  title: Segment[];
  lead: string;
  linkLabel: string;
  linkHref: string;
  readLabel?: string;
}
