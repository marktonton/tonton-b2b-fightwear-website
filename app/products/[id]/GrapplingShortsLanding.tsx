import ProductWorkshop from './ProductWorkshop';
import BuyerFitSpecification from '../../../components/BuyerFitSpecification';
import Link from 'next/link';
import { resolveImage } from '../../../lib/image-resolver';
import { HIGH_SPLIT_GRAPPLING_SHORTS_CONTENT, HIGH_SPLIT_GRAPPLING_SHORTS_FAQS, HIGH_SPLIT_SHORTS_VIDEO } from '../../../lib/grappling-shorts-product';
import ProductSpecificationTable from '../../../components/ProductSpecificationTable';
import RelatedResources from '../../../components/RelatedResources';
import ProductLandingLinks from '../../../components/ProductLandingLinks';
import AnswerEvidencePanel from '../../../components/AnswerEvidencePanel';
import CustomerProjectProof from '../../../components/CustomerProjectProof';

type Product = { id: string; name: string; image: string; images?: string[]; description: string; features?: string[] };

const DETAIL_CONTENT = [
  { title: 'Athletic 2-in-1 construction', copy: 'A four-way stretch outer short works with a soft, supportive compression liner for secure coverage.', alt: 'High-split two-in-one grappling shorts construction' },
  { title: 'Ultra-high split mobility', copy: 'The gladiator-style side opening releases the thigh for high kicks, sprawls and wide grappling positions.', alt: 'Athlete demonstrating high-kick mobility in high-split grappling shorts' },
  { title: 'Custom printed inner liner', copy: 'The 250gsm milk-silk liner can carry approved colors, patterns, logos and team artwork.', alt: 'Custom printed inner compression layer of grappling shorts' },
  { title: 'Movement-oriented shell', copy: 'Review shell extension, recovery and skin-contact comfort on the worn sample. Drying and moisture-management performance require separate verification.', alt: 'High-split grappling shorts used in fight training' },
  { title: 'Coverage through every position', copy: 'The deep-cut shell maximizes leg clearance while the fitted inner layer maintains support and coverage.', alt: 'Deep side-split detail on custom grappling shorts' },
] as const;

const PERFORMANCE_BENEFITS = [
  { title: '2-in-1 support', copy: 'A built-in compression liner adds soft support and reliable coverage beneath the high-split outer shell.' },
  { title: 'Maximum mobility', copy: 'The ultra-high gladiator split opens freely for kicks, shots, sprawls and ground transitions.' },
  { title: 'Shell selection and wear checks', copy: 'The outer layer provides the visible short silhouette and movement clearance. Confirm drying rate, air permeability and wash performance on the selected fabric; no measured values are supplied here.' },
  { title: 'Secure waistband', copy: 'An adjustable drawstring and anti-slip silicone grip strip help keep the shorts stable in motion.' },
  { title: 'Reinforced construction', copy: 'Reinforced stitching supports repeated pulling, rotation and contact during combat training.' },
  { title: 'Multi-sport performance', copy: 'Built for MMA, wrestling, grappling, boxing and demanding functional gym training.' },
] as const;

const SAMPLE_DETAIL_CONTENT = [
  { title: 'Waistband, liner & split system', copy: 'A complete view of the internal drawstring, silicone grip, compression liner and ultra-high split construction.', alt: 'Technical view of the waistband, compression liner and high split construction' },
  { title: 'Rear fit sample', copy: 'The finished sample shows the stable waistband, clean rear fit and the outer layer sitting over the inner liner.', alt: 'Rear view of blue and white two-in-one grappling shorts sample' },
  { title: 'Tagless waistband finish', copy: 'Printed brand and size information keeps the inside clean and avoids a loose sewn-in neck-style label.', alt: 'Tagless printed label and reinforced waistband stitching detail' },
  { title: 'Anti-slip silicone grip', copy: 'The internal silicone strip creates added grip against the inner layer to help control waistband movement.', alt: 'Close-up of the silicone anti-slip grip strip inside the waistband' },
  { title: 'Production size reference', copy: 'An XS–3XL reference chart gives buyers a clear starting point; final measurements are confirmed with the approved specification.', alt: 'XS to 3XL custom grappling shorts size chart' },
] as const;

