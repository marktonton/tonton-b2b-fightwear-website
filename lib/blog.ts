import guideA02 from '../data/blog/boxing-shorts-vs-muay-thai-shorts.json';
import guideA03 from '../data/blog/long-sleeve-vs-short-sleeve-bjj-rash-guards.json';
import guideA04 from '../data/blog/vale-tudo-shorts-vs-compression-shorts.json';
import guideA05 from '../data/blog/wrestling-singlet-size-chart.json';
import guideA06 from '../data/blog/muay-thai-shorts-size-guide.json';
import guideA07 from '../data/blog/what-is-a-rash-guard.json';
import guideA08 from '../data/blog/what-are-compression-shirts-made-of.json';
import guideA09 from '../data/blog/what-do-compression-shorts-do.json';
import guideA10 from '../data/blog/best-wrestling-singlets-buying-guide.json';
import mmaVsMuayThai from '../data/blog/mma-shorts-vs-muay-thai-shorts.json';
import reorder from '../data/blog/club-fightwear-reorder-sheet.json';
import womensCapsule from '../data/blog/womens-custom-mma-fightwear-capsule-guide.json';
import orderTimeline from '../data/blog/custom-fightwear-order-timeline-2027-events.json';
import quoteComparison from '../data/blog/custom-fightwear-manufacturer-quote-comparison.json';
import ibjjf2027 from '../data/blog/2027-ibjjf-no-gi-uniform-rules-rash-guard-shorts.json';
import techPack from '../data/blog/custom-fightwear-tech-pack-mma-bjj-design-brief.json';
import skuAssortment from '../data/blog/custom-fightwear-sku-assortment-guide.json';
import qualityControl from '../data/blog/custom-fightwear-quality-control-checklist.json';
import gymLine from '../data/blog/custom-mma-gym-fightwear-line-planning-guide.json';
import highsplit from '../data/blog/custom-high-split-grappling-shorts-guide.json';
import sublimated from '../data/blog/sublimated-fightwear-printing-and-durability-guide.json';
import comparison from '../data/blog/custom-mma-fight-shorts-vs-2-in-1-grappling-shorts.json';
import grappling from '../data/blog/custom-no-gi-grappling-shorts-competition-guide.json';
import artwork from '../data/blog/custom-fightwear-artwork-production-guide.json';
import nogi from '../data/blog/custom-no-gi-bjj-uniform-specification-guide.json';
import sizing from '../data/blog/custom-mma-bjj-fightwear-sizing-guide.json';
import fabricFit from '../data/blog/custom-mma-bjj-fightwear-fabric-fit-guide.json';
import teamKits from '../data/blog/custom-mma-team-kits-buying-guide.json';
import capsule from '../data/blog/private-label-fightwear-brand-capsule-collection.json';
import academy from '../data/blog/custom-bjj-rash-guards-academy-buying-guide.json';
import selection from '../data/blog/how-to-choose-custom-mma-shorts.json';
import fabric from '../data/blog/how-to-choose-fabric-for-custom-rash-guards.json';
import printing from '../data/blog/sublimation-vs-heat-transfer-for-fightwear.json';
import construction from '../data/blog/mma-shorts-construction-guide.json';
import approval from '../data/blog/custom-fightwear-sample-approval-checklist.json';
import cost from '../data/blog/what-affects-custom-fightwear-cost.json';

export type BlogImage = { src: string; alt: string; caption: string };
export type BlogPost = {
  slug: string; title: string; seoTitle?: string; builderProduct?: string; category: string; description: string; answer: string;
  published: string; updated: string; author: string; hero: BlogImage; basis: string;
  sections: Array<{ id: string; title: string; paragraphs: string[]; bullets?: string[];
    links?: string[][];
    table?: { caption: string; columns: string[]; rows: string[][] }; image?: BlogImage }>;
  faqs: string[][]; related: string[]; links: string[][];
  sources: Array<{ label: string; url: string; note: string }>;
  download?: { href: string; label: string };
};
// Register one JSON content file here to publish another article. Dates live in the content.
export const BLOG_POSTS: BlogPost[] = [mmaVsMuayThai, guideA02, guideA03, guideA04, guideA05, guideA06, guideA07, guideA08, guideA09, guideA10, reorder, nogi, teamKits, womensCapsule, orderTimeline, quoteComparison, ibjjf2027, techPack, skuAssortment, qualityControl, gymLine, highsplit, sublimated, comparison, grappling, artwork, sizing, fabricFit, capsule, academy, selection, construction, fabric, printing, approval, cost];
export const getBlogPost = (slug: string) => BLOG_POSTS.find(post => post.slug === slug);
export const blogReadTime = (post: BlogPost) => {
  const words = [post.answer, ...post.sections.flatMap(section => [
    ...section.paragraphs, ...(section.bullets ?? []), ...(section.table?.rows.flat() ?? []),
  ]), ...post.faqs.flat()].join(' ').split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
};
