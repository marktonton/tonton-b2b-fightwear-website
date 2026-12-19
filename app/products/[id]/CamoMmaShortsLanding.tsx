import ProductWorkshop from './ProductWorkshop';
import BuyerFitSpecification from '../../../components/BuyerFitSpecification';
import Link from 'next/link';
import { resolveImage } from '../../../lib/image-resolver';
import { CAMO_MMA_SHORTS_FAQS } from '../../../lib/camo-mma-shorts-product';
import ProductSpecificationTable from '../../../components/ProductSpecificationTable';
import RelatedResources from '../../../components/RelatedResources';
import ProductLandingLinks from '../../../components/ProductLandingLinks';
import AnswerEvidencePanel from '../../../components/AnswerEvidencePanel';
import CustomerProjectProof from '../../../components/CustomerProjectProof';

type Product = { id: string; name: string; image: string; images?: string[]; description: string; features?: string[] };

const ASSET_ROOT = 'assets/products/grappling-shorts-products/camo-side-split';

const BENEFITS = [
  { title: 'Fight-focused athletic cut', copy: 'A short athletic profile with room through the thigh and no exposed storage pockets keeps the exterior clean for combat training.' },
  { title: 'Stretch mobility', copy: 'The polyester-spandex body moves through kicks, hip rotation, sprawls, squats and lunges.' },
  { title: 'Triple waist control', copy: 'Elastic support, a hook-and-loop fly and an internal drawcord work together for an adjustable hold.' },
  { title: 'Reinforced split & hem', copy: 'A short outer-leg opening releases the thigh while a reinforced hem with clean topstitching supports repeated high-mobility use.' },
  { title: 'Smooth sublimation', copy: 'Artwork is dyed into the synthetic fibers for complex graphics without a thick raised print layer.' },
  { title: 'Panelled construction', copy: 'Front, back, side and crotch panels shape the shorts around the hips, seat and upper leg.' },
] as const;

const DETAIL_PANELS = [
  { image: `${ASSET_ROOT}/black-camo-construction.webp`, eyebrow: 'CAMO & CONSTRUCTION', title: 'Inspect the split, hem and sublimated surface', copy: 'The tonal camouflage direction, reinforced split and parallel hem stitching can be reviewed together before sampling.', alt: 'Black camouflage MMA fight shorts with close-up views of the side split and reinforced hem stitching' },
  { image: `${ASSET_ROOT}/waist-and-inner-structure.webp`, eyebrow: 'ADJUST YOUR FIT', title: 'Outer closure and inner adjustment', copy: 'Front and back views are paired with close-ups of the hook-and-loop waist and internal drawcord system.', alt: 'Front and back MMA shorts views with hook-and-loop waistband and internal drawstring close-ups' },
  { image: `${ASSET_ROOT}/training-applications.webp`, eyebrow: 'TRAINING APPLICATIONS', title: 'Built around high-output movement', copy: 'Illustrated scenarios show the intended movement range across combat drills, squats, lunges and HIIT conditioning.', alt: 'Illustrated MMA, gym squat and HIIT lunge training scenarios for side-split fight shorts' },
] as const;

const CUSTOMER_PROOF = [
  {
    image: 'assets/products/customer-production-proof/customer-layered-shorts-construction.webp',
    title: 'Layered shorts construction',
    copy: 'A customer-supplied close-up shows the inner layer, finished shell hem and seam execution on a completed custom project.',
    alt: 'Customer-supplied close-up of layered custom fight shorts construction',
  },
  {
    image: 'assets/products/customer-production-proof/customer-coordinated-training-set.webp',
    title: 'Coordinated training set',
    copy: 'A delivered set demonstrates how shorts, compression layers and a matching top can share one approved color and branding direction.',
    alt: 'Customer-supplied photograph of a coordinated custom training shorts and top set',
  },
  {
    image: 'assets/products/customer-production-proof/customer-sublimated-rash-guard.webp',
    title: 'Related fightwear program',
    copy: 'The finished Rash Guard shows how panel artwork, contrast seams and team identity can extend across a coordinated fightwear program.',
    alt: 'Customer-supplied photograph of a finished custom sublimated Rash Guard',
  },
] as const;

