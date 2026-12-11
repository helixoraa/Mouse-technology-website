import { PolicyArticles } from '@/components/sections/Terms/PolicyArticles';

export interface PolicyContentData {
  heading: string;
  /** One paragraph, or several (RichText blocks: **bold**, [links](/path), "- " lists). */
  intro: string | string[];
  sidebarTitle: string;
  /** Each paragraph is a RichText block. */
  articles: { number: string; title: string; paragraphs: string[] }[];
}

/** Privacy policy body: the shared policy layout, keeping this page's #policy-<number> anchors. */
export function PolicyContent({ content }: { content?: PolicyContentData }) {
  if (!content) return null;
  return <PolicyArticles content={{ ...content, title: content.heading }} anchorPrefix="policy-" />;
}

export default PolicyContent;
