import TeamwearBanner from '../../../components/TeamwearBanner';
import WholesaleLanding from '../../../components/WholesaleLanding';
import { wholesaleLandings } from '../../../lib/wholesale-landing';
import Singlets from '../wrestling/Singlets';
import { notFound } from 'next/navigation';
import { sports } from '../../../lib/sports';
import { withPageSocialMetadata } from '../../../lib/page-metadata';
import Garment from '../../../components/Garment';
import { resolveImage } from '../../../lib/image-resolver';
import data from '../../../data/products.json';

const orderNotes: Record<string, [string, string, string]> = {
  'boxing-shorts': ['Custom boxing trunks for fight teams', 'Measure from the top of the waistband to the hem with the intended protector in place. Send a front and back layout showing the fighter name, gym crest and sponsor marks.', 'Compare embroidery and printed lettering on the waistband sample. Check the longest name while the elastic is stretched and confirm which sponsor marks change per boxer.'],
  'muay-thai-shorts': ['Custom Muay Thai shorts for gyms', 'Send a flat measurement of your preferred leg opening and side slit. A shorter retro cut and a wide traditional cut can share artwork but need separate fit approvals.', 'Check that the piping clears the thigh on a high knee. Approve patch placement above the slit and list each gym colorway separately.'],
};
export const dynamicParams = false;
export function generateStaticParams() { return sports.map(({slug}) => ({slug})); }
type Props = {params:{slug:string}};
function getStyle(slug:string) { return sports.find(item => item.slug === slug) ?? notFound(); }
export function generateMetadata({params}: Props) {
  const item = getStyle(params.slug);
  if(item.slug === 'compression-shirts' || item.slug === 'muay-thai-shorts') {
    const c=wholesaleLandings[item.slug];
    return withPageSocialMetadata({title:{absolute:c.title},description:c.intro,alternates:{canonical:'/sports/'+item.slug},openGraph:{images:[{url:c.styles[0].image,alt:c.product+' reference'}]}});
  }
  if(item.slug === 'wrestling-singlets') return withPageSocialMetadata({
    title:{absolute:'Custom Wrestling Singlets Manufacturer | Teams & Clubs | TONTON'},
    description:'Source custom wrestling singlets from TONTON for clubs, schools and brands. Compare six sublimated designs, adult and youth fits, sample approval and bulk OEM quotes.',
    alternates:{canonical:'/sports/wrestling-singlets'},
    openGraph:{images:[{url:'https://www.tontongear.com/wrestling/print-angle.webp',alt:'Wrestling singlet design reference'}]},
  });
  return withPageSocialMetadata({
    title:{absolute: (item.name.startsWith('Custom ') ? '' : 'Custom ') + item.name + ' | TONTON OEM & Private Label'},
    description:item.brief,
    alternates:{canonical:'/sports/' + item.slug},
  });
}
export default function Style({params}: Props) {
  const item = getStyle(params.slug);
  if(item.slug === 'wrestling-singlets') return <Singlets/>;
  if(item.slug === 'compression-shirts' || item.slug === 'muay-thai-shorts') return <WholesaleLanding slug={item.slug}/>;
  const note = orderNotes[item.slug];
  const sample = data.products.find(p => p.id === item.sample?.[0]);
  const query = new URLSearchParams({ source:'by-sport', use:item.use, product:item.name, reference:item.name });
  if(item.slug === 'custom-teamwear') return <TeamwearBanner quote={'/project-builder?'+query}/>;
  return <div className="tt-block tt-directory">
    <p className="tt-label"><a href="/products">Products</a> / <a href="/sports">By sport</a> / {item.discipline}</p>
    <div className="tt-style">
      <div><h1>{note ? note[0] : item.name}</h1><p>{item.brief}</p>
        <h2>Choose a starting point</h2><ul>{item.options.map(o => <li key={o}>{o}</li>)}</ul>
        <h2>Check on the sample</h2><ul>{item.checks.map(o => <li key={o}>{o}</li>)}</ul>
        <p>Send your reference, artwork, sizes and quantity per design. We’ll confirm the minimum, sample plan and production timing for your project.</p>
        <a className="tt-action" data-sport-quote href={'/project-builder?' + query}>Request a quote →</a>
      </div>
      {sample && item.sample ? <a className="tt-sample" href={'/products/' + sample.id}><img src={resolveImage(sample.image)} alt={sample.name}/>{item.sample[1]} →</a> :
        <figure className="tt-sample"><Garment slug={item.slug}/><figcaption>TONTON design concept · AI-generated preview</figcaption></figure>}
    </div>
    {note && <section className="tt-order-note"><p className="tt-label">TEAM ORDER / SAMPLE APPROVAL</p>
      <h2>What to send with your {item.slug === 'boxing-shorts' ? 'custom boxing shorts' : 'team'} brief</h2>
      <p>{note[1]}</p><p>{note[2]}</p>
      <a href="/resources/custom-fightwear-size-quantity-planning#quantity-planner"><u>Count pieces by size →</u></a>
    </section>}
    <nav className="tt-tools"><a href="/sports">All sports →</a><a href="/size-guide">Size Guide Center →</a><a href="/factory">See our factory →</a><a href="/#cooperation">Compare services →</a></nav>
  </div>;
}
