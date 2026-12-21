import { sports } from '../../lib/sports';
import { withPageSocialMetadata } from '../../lib/page-metadata';
import Garment from '../../components/Garment';

export const metadata = withPageSocialMetadata({
  title: {absolute:'Browse Custom Fightwear by Sport | TONTON Manufacturer'},
  description:'Compare custom wrestling, boxing, Muay Thai, BJJ, MMA and team apparel styles. Choose a garment for your club or private label and request a sample.',
  alternates:{canonical:'/sports'},
});
export default function Sports() {
  return <div className="tt-block tt-directory">
    <p className="tt-label"><a href="/products">Products</a> / By sport</p>
    <h1>Browse by sport</h1>
    <p>Choose a garment to compare cuts, sample checks and branding options. These AI-generated TONTON designs illustrate customization options. Confirm materials and fit with a physical sample.</p>
    <nav className="tt-cards" aria-label="Sports and collections">{sports.map(item =>
      <a key={item.slug} href={'/sports/' + item.slug}><Garment slug={item.slug}/><span className="tt-label">{item.discipline}</span><strong>{item.name} →</strong></a>
    )}</nav>
    <h2>More styles by sport</h2>
    <nav className="tt-tools"><a href="/products/category/rash-guards">BJJ / Rash Guards →</a><a href="/products/category/mma-grappling-shorts">MMA / Grappling Shorts →</a><a href="/products/category/training-shorts">Gym / Training Shorts →</a><a href="/products/category/teamwear-sets">Team / Uniform Sets →</a></nav>
  </div>;
}