const CUSTOMER_LAYERED_SHORTS_PROOF = [{
  image: 'assets/products/customer-production-proof/customer-honeycomb-2in1-shorts-flatlay.webp',
  label: 'DELIVERED PROJECT',
  title: 'Layered 2-in-1 shorts with high side clearance',
  description: 'This customer-supplied flat-lay documents a related two-layer short with a printed outer shell, visible inner layer and adjustable drawcord waist.',
  alt: 'Customer-supplied grey honeycomb print two-in-one grappling shorts with white inner liner and drawstring waistband',
  signals: ['Visible inner compression layer', 'Drawcord and elastic waist control', 'High side opening with finished edge'],
}] as const;

export default function GrapplingShortsLanding({ product }: { product: Product }) {
  const content = HIGH_SPLIT_GRAPPLING_SHORTS_CONTENT;
  const gallery = product.images ?? [product.image];
  const detailImages = gallery.slice(1, 6);
  const sampleImages = gallery.slice(6);

  return (
    <div className="rg-product-page gs-product-page">
      <nav aria-label="Breadcrumb" className="rg-breadcrumb">
        <Link href="/">Home</Link><span>/</span>
        <Link href="/customization/sublimated-bjj-mma-shorts">Custom BJJ &amp; MMA Shorts</Link><span>/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <section className="rg-product-hero gs-product-hero">
        <div className="rg-product-hero-media"><img src={resolveImage(product.image)} alt={`${product.name} front view`} /></div>
        <div className="rg-product-hero-copy">
          <p className="rg-eyebrow">{content.eyebrow}</p>
          <h1 aria-label={content.headline}>
            <span>High-Split 2-in-1</span>
            <span>Custom Grappling Shorts</span>
          </h1>
          <p className="rg-lead">{content.intro}</p>
          <div className="rg-spec-strip" aria-label="Core product specifications">
            <div><strong>Ultra-High</strong><span>Gladiator Split Mobility</span></div>
            <div><strong>4-Way</strong><span>Stretch Outer Shell</span></div>
            <div><strong>250gsm</strong><span>Supportive Milk-Silk Liner</span></div>
          </div>
          <ul className="rg-hero-features">
            <li>Built-in compression liner for support and coverage</li>
            <li>Thickened lightweight four-way stretch outer layer</li>
            <li>Drawstring waistband with anti-slip silicone grip</li>
            <li>Reinforced stitching and a tagless printed label</li>
            <li>Custom inner-layer patterns, logos and team artwork</li>
          </ul>
          <div className="rg-hero-actions">
            <Link className="rg-btn-primary" href={{ pathname: '/project-builder', query: { product: 'High-Split Grappling Shorts', reference: product.name, source: 'product-page' } }}>Build This Product Brief</Link>
            <a className="rg-btn-secondary" href="#construction">View Construction</a>
          </div>
        </div>
      </section>

      <section className="gs-product-video" id={HIGH_SPLIT_SHORTS_VIDEO.id} aria-labelledby="gs-video-title">
        <div className="rg-section-heading">
          <p className="rg-eyebrow">CUSTOM 2-IN-1 MMA &amp; BJJ SHORTS</p>
          <h2 id="gs-video-title">See the high-split design and inner liner in motion</h2>
          <p>Explore custom high-split grappling shorts for fightwear brands, BJJ academies and MMA teams. This short overview introduces the layered construction, leg clearance and private-label direction.</p>
        </div>
        <figure>
          <video controls playsInline preload="none" width="1920" height="1080" poster={HIGH_SPLIT_SHORTS_VIDEO.poster} aria-label={HIGH_SPLIT_SHORTS_VIDEO.title} aria-describedby="gs-video-summary">
            <source src={HIGH_SPLIT_SHORTS_VIDEO.src} type="video/mp4" />
            <a href={HIGH_SPLIT_SHORTS_VIDEO.src}>Watch the high-split 2-in-1 grappling shorts video</a>
          </video>
          <figcaption>Promotional visualization · High-split 2-in-1 grappling shorts. Review the physical sample and confirmed specifications before bulk approval.</figcaption>
        </figure>
        <div className="gs-video-summary" id="gs-video-summary">
          <div><h3>What the video shows</h3><p>A close view introduces the inner liner and its 250gsm milk-silk label, followed by the high-split silhouette in training and a private-label production concept. Use the specification table and sample photos below to review this product in detail.</p></div>
          <div><h3>Plan your OEM / ODM order</h3><p>For custom 2-in-1 MMA shorts or BJJ grappling shorts, share quantity, size range, outer-shell colors, inner-layer artwork and waistband requirements. Fit, printing, labels and packing are confirmed during sampling.</p><Link className="rg-btn-primary" href={{ pathname: '/project-builder', query: { product: 'High-Split Grappling Shorts', reference: product.name, source: 'product-video' } }}>Request Custom Grappling Shorts Pricing</Link></div>
        </div>
      </section>

      <AnswerEvidencePanel quoteHref={`/project-builder?source=answer-evidence&product=${encodeURIComponent('High-Split Grappling Shorts')}&reference=${encodeURIComponent(product.name)}`}
        question="What defines these high-split 2-in-1 grappling shorts?"
        answer="The confirmed construction combines a four-way-stretch outer layer, a supportive 250gsm milk-silk compression liner, an ultra-high gladiator split, reinforced stitching and an adjustable waistband with silicone grip. Final fit, graphics, sizing and movement performance are checked on the approved sample."
      />

      <ProductSpecificationTable title="Fight-short construction at a glance" intro="These verified specifications match the real sample imagery and the structured product data on this page." rows={[
        ['Silhouette', 'Athletic 2-in-1 construction'],
        ['Outer layer', 'Thickened lightweight four-way stretch fabric'],
        ['Inner liner', 'Soft, supportive 250gsm milk-silk compression layer'],
        ['Side cut', 'Ultra-high gladiator split'],
        ['Waistband', 'Adjustable drawstring with anti-slip silicone grip strip'],
        ['Finishing', 'Reinforced stitching and tagless printed label'],
      ]} />

      <BuyerFitSpecification productType={'High-Split Grappling Shorts'} reference={product.name} family="highSplit" />

      <section className="gs-benefits-section" aria-labelledby="gs-benefits-title">
        <div className="rg-section-heading"><p className="rg-eyebrow">Combat Performance</p><h2 id="gs-benefits-title">Engineered for movement, support and hard training</h2><p>Every element is designed to keep the athlete mobile, covered and comfortable through striking, grappling and functional training.</p></div>
        <div className="gs-benefit-grid">
          {PERFORMANCE_BENEFITS.map((item, index) => <article key={item.title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}
        </div>
      </section>

      <section className="rg-fit-section" id="construction">
        <div><p className="rg-eyebrow">Material &amp; Construction</p><h2>Fight-ready details from waistband to liner</h2></div>
        <div className="rg-fit-copy">
          <p>The athletic 2-in-1 construction combines a four-way-stretch shell with a soft 250gsm milk-silk compression liner. Secure waist control and reinforced finishing support high-intensity combat movement.</p>
          <dl>
            <div><dt>Silhouette</dt><dd>Athletic 2-in-1 construction with a high-split outer short and fitted inner liner</dd></div>
            <div><dt>Outer layer</dt><dd>Thickened lightweight four-way stretch performance fabric</dd></div>
            <div><dt>Inner liner</dt><dd>Soft, supportive 250gsm milk-silk with customizable graphics</dd></div>
            <div><dt>Waistband</dt><dd>Adjustable drawstring with anti-slip silicone grip strip</dd></div>
            <div><dt>Side construction</dt><dd>Ultra-high gladiator split for unrestricted leg movement</dd></div>
            <div><dt>Finishing</dt><dd>Reinforced stitching with a comfortable tagless printed label</dd></div>
          </dl>
        </div>
      </section>

      <section className="gs-sample-section" aria-labelledby="gs-sample-title">
        <div className="rg-section-heading"><p className="rg-eyebrow">Sample-Verified Details</p><h2 id="gs-sample-title">Construction you can inspect before bulk production</h2><p>Real sample and specification images make the waistband, fit, anti-slip system and size direction clear before approval.</p></div>
        <div className="gs-sample-grid">
          {sampleImages.map((image, index) => {
            const item = SAMPLE_DETAIL_CONTENT[index];
            return <figure key={image}><div className="gs-sample-image"><img src={resolveImage(image)} alt={item.alt} loading="lazy" /></div><figcaption><span>{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.copy}</p></figcaption></figure>;
          })}
        </div>
      </section>

      <section className="rg-detail-section" aria-labelledby="gs-details-title">
        <div className="rg-section-heading"><p className="rg-eyebrow">Real Product Details</p><h2 id="gs-details-title">See the cut, layers and movement in detail</h2><p>These product and training images show the high split, fitted inner layer, custom-print direction and mobility of the finished shorts.</p></div>
        <div className="rg-detail-grid gs-detail-grid">
          {detailImages.map((image, index) => {
            const item = DETAIL_CONTENT[index];
            return <article key={image}><div className="rg-detail-image"><img src={resolveImage(image)} alt={item.alt} loading="lazy" /></div><div className="rg-detail-copy"><span>{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.copy}</p></div></article>;
          })}
        </div>
      </section>

      <CustomerProjectProof
        title="A delivered 2-in-1 construction reference"
        intro="The photograph provides a real finished-product reference for buyers comparing liner coverage, waist control and side-opening construction before sampling."
        items={CUSTOMER_LAYERED_SHORTS_PROOF}
      />

      <ProductWorkshop id={product.id} />

      <section className="rg-custom-section">
        <div><p className="rg-eyebrow">Customization Options</p><h2>Build the shorts around your fightwear brand</h2><p>As a custom grappling shorts manufacturer, TONTON develops the visual direction and garment specification together before sampling.</p></div>
        <ol>
          <li><span>01</span><div><h3>Inner-layer artwork</h3><p>Create custom printed patterns, colors and graphics on the fitted liner.</p></div></li>
          <li><span>02</span><div><h3>Outer-shell branding</h3><p>Place team logos, sponsor marks and brand graphics on the stretch shell.</p></div></li>
          <li><span>03</span><div><h3>Waistband &amp; labels</h3><p>Review drawstring, silicone grip strip, waistband branding and tagless printed label details.</p></div></li>
          <li><span>04</span><div><h3>Fit &amp; split direction</h3><p>Confirm size range, fit and split height on the approved sample.</p></div></li>
        </ol>
      </section>

      <section className="rg-process-section">
        <div className="rg-section-heading"><p className="rg-eyebrow">OEM / ODM Process</p><h2>From product brief to approved grappling shorts</h2></div>
        <div className="rg-process-grid">
          <article><span>01</span><h3>Share the brief</h3><p>Send quantity, size range, colors, artwork and intended use.</p></article>
          <article><span>02</span><h3>Review the mockup</h3><p>Confirm outer branding and the custom inner-layer pattern.</p></article>
          <article><span>03</span><h3>Approve the sample</h3><p>Check fit, split height, materials, movement and artwork.</p></article>
          <article><span>04</span><h3>Produce &amp; inspect</h3><p>Bulk production follows the approved sample and specifications.</p></article>
        </div>
      </section>

      <section className="rg-faq-section">
        <div className="rg-faq-heading"><p className="rg-eyebrow">Buyer FAQ</p><h2>Custom grappling shorts questions</h2><p>Clear answers for BJJ brands, MMA gyms, fight teams and private-label buyers.</p></div>
        <div className="rg-faq-list">{HIGH_SPLIT_GRAPPLING_SHORTS_FAQS.map((item, index) => <details key={item.question} open={index === 0}><summary><span>{String(index + 1).padStart(2, '0')}</span>{item.question}</summary><p>{item.answer}</p></details>)}</div>
      </section>

      <RelatedResources slugs={['high-split-grappling-shorts-specifications', 'high-split-vs-standard-grappling-shorts', '2-in-1-grappling-shorts-liner-construction', 'grappling-shorts-waistband-silicone-grip']} />

      <ProductLandingLinks productId={product.id} />
    </div>
  );
}
