import { notFound } from 'next/navigation';
import { sports } from '../../../lib/sports';
import { withPageSocialMetadata } from '../../../lib/page-metadata';
import Garment from '../../../components/Garment';
import { resolveImage } from '../../../lib/image-resolver';
import data from '../../../data/products.json';

export const dynamicParams = false;
export function generateStaticParams() { return sports.map(({slug}) => ({slug})); }
type Props = {params:{slug:string}};
function getStyle(slug:string) { return sports.find(item => item.slug === slug) ?? notFound(); }
export function generateMetadata({params}: Props) {
  const item = getStyle(params.slug);
  return withPageSocialMetadata({
    title:{absolute: (item.name.startsWith('Custom ') ? '' : 'Custom ') + item.name + ' | TONTON OEM & Private Label'},
    description:item.brief,
    alternates:{canonical:'/sports/' + item.slug},
  });
}
export default function Style({params}: Props) {
  const item = getStyle(params.slug);
  const sample = data.products.find(p => p.id === item.sample?.[0]);
  const query = new URLSearchParams({ source:'by-sport', use:item.use, product:item.name, reference:item.name });
  return <div className="tt-block tt-directory">
    <p className="tt-label"><a href="/products">Products</a> / <a href="/sports">By sport</a> / {item.discipline}</p>
    <div className="tt-style">
      <div><h1>{item.name}</h1><p>{item.brief}</p>
        <h2>Choose a starting point</h2><ul>{item.options.map(o => <li key={o}>{o}</li>)}</ul>
        <h2>Check on the sample</h2><ul>{item.checks.map(o => <li key={o}>{o}</li>)}</ul>
        <p>Send your reference, artwork, sizes and quantity per design. We’ll confirm the minimum, sample plan and production timing for your project.</p>
        <a className="tt-action" data-sport-quote href={'/project-builder?' + query}>Request a quote →</a>
      </div>
      {sample && item.sample ? <a className="tt-sample" href={'/products/' + sample.id}><img src={resolveImage(sample.image)} alt={sample.name}/>{item.sample[1]} →</a> :
        <figure className="tt-sample"><Garment slug={item.slug}/><figcaption>Style illustration · Cut and artwork to be confirmed</figcaption></figure>}
    </div>
    <nav className="tt-tools"><a href="/sports">All sports →</a><a href="/size-guide">Size Guide Center →</a><a href="/factory">See our factory →</a><a href="/#cooperation">Compare services →</a></nav>
  </div>;
}