const CUSTOMER_WEAR_PROOF = [
  {
    image: 'assets/products/customer-production-proof/customer-mindcore-mma-shorts-front-wear.webp',
    label: 'REAL-WORLD FIT 01',
    title: 'Short athletic cut in use',
    description: 'A customer-supplied front view shows a finished short-length MMA training short worn in a combat-sport setting.',
    alt: 'Customer athlete wearing grey Mindcore MMA training shorts with a broad elastic waistband',
    signals: ['Broad elastic waistband', 'Short, movement-focused leg length', 'Clean exterior logo placement'],
  },
  {
    image: 'assets/products/customer-production-proof/customer-mindcore-mma-kit-cage-wear.webp',
    label: 'REAL-WORLD FIT 02',
    title: 'Coordinated MMA training kit',
    description: 'A related customer project pairs the shorts with a matching short-sleeve Rash Guard for a consistent gym or fight-team identity.',
    alt: 'Customer athlete wearing a coordinated grey Mindcore MMA Rash Guard and training shorts beside a cage',
    signals: ['Matching top-and-shorts color direction', 'Close-fit short-sleeve Rash Guard', 'Team branding across the set'],
  },
] as const;

export default function CamoMmaShortsLanding({ product }: { product: Product }) {
  const builderHref = { pathname: '/project-builder', query: { product: 'BJJ / MMA Shorts', reference: product.name, source: 'product-page' } };
  const whatsappHref = `https://wa.me/8617722438678?text=${encodeURIComponent(`Hello TONTON, I would like pricing and a sample plan for ${product.name}. My estimated quantity is: `)}`;

  return (
    <div className="rg-product-page mf-product-page">
      <section className="mf-banner" aria-label="Camo side-split MMA fight shorts collection">
        <img src={resolveImage(`${ASSET_ROOT}/fight-shorts-banner.webp`)} alt="Black, navy and olive custom side-split MMA fight shorts" />
      </section>

      <nav aria-label="Breadcrumb" className="rg-breadcrumb">
        <Link href="/">Home</Link><span>/</span>
        <Link href="/customization/sublimated-bjj-mma-shorts">Custom BJJ &amp; MMA Shorts</Link><span>/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <section className="procurement-banner" aria-label="Custom MMA shorts project entry">
        <div><p>FOR FIGHTWEAR BRANDS, GYMS &amp; TEAMS</p><strong>Align fabric, fit, side split, artwork and packing before sampling.</strong></div>
        <div><Link href={builderHref}>Start Your Product Brief</Link><a href={whatsappHref} target="_blank" rel="noopener noreferrer">Quote on WhatsApp</a></div>
      </section>

      <section className="rg-product-hero mf-product-hero">
        <div className="rg-product-hero-media mf-hero-media"><img src={resolveImage(`${ASSET_ROOT}/black-camo-construction.webp`)} alt="Men's custom camo side-split MMA fight shorts construction" /></div>
        <div className="rg-product-hero-copy">
          <p className="rg-eyebrow">Custom MMA Fight Shorts</p>
          <h1>Men&apos;s Camo Side-Split MMA Fight Shorts</h1>
          <p className="rg-lead">Men&apos;s MMA fight shorts made from lightweight woven performance fabric with a short athletic cut, adjustable elastic waist, reinforced side split and clean topstitched hem. Developed for MMA, BJJ No-Gi training, grappling drills, kickboxing, boxing fitness and functional training—not as a tactical storage short.</p>
          <div className="rg-spec-strip" aria-label="Core product specifications">
            <div><strong>88 / 12</strong><span>Polyester / Spandex</span></div>
            <div><strong>3-Part</strong><span>Waist Adjustment</span></div>
            <div><strong>Side Split</strong><span>Reinforced Mobility</span></div>
          </div>
          <ul className="rg-hero-features">
            <li>Lightweight, smooth stretch performance fabric</li>
            <li>Elastic waist, hook-and-loop fly and internal drawcord</li>
            <li>Short reinforced split for kicks, knees and wide stances</li>
            <li>Reinforced hem with clean parallel topstitching</li>
            <li>Sublimated camo, asymmetric black-and-red, logo and sponsor artwork options</li>
            <li>No exposed storage pockets</li>
          </ul>
          <div className="rg-hero-actions">
            <Link className="rg-btn-primary" href={builderHref}>Build This Product Brief</Link>
            <a className="rg-btn-secondary" href={whatsappHref} target="_blank" rel="noopener noreferrer">Quote on WhatsApp</a>
          </div>
        </div>
      </section>

      <AnswerEvidencePanel quoteHref={`/project-builder?source=answer-evidence&product=${encodeURIComponent('BJJ / MMA Shorts')}&reference=${encodeURIComponent(product.name)}`}
        question="What defines these camo side-split MMA fight shorts?"
        answer="The confirmed construction uses 88% polyester and 12% spandex, an elastic waist with hook-and-loop fly and internal drawcord, a reinforced side split and sublimated graphics. Competition requirements and real-wear movement remain separate checks for the buyer and approved sample."
      />

      <ProductSpecificationTable title="Fight-short construction at a glance" intro="Confirmed materials and visible construction are separated from performance checks that should be completed on the approved sample." reviewedDate="September 22, 2026" rows={[
        ['Product type', "Men's camo side-split MMA fight shorts"],
        ['Main body', '88% polyester / 12% spandex stretch performance fabric'],
        ['Waist system', 'Broad elastic waist, hook-and-loop fly and internal drawcord'],
        ['Leg opening', 'Short reinforced side split'],
        ['Hem finish', 'Reinforced folded or bound hem with clean topstitching'],
        ['Graphics', 'Full-color sublimation for camo, logos and team artwork'],
        ['Construction', 'Panelled front, back, side and crotch shaping with reinforced stitching'],
        ['Pockets', 'No exposed storage pockets specified'],
        ['Recommended use', 'MMA, BJJ No-Gi training, grappling drills, kickboxing, boxing fitness and functional training'],
      ]} />

      <section className="gs-benefits-section" aria-labelledby="mf-benefits-title">
        <div className="rg-section-heading"><p className="rg-eyebrow">Movement-First Design</p><h2 id="mf-benefits-title">A combat short—not a tactical utility short</h2><p>The construction prioritizes a secure waist, unrestricted leg movement and a smooth exterior rather than cargo storage.</p></div>
        <div className="gs-benefit-grid">{BENEFITS.map((item, index) => <article key={item.title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div>
      </section>

      <section className="rg-fit-section" id="construction">
        <div><p className="rg-eyebrow">Material &amp; Construction</p><h2>Light, smooth and shaped for rotation</h2></div>
        <div className="rg-fit-copy">
          <p>The lightweight woven body uses 88% polyester and 12% spandex to balance low weight, strength and stretch. Its smooth surface is suited to repeated training contact, while the short athletic cut, panelled shaping and side split reduce pull across the hip, crotch and thigh.</p>
          <dl>
            <div><dt>Fabric behavior</dt><dd>Lightweight stretch with a smooth hand and less water weight than bulky traditional satin constructions</dd></div>
            <div><dt>Waist control</dt><dd>Elastic support plus hook-and-loop closure and an internal drawcord for adjustable security</dd></div>
            <div><dt>Mobility</dt><dd>A reinforced short split creates extra clearance for kicks, knee strikes, lunges and deep squats</dd></div>
            <div><dt>Hem finish</dt><dd>Reinforced hem construction with clean topstitching for a stable lower edge through repeated training</dd></div>
            <div><dt>Panel shaping</dt><dd>Separated front, back, side and crotch areas follow the hips, seat and upper leg through rotation</dd></div>
            <div><dt>Artwork</dt><dd>Sublimated graphics enter the synthetic fibers, avoiding a thick raised surface and reducing large-area cracking</dd></div>
            <div><dt>Sample checks</dt><dd>Confirm abrasion, stretch recovery, seam strength, hook-and-loop comfort and logo color on the approved sample</dd></div>
          </dl>
        </div>
      </section>

      <section className="mf-detail-section" aria-labelledby="mf-detail-title">
        <div className="rg-section-heading"><p className="rg-eyebrow">Product Evidence</p><h2 id="mf-detail-title">See the construction before you brief the factory</h2><p>Each panel highlights a different buying decision: exterior finish, waist security and intended movement.</p></div>
        <div className="mf-detail-grid">{DETAIL_PANELS.map((item, index) => <figure key={item.image}><div><img src={resolveImage(item.image)} alt={item.alt} loading="lazy" /></div><figcaption><span>{String(index + 1).padStart(2, '0')} / {item.eyebrow}</span><h3>{item.title}</h3><p>{item.copy}</p></figcaption></figure>)}</div>
      </section>

      <section className="customer-proof-section" aria-labelledby="customer-proof-title">
        <div className="rg-section-heading">
          <p className="rg-eyebrow">Customer-Supplied Product Proof</p>
          <h2 id="customer-proof-title">Real custom work, photographed after delivery</h2>
          <p>These are customer-supplied photographs from completed custom projects. They demonstrate actual construction and coordinated development capability; each project has its own approved specification.</p>
        </div>
        <div className="customer-proof-grid">
          {CUSTOMER_PROOF.map((item, index) => <figure key={item.image}><div><img src={resolveImage(item.image)} alt={item.alt} loading="lazy" /></div><figcaption><span>REAL PROJECT {String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.copy}</p></figcaption></figure>)}
        </div>
      </section>

      <CustomerProjectProof
        title="See related MMA shorts in a real training environment"
        intro="These customer-supplied wear photographs add fit and use-context evidence beyond studio product views. They show related custom programs, not a universal specification for every short."
        items={CUSTOMER_WEAR_PROOF}
      />

      <ProductWorkshop id={product.id} />

      <section className="rg-custom-section">
        <div><p className="rg-eyebrow">Customization Scope</p><h2>Turn the base construction into your team short</h2><p>Use the product as a starting point, then confirm artwork, fit and construction on the digital mockup and physical sample.</p></div>
        <ol>
          <li><span>01</span><div><h3>Camo &amp; artwork direction</h3><p>Develop custom camouflage, asymmetric black-and-red graphics, solid colors, team graphics, sponsor marks and logo placement through sublimation.</p></div></li>
          <li><span>02</span><div><h3>Waist presentation</h3><p>Review waistband color, hook-and-loop tab, inner drawcord and branding direction.</p></div></li>
          <li><span>03</span><div><h3>Fit &amp; split height</h3><p>Confirm short length, leg opening and split position against the intended training use and size range.</p></div></li>
          <li><span>04</span><div><h3>Labels &amp; packaging</h3><p>Add approved private labels, size identification and packing requirements for the production brief.</p></div></li>
        </ol>
      </section>

      <section className="buyer-brief-section" aria-labelledby="buyer-brief-title">
        <div className="buyer-brief-heading"><p className="rg-eyebrow">START WITHOUT FINAL ARTWORK</p><h2 id="buyer-brief-title">What to send—and what you receive next</h2><p>A clear brief lets our team check construction, artwork and commercial requirements together instead of treating the quotation as a price-only request.</p></div>
        <div className="buyer-brief-columns">
          <article><span>YOU SEND</span><ul><li>Estimated quantity and size range</li><li>Logo, artwork or reference images</li><li>Target colors and intended use</li><li>Destination and required timing</li><li>Label and packaging requirements</li></ul></article>
          <article><span>WE REVIEW</span><ul><li>Fit, fabric and side-split direction</li><li>Waist, reinforcement and construction</li><li>Sublimation artwork placement</li><li>Sample route and project quotation</li><li>Open specification questions before sampling</li></ul></article>
        </div>
        <div className="buyer-brief-actions"><Link href={builderHref}>Build This MMA Shorts Brief</Link><a href={whatsappHref} target="_blank" rel="noopener noreferrer">Quote on WhatsApp</a></div>
      </section>

      <section className="mf-use-section" aria-labelledby="mf-use-title">
        <div className="rg-section-heading"><p className="rg-eyebrow">Recommended Applications</p><h2 id="mf-use-title">Combat training first, conditioning second</h2><p>Designed around MMA and striking movement, with useful crossover into strength and high-intensity training.</p></div>
        <div className="mf-use-grid">
          <article><h3>Combat training</h3><p>MMA drills, BJJ No-Gi training, grappling movement, kickboxing, bag work, pad sessions and general martial-arts practice.</p></article>
          <article><h3>Boxing fitness &amp; conditioning</h3><p>Boxing fitness, squats, lunges, mobility work, gym sessions and HIIT where a secure waist and free leg movement matter.</p></article>
          <article><h3>Competition check</h3><p>For formal competition or grappling, verify the relevant equipment rules and approve real-wear performance before bulk production.</p></article>
        </div>
      </section>

      <section className="rg-faq-section">
        <div className="rg-faq-heading"><p className="rg-eyebrow">Buyer FAQ</p><h2>Custom MMA fight shorts questions</h2><p>Clear answers about fabric, waist construction, side splits, sublimation and intended use.</p></div>
        <div className="rg-faq-list">{CAMO_MMA_SHORTS_FAQS.map((item, index) => <details key={item.question} open={index === 0}><summary><span>{String(index + 1).padStart(2, '0')}</span>{item.question}</summary><p>{item.answer}</p></details>)}</div>
      </section>

      <BuyerFitSpecification productType={'BJJ / MMA Shorts'} reference={product.name} family={'training'} />

      <RelatedResources slugs={['high-split-grappling-shorts-specifications', 'high-split-vs-standard-grappling-shorts', 'custom-fightwear-sampling-moq']} />
      <ProductLandingLinks productId={product.id} />
    </div>
  );
}
