import ShortsProcurementGuide from './ShortsProcurementGuide';
import Link from 'next/link';
import { resolveImage } from '../lib/image-resolver';
import { serializeStructuredData } from '../lib/structured-data';
import { PRODUCT_CATALOG_CATEGORIES, catalogProducts, CATALOG_DESCRIPTION } from '../lib/product-catalog';
import './product-catalog.css';
export default function ProductCatalog({ slug }: { slug?: string }) {
  const category = PRODUCT_CATALOG_CATEGORIES.find(c => c.slug === slug);
  const productByCategory: Record<string,string> = {
    'rash-guards': 'Rash Guard', 'training-shorts': 'Training Shorts',
    'mma-grappling-shorts': 'BJJ / MMA Shorts', 'teamwear-sets': 'Coordinated Team Kit',
  };
  const products = catalogProducts(slug);
  const path = category ? `/products/category/${category.slug}` : '/products';
  const title = category?.name ?? 'Product Catalog';
  const description = category?.description ?? CATALOG_DESCRIPTION;
  const schema = { '@context':'https://schema.org', '@type':'CollectionPage', url:`https://www.tontongear.com${path}`, name:title, description, inLanguage:'en', mainEntity:{'@type':'ItemList', numberOfItems:products.length, itemListElement:products.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.name,url:`https://www.tontongear.com/products/${p.id}`}))} };
  return <div className="product-catalog">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeStructuredData(schema)}} />
    <nav className="catalog-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / {category ? <><Link href="/products">All Products</Link> / {category.name}</> : 'All Products'}</nav>
    <header className="catalog-heading"><div><p className="catalog-eyebrow">TONTON · CUSTOM FIGHTWEAR</p><h1>{title}</h1><p>{description}</p></div><Link className="catalog-customization" href="/collections">Customization Options →</Link></header>
    <nav className="catalog-filters" aria-label="Product categories"><Link href="/products" aria-current={!category?'page':undefined}>All Products ({catalogProducts().length})</Link>{PRODUCT_CATALOG_CATEGORIES.map(c=><Link key={c.slug} href={`/products/category/${c.slug}`} aria-current={category?.slug===c.slug?'page':undefined}>{c.name} ({catalogProducts(c.slug).length})</Link>)}</nav>
    <p className="catalog-count">{products.length} product references · Custom colors, logos and labels reviewed by project</p>
    <div className="catalog-grid">{products.map(p=><article className="catalog-card" key={p.id}>
      <Link className={`catalog-image ${p.id === 'black-white-mma-kit' ? 'cover-team-kit' : p.id === 'olive-basic-rash-guard' ? 'catalog-clean-cover cover-olive' : p.id === 'fuji-art-rash-guard' ? 'catalog-clean-cover cover-fuji' : p.id === 'black-gold-rash-guard' ? 'catalog-clean-cover cover-red' : ''}`} href={`/products/${p.id}`} aria-label={`View ${p.name}`}><img src={resolveImage(p.image)} alt={p.name} loading="lazy" width="600" height="750" /></Link>
      <div className="catalog-card-copy"><h2><Link href={`/products/${p.id}`}>{p.name}</Link></h2><p>{p.description}</p>{p.id === 'snake-scale-mma-fight-shorts' ? <nav aria-label="Snake-scale shorts colors" className="catalog-colors">{['Black','Grey','White','Navy'].map(color=><Link key={color} href={`/products/${p.id}?color=${color.toLowerCase()}`}>{color}</Link>)}</nav> : null}{p.id === 'blue-team-rash-guard' ? <nav aria-label="Available color SKUs" className="catalog-colors">{['Olive','Blue','White'].map(color => <Link key={color} href={`/products/${p.id}?color=${color.toLowerCase()}`}>{color}</Link>)}</nav> : null}<ul>{p.features.slice(0,2).map(f=><li key={f}>{f}</li>)}</ul><Link className="catalog-view" href={`/products/${p.id}`}>View Product <span aria-hidden="true">→</span></Link></div>
    </article>)}</div>
    {slug === 'rash-guards' ? <section className="catalog-help catalog-rash-guide" aria-labelledby="catalog-rash-guide-title"><p className="catalog-eyebrow">BJJ · JIU JITSU · PRIVATE LABEL</p><h2 id="catalog-rash-guide-title">Choose a rash guard reference for your academy or brand</h2><p>Compare short- and long-sleeve BJJ rash guards by fit, fabric and artwork direction. These product references are starting points for custom development; material, measurements and branding are approved for your project.</p><details><summary>Short sleeve or long sleeve?</summary><p>Short sleeves leave more of the arm uncovered; long sleeves provide additional arm coverage. Choose based on intended training, wearer preference and sample fit. Confirm shoulder movement, sleeve length and seam comfort on the physical garment.</p></details><details><summary>One design for a gym or a private-label collection?</summary><p>For academy orders, prepare team colors, member sizes and any individual names. For a brand collection, add labels, packaging and separate quantities per design and colorway. Confirm minimums and artwork versions before sampling.</p></details><details><summary>Need matching no-gi shorts?</summary><p>Coordinate colors and artwork while approving the rash guard and shorts separately. Define shell, liner, waistband, measurements and size quantities for each garment.</p></details><p><Link href="/customization/sublimated-rash-guards">Plan custom jiu jitsu rash guards →</Link> · <Link href="/solutions/bjj-academy-uniforms">Academy team kits</Link> · <Link href="/solutions/private-label-fightwear">Private-label development</Link> · <Link href="/resources/rash-guard-fabric-construction">Fabric &amp; construction guide</Link></p></section> : null}
    {slug === 'mma-grappling-shorts' ? <ShortsProcurementGuide family="mma" /> : slug === 'training-shorts' ? <ShortsProcurementGuide family="training" /> : null}
    <aside className="catalog-help"><h2>Need your own branded version?</h2><p>Choose a product reference, then share artwork, quantities, sizes and your target fit. Materials, sample timing and production details are confirmed for your project.</p><Link href={{pathname: "/project-builder", query: category ? {source: "product-catalog", product: productByCategory[category.slug], reference: category.name} : {source: "product-catalog"}}}>Build Your Project →</Link><Link href="/collections">Explore Customization Options →</Link></aside>
  </div>;
}
