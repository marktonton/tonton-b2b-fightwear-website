import sourcing from './sourcing-layout.module.css';
import ProcurementEvidence from '../../../components/ProcurementEvidence';
import InternationalBuyerFeedback from '../../../components/InternationalBuyerFeedback';
import SouthAfricaBuyerFeedback from '../../../components/SouthAfricaBuyerFeedback';
import FrenchBuyerFeedback from '../../../components/FrenchBuyerFeedback';
import CustomOrderDecisions from '../../../components/CustomOrderDecisions';
import CustomerCaseTeaser from '../../../components/CustomerCaseTeaser';
import BuyerLearningPath from '../../../components/BuyerLearningPath';
import BuyerFitSpecification from '../../../components/BuyerFitSpecification';
import { withPageSocialMetadata } from '../../../lib/page-metadata';
import { serializeStructuredData } from '../../../lib/structured-data';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { resolveImage } from '../../../lib/image-resolver';
import { customizationPageContent } from '../../../lib/customization-content';
import {
  customizationCategories,
  getCustomizationCategory,
  getCustomizationProducts,
} from '../../../lib/customization-pages';
import type { Metadata } from 'next';
import RelatedResources from '../../../components/RelatedResources';
import AnswerEvidencePanel from '../../../components/AnswerEvidencePanel';
import { ORGANIZATION_ID } from '../../../lib/site-entity';

const SITE_URL = 'https://www.tontongear.com';
const FIGHT_SHORTS_CATEGORY_ROOT = '/assets/products/grappling-shorts-category';
const TRAINING_SHORTS_CATEGORY_ROOT = '/assets/products/training-shorts-category';

const TRAINING_SHORTS_SPECS = [
  { value: 'WOVEN', label: 'Lightweight performance fabric direction' },
  { value: 'SECURE', label: 'Zip pocket for small essentials' },
  { value: 'VENTED', label: 'Perforated side ventilation' },
  { value: 'ADJUSTABLE', label: 'Elastic, hook-and-loop and drawcord waist' },
] as const;

const TRAINING_SHORTS_DETAILS = [
  {
    image: 'ventilation-zip-pocket.webp',
    title: 'Ventilation + secure storage',
    text: 'The side panel combines an organized perforation pattern with a zip-pocket opening. Hole finish, pocket depth, zipper security, and placement are confirmed during sampling.',
    alt: 'Close-up of perforated ventilation and zip pocket on olive functional training shorts',
  },
  {
    image: 'side-opening-ventilation.webp',
    title: 'Side opening + reinforced hem',
    text: 'The curved side opening supports stride and training movement, while multiple rows of topstitching reinforce the lower edge and create a technical finish.',
    alt: 'Close-up of side opening, perforated panel and reinforced hem stitching on training shorts',
  },
  {
    image: 'adjustable-waistband.webp',
    title: 'Adjustable waist support',
    text: 'Elastic support and hook-and-loop adjustment help tune the fit. Edge softness, holding strength, and skin contact should be checked on the approved sample.',
    alt: 'Close-up of elastic and hook-and-loop adjustable waistband on olive training shorts',
  },
  {
    image: 'inner-drawcord-branding.webp',
    title: 'Internal drawcord + branding',
    text: 'The inside waist shows a secondary drawcord and branded elastic direction. Logo method, stretch behavior, and wash durability are finalized after material review.',
    alt: 'Inside waistband with drawcord and TONTON branding on functional training shorts',
  },
] as const;

const TRAINING_SHORTS_USES = [
  { title: 'Gym & HIIT', text: 'Squats, lunges, kettlebells, battle ropes, box jumps, and everyday strength sessions.' },
  { title: 'Combat conditioning', text: 'MMA fitness work, boxing footwork, bag drills, pad work, and training warm-ups—not presented as certified competition apparel.' },
  { title: 'Outdoor fitness', text: 'Urban workouts, light hiking, obstacle training, travel, and active outdoor use.' },
  { title: 'Utility activewear', text: 'A tactical, functional, and streetwear-ready direction built around practical details and a clean athletic silhouette.' },
] as const;

const FIGHT_SHORTS_SPECS = [
  { value: '2-IN-1', label: 'Athletic shell + compression liner' },
  { value: '4-WAY', label: 'Stretch for unrestricted movement' },
  { value: 'ULTRA-HIGH', label: 'Gladiator side split' },
  { value: 'ANTI-SLIP', label: 'Silicone grip + drawstring waist' },
] as const;

const FIGHT_SHORTS_SCENES = [
  { image: 'combat-scene-full-range.webp', title: 'Full-range movement', text: 'The ultra-high split releases the outer shell for kicks, shots, sprawls, and wide grappling positions.', alt: 'Athlete demonstrating full-range movement in black and white high-split fight shorts' },
  { image: 'combat-scene-kick-high.webp', title: 'Freedom without excess fabric', text: 'A lightweight four-way-stretch shell moves independently while the inner liner maintains support and coverage.', alt: 'Athlete performing a high kick in black 2-in-1 MMA shorts' },
  { image: 'combat-scene-train.webp', title: 'Combat-training coverage', text: 'The fitted inner layer stays close through striking, wrestling, grappling, and functional training.', alt: 'Athlete training in white and black 2-in-1 high-split MMA shorts' },
] as const;

type PageProps = { params: { slug: string } };

export function generateStaticParams() {
  return customizationCategories.map((category) => ({ slug: category.id }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const category = getCustomizationCategory(params.slug);
  const content = category ? customizationPageContent[category.id] : undefined;
  if (!category || !content) {
    return withPageSocialMetadata({
      title: { absolute: 'Customization Page Not Found | TONTON Sportswear' },
      robots: { index: false, follow: false },
    });
  }
  const seoTitles: Record<string, string> = {
    'sublimated-rash-guards': 'Custom Rash Guard Manufacturer | Wholesale BJJ | TONTON',
    'sublimated-training-shorts': 'Custom Training Shorts Manufacturer | Private Label | TONTON',
    'sublimated-bjj-mma-shorts': 'Custom MMA Shorts Manufacturer | Wholesale Grappling Shorts | TONTON',
  };
  const title = seoTitles[category.id] ?? `${category.name} Customization | TONTON Sportswear`;
  const description = category.id === 'sublimated-rash-guards'
    ? 'OEM custom BJJ rash guards for brands and academies. Compare 220 GSM stretch fabric, sleeve lengths, private labels and low-MOQ production. Request a quote.'
    : category.id === 'sublimated-bjj-mma-shorts'
      ? 'Source custom MMA and BJJ grappling shorts for your brand or gym. Compare high-split and standard cuts, private labels, MOQ and sample options. Request a quote.'
      : content.seoDescription;
  const socialImage = category.id === 'sublimated-bjj-mma-shorts'
    ? `${SITE_URL}${content.heroImage}`
    : resolveImage(content.heroImage);
  return withPageSocialMetadata({
    title: { absolute: title },
    description,
    alternates: { canonical: `${SITE_URL}/customization/${category.id}` },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/customization/${category.id}`,
      type: 'website',
      images: [{ url: socialImage, alt: content.heroAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [socialImage],
    },
  });
}

export default function CustomizationCategoryPage({ params }: { params: { slug: string } }) {
  const category = getCustomizationCategory(params.slug);

  if (!category) {
    notFound();
  }

  const content = customizationPageContent[category.id];
  if (!content) {
    notFound();
  }

  const products = getCustomizationProducts(category.id);
  const isRashGuardPage = category.id === 'sublimated-rash-guards';
  const isTrainingShortsPage = category.id === 'sublimated-training-shorts';
  const isFightShortsPage = category.id === 'sublimated-bjj-mma-shorts';
  const builderProduct = category.id === 'sublimated-rash-guards'
    ? 'Rash Guard'
    : category.id === 'sublimated-training-shorts'
      ? 'Training Shorts'
      : 'BJJ / MMA Shorts';
  const builderHref = {
    pathname: '/project-builder',
    query: { product: builderProduct, reference: category.name, source: 'customization-page' },
  };
  const categoryUrl = `${SITE_URL}/customization/${category.id}`;
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: category.name,
    url: categoryUrl,
    description: content.seoDescription,
    reviewedBy: {
      '@type': 'Organization',
      name: 'TONTON Product Development & Quality Control Team',
      parentOrganization: { '@id': ORGANIZATION_ID },
    },
    primaryImageOfPage: isFightShortsPage ? `${SITE_URL}${content.heroImage}` : resolveImage(content.heroImage),
    about: content.projectTypes.map((item) => ({ '@type': 'Thing', name: item.title })),
    ...((isRashGuardPage && content.productDetails) || isTrainingShortsPage ? {
      hasPart: (isTrainingShortsPage ? TRAINING_SHORTS_DETAILS : content.productDetails ?? []).map((detail) => ({
        '@type': 'ImageObject',
        name: detail.title,
        description: detail.text,
        contentUrl: new URL(resolveImage(isTrainingShortsPage ? `${TRAINING_SHORTS_CATEGORY_ROOT}/${detail.image}` : detail.image), SITE_URL).toString(),
      })),
    } : {}),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: products.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: product.name,
        url: `${SITE_URL}/products/${product.id}`,
      })),
    },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Customization', item: `${SITE_URL}/collections` },
      { '@type': 'ListItem', position: 3, name: category.name, item: categoryUrl },
    ],
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: content.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
  const videoSchema = isRashGuardPage ? {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'Custom Rash Guard product construction video',
    description: 'Real product footage showing a custom long-sleeve Rash Guard, panel construction, breathable side panels, artwork placement, and finishing details.',
    thumbnailUrl: `${SITE_URL}/assets/products/rash-guard-products/video/custom-rash-guard-product-video-poster.webp`,
    uploadDate: '2026-09-15',
    duration: 'PT43S',
    contentUrl: `${SITE_URL}/assets/products/rash-guard-products/video/custom-rash-guard-product-video.mp4`,
    embedUrl: `${categoryUrl}#rash-guard-video`,
  } : null;

  const brandVideoSchema = isRashGuardPage ? {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${categoryUrl}#rash-guard-brand-video`,
    name: 'Custom Rash Guard branding and OEM development overview',
    description: 'A 15-second promotional visualization of Rash Guard neckline labeling, garment details and sublimation design direction for private-label brands, gyms and teams. Final materials and construction are confirmed through the approved sample.',
    thumbnailUrl: `${SITE_URL}/assets/products/rash-guard-products/video/rash-guard-brand-customization-v2.webp`,
    uploadDate: '2026-10-15T10:16:56+08:00',
    duration: 'PT15.084S',
    contentUrl: `${SITE_URL}/assets/products/rash-guard-products/video/rash-guard-brand-customization-v2.mp4`,
    embedUrl: `${categoryUrl}#rash-guard-brand-video`,
    inLanguage: 'en',
    publisher: { '@id': ORGANIZATION_ID },
    isPartOf: { '@id': categoryUrl },
  } : null;

  const processSteps = [
    {
      title: 'Define the product brief',
      text: `Share the ${content.processProduct}.`,
    },
    {
      title: 'Review artwork and options',
      text: 'Send logos, brand colors, references, and feature requirements so the mockup and specification can be prepared.',
    },
    {
      title: 'Confirm the sample',
      text: 'Review fit, material, construction, color, branding, and functional details before bulk work begins.',
    },
    {
      title: 'Produce, inspect, and deliver',
      text: 'Production follows the approved details, followed by finished-garment inspection, packing, and shipment preparation.',
    },
  ];

  return (
    <div className={`customization-page customization-page-${category.id}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData([collectionSchema, breadcrumbSchema, faqSchema, ...(videoSchema ? [videoSchema] : []), ...(brandVideoSchema ? [brandVideoSchema] : [])]) }} />

      {isTrainingShortsPage && (
        <Link className="training-shorts-banner" href={builderHref} aria-label="Start a custom functional training shorts project">
          <Image src={`${TRAINING_SHORTS_CATEGORY_ROOT}/training-shorts-banner.webp`} alt="Olive, black and burgundy functional training shorts for gym, combat conditioning and everyday movement" width={2048} height={712} priority unoptimized />
        </Link>
      )}

      <section className="customization-hero">
        <div className="customization-shell customization-hero-grid">
          <div className="customization-hero-copy">
            <nav className="customization-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span>/</span><Link href="/collections">Customization</Link><span>/</span><span>{category.name}</span>
            </nav>
            <p className="customization-kicker">{content.kicker}</p>
            <h1>{isRashGuardPage ? 'Custom BJJ Rash Guard Manufacturer for Teams & Brands' : isTrainingShortsPage ? 'Custom Training Shorts Manufacturer' : isFightShortsPage ? 'Custom MMA & Grappling Shorts Manufacturer' : `Custom ${category.name}`}</h1>
            <p className="customization-hero-lead">{content.heroLead}</p>
            <div className="customization-hero-actions">
              <Link className="customization-button customization-button-red" href={builderHref}>{isRashGuardPage ? 'Get a Rash Guard Quote' : isFightShortsPage ? 'Get an MMA Shorts Quote' : 'Request a Custom Quote'} <span aria-hidden="true">→</span></Link>
              <Link className="customization-text-link" href="#factory-review">See Factory &amp; Sample Checks <span aria-hidden="true">→</span></Link>
            </div>
          </div>
          <figure className="customization-hero-media">
            <Image src={isFightShortsPage ? content.heroImage : resolveImage(content.heroImage)} alt={content.heroAlt} fill priority unoptimized={isRashGuardPage || isTrainingShortsPage || isFightShortsPage} sizes="(max-width: 900px) 100vw, 52vw" />
          </figure>
        </div>
        <div className="customization-shell customization-facts" aria-label="Project benefits">
          <div><strong>FROM 10 PCS</strong><span>Selected custom projects</span></div>
          <div><strong>FREE</strong><span>Custom mockup</span></div>
          <div><strong>OEM / ODM</strong><span>Development support</span></div>
          <div><strong>2004</strong><span>Sportswear experience</span></div>
        </div>
      </section>
      {(isRashGuardPage || isFightShortsPage) && <section className="customization-shell" aria-label="Wholesale sourcing and service" style={{paddingTop:'32px',paddingBottom:'32px'}}>
        <div style={{border:'1px solid #d9dee2',background:'#f5f6f7',padding:'clamp(18px,3vw,36px)'}}>
          <p className="customization-kicker">FACTORY DIRECT / OEM · ODM</p>
          <h2 style={{fontSize:'clamp(25px,3vw,40px)',lineHeight:1.15,margin:'8px 0 12px'}}>{isRashGuardPage ? 'Source wholesale custom rash guards' : 'Source custom MMA fight shorts in bulk'}</h2>
          <p>{isRashGuardPage ? 'For BJJ academies, gyms, distributors and private-label brands: select your sleeve, fabric and artwork before sampling.' : 'For gyms, combat sports brands and distributors: compare fight-short cuts, fabric and liners before planning your size run.'}</p>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,210px),1fr))',gap:'16px',margin:'24px 0'}}>
            <div><strong>Low MOQ</strong><p>Selected projects from 10 pieces; confirm per design and color.</p></div>
            <div><strong>Free design mockup</strong><p>Share artwork and branding for a project-specific visual proof.</p></div>
            <div><strong>Sample &amp; QC</strong><p>Typical sample target 3–7 days after specifications and artwork are confirmed.</p></div>
            <div><strong>Bulk &amp; delivery</strong><p>Approve the sample; production, packing and shipping terms are quoted separately.</p></div>
          </div>
          <div style={{display:'flex',flexWrap:'wrap',gap:'16px',alignItems:'center'}}>
            <Link className="customization-button customization-button-red" href={builderHref}>Request a wholesale quote →</Link>
            <Link className="customization-text-link" href={isRashGuardPage ? '/products/category/rash-guards' : '/products/category/mma-grappling-shorts'}>Browse design references →</Link>
            <Link className="customization-text-link" href={isRashGuardPage ? '/blog/custom-bjj-rash-guards-academy-buying-guide' : '/blog/how-to-choose-custom-mma-shorts'}>Read the buying guide →</Link>
            <Link className="customization-text-link" href="/service-support">Review service terms →</Link>
          </div>
        </div>
      </section>}
      <section id="factory-review" className="mill-check">
        <img loading="lazy" width="1600" height="1067"
          src={resolveImage(isRashGuardPage ? '/assets/factory/factory-slider-07.jpg' : isTrainingShortsPage ? '/assets/factory/quality-control/quality-check-01.JPG' : '/assets/factory/factory-slider-04.jpg')}
          alt={isRashGuardPage ? 'Operator sewing at the TONTON factory' : isTrainingShortsPage ? 'Garment inspection in Xiantao' : 'Sewing team handling printed panels on the hanging line'} />
        <div>
          <p className="mill-label">Xiantao workshop · Sample approval</p>
          <h2>{isRashGuardPage ? 'Check the fit under stretch' : isTrainingShortsPage ? 'Check the waistband and hem in motion' : 'Set the split height before cutting the full run'}</h2>
          <p>{isRashGuardPage ? 'Send your size chart and logo layout. On the first sample, raise both arms to check seam comfort, sleeve tension and how the print stretches across the chest.' : isTrainingShortsPage ? 'Specify your preferred length and pocket layout. Check the sample in a squat for coverage and waistband recovery, then compare both legs against the agreed measurements.' : 'Mark the opening on your reference shorts. Review the waistband, reinforcement at the split and coverage during a high kick. If you choose a liner, approve its length separately.'}</p>
          <a href="/factory">Tour the factory →</a><a href="/service-support">Sampling &amp; production support →</a>
        </div>
      </section>

      <nav className="customization-shell" aria-label="Custom order planning shortcuts" style={{display:'flex',flexWrap:'wrap',gap:'1rem',paddingTop:'1rem',paddingBottom:'1rem'}}>
        <a href="#custom-products">Compare product references</a>
        <Link href={isRashGuardPage ? '/resources/220gsm-rash-guard-fabric-guide' : builderProduct === 'Training Shorts' ? '/resources/training-shorts-fabric-ventilation-pocket-guide' : '/resources/high-split-vs-standard-grappling-shorts'}>
          {isRashGuardPage ? 'Check the 220 GSM fabric reference' : builderProduct === 'Training Shorts' ? 'Compare fabrics, vents and pockets' : 'Compare high-split and standard cuts'}
        </Link>
        <Link href="/blog/custom-fightwear-sample-approval-checklist">Sample approval checks</Link>
        <Link href="/cases/us-repeat-customer">Inspect a documented customer case</Link>
        <Link href={`/project-builder?product=${encodeURIComponent(builderProduct)}&reference=${encodeURIComponent(category.name)}&source=customization-planning-shortcuts`}>Prepare your project brief</Link>
      </nav>
      <AnswerEvidencePanel question={content.quickAnswerQuestion} answer={content.quickAnswer} reviewedDate="November 18, 2026" sourceNote="Based on published TONTON garment references, actual sample-detail photographs and the documented sample-approval workflow. Performance tests, commercial terms and event eligibility require project-specific confirmation." quoteHref={`/project-builder?product=${encodeURIComponent(builderProduct)}&reference=${encodeURIComponent(category.name)}&source=customization-answer`} planningHref="/resources/custom-fightwear-size-quantity-planning#quantity-planner" />

      {isRashGuardPage && (
        <section className={`customization-shell ${sourcing.section}`} aria-labelledby="rash-guard-order-route">
          <div className="customization-overview-heading">
            <p className="customization-kicker">ACADEMY ORDERS / PRIVATE LABEL</p>
            <h2 id="rash-guard-order-route">Custom Jiu Jitsu rash guards for academies and private labels</h2>
          </div>
          <div className="customization-overview-copy"><p className="customization-overview-lead">For a ranked set, keep one chest design and identify each sleeve color by rank. A 30-piece example could include 12 white, 10 blue and 8 purple sleeve versions. Break each color down by size and confirm minimums per version before ordering.</p></div>
          <div className="customization-audience-grid">
            <article><span>01</span><h3>Custom BJJ rash guards by rank</h3><p>Send the academy logo, sleeve choice and quantity by size. Identify any youth fits, athlete names or rank-color variants separately so each pattern and artwork version can be reviewed.</p><Link className="customization-card-link" href="/project-builder?product=Rash%20Guard&amp;use=Team%20%2F%20academy%20uniform&amp;source=rash-guard-academy-route&amp;reference=Academy%20rash%20guard%20order">Plan academy rash guards →</Link></article>
            <article><span>02</span><h3>Private-label rash guard manufacturing</h3><p>Define the target customer, fit, brand colors, labels and packaging. Approve a material and finished sample before committing to a retail size range or repeat-order specification.</p><Link className="customization-card-link" href="/project-builder?product=Rash%20Guard&amp;use=Retail%20%2F%20private%20label&amp;source=rash-guard-brand-route&amp;reference=Private-label%20rash%20guard%20collection">Brief your private-label collection →</Link></article>
            <article><span>03</span><h3>Matching rash guard and shorts kits</h3><p>Coordinate the artwork while specifying tops and shorts separately. List quantities for each garment, size and colorway; do not assume one combined minimum covers every style.</p><Link className="customization-card-link" href="/project-builder?product=Coordinated%20Team%20Kit&amp;use=Team%20%2F%20academy%20uniform&amp;source=rash-guard-kit-route&amp;reference=Matching%20rash%20guard%20and%20shorts%20kit">Plan a coordinated team kit →</Link></article>
          </div>
          <div className={sourcing.feature}>
            <div className={sourcing.copy}>
              <article className={sourcing.topic}><h3>Custom rash guard printing for brands and teams</h3><p>TONTON develops all-over sublimated BJJ and MMA rash guards with project-specific artwork, fabric, fit and labels. Compare <Link href="/sports/compression-shirts">wholesale custom compression shirts</Link> for fitness and base-layer programs, or inspect the <Link href="/factory/digital-sublimation-printing">digital sublimation printing workshop</Link> before selecting a print route.</p></article>
              <article className={sourcing.topic}><h3>Wholesale rash guards: compare samples at the same size</h3><p>For a close fit, start with a 220 gsm stretch knit (85% polyester, 15% spandex) and compare it with a mesh-panel sample for ventilation. Check print opacity across the shoulders, seam comfort under the arms and hem movement during a roll. Confirm the fabric for each style.</p><div className={sourcing.links}><Link className="customization-card-link" href="/blog/club-fightwear-reorder-sheet">See a worked size and rank breakdown →</Link></div></article>
              <article className={sourcing.topic}><h3>Wholesale custom rash guards for distributors</h3><p>For a repeatable range, send the planned SKU list, quantities by size and color, neck label and packing requirements, target market and reorder schedule. Confirm garment, decoration, packaging and shipping terms separately. For sample approval, compare the <Link href="/fabrics/220-gsm-stretch-knit"><u>220 GSM stretch knit</u></Link>, seam finish and optional gripper; confirm the chosen construction for each SKU.</p><div className={sourcing.links}><Link className="customization-card-link" href="/project-builder?product=Rash%20Guard&amp;use=Retail%20%2F%20private%20label&amp;source=rash-guard-wholesale&amp;reference=Wholesale%20rash%20guard%20range">Request wholesale pricing →</Link><Link className="customization-card-link" href="/solutions/private-label-fightwear">Explore private label development →</Link><Link className="customization-card-link" href="/solutions/bjj-academy-uniforms">Explore academy team orders →</Link></div></article>
              <article className={sourcing.topic}><h3>Confirm the order basis before comparing prices.</h3><p>Selected projects start from 10 pieces. Ask how the minimum applies to sleeve length, design, colorway and size allocation. The written quote should identify materials, labels, packaging, sample charges, shipping basis and timing.</p><div className={sourcing.links}><Link className="customization-card-link" href="/resources/custom-fightwear-size-quantity-planning#quantity-planner">Prepare quantities by garment and size →</Link><Link className="customization-card-link" href="/blog/sublimated-fightwear-printing-and-durability-guide">Review print color and durability approval →</Link></div></article>
            </div>
            <div className={sourcing.media}>
              <figure><img src="https://assets.tontongear.com/assets/factory/sublimation-printing/printed-pattern-panels.webp" width="1200" height="800" loading="lazy" decoding="async" alt="Printed sportswear pattern panels moving through TONTON factory equipment" /><figcaption>Digital sublimation and printed panel preparation</figcaption></figure>
              <figure><img src="https://assets.tontongear.com/assets/factory/intelligent-sewing/sewing-line-aisle.webp" width="1200" height="800" loading="lazy" decoding="async" alt="TONTON sewing workshop with an overhead intelligent garment hanging line" /><figcaption>Intelligent sewing line in Xiantao</figcaption></figure>
            </div>
          </div>
        </section>
      )}

      <section className="customization-overview customization-shell">
        <div className="customization-overview-heading">
          <p className="customization-kicker">PRODUCT DIRECTION</p>
          <h2>{content.overviewTitle}</h2>
        </div>
        <div className="customization-overview-copy">
          <p className="customization-overview-lead">{content.overviewLead}</p>
          <p>{content.overviewText}</p>
        </div>
        <div className="customization-audience-grid">
          {content.projectTypes.map((item, index) => (
            <article key={item.title}>
              <span>0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      {isFightShortsPage && (
        <section className={`customization-shell ${sourcing.section}`} aria-labelledby="fight-short-sourcing-title">
          <div className="customization-overview-heading">
            <p className="customization-kicker">PRIVATE LABEL / WHOLESALE SOURCING</p>
            <h2 id="fight-short-sourcing-title">Private label MMA and grappling shorts: compare cuts, liners and branding</h2>
          </div>
          <div className="customization-overview-copy">
            <p className="customization-overview-lead">Compare a high split for kicking drills with a standard cut for more thigh coverage. For a like-for-like quote, specify the inseam, liner, waistband and logo positions for each style.</p>
            <p>For wholesale MMA shorts, price each cut separately. Keep the size mix, artwork, delivery address and packaging identical so the quote shows what the liner adds.</p>
            <Link className="customization-card-link" href="/products/custom-logo-shorts">Compare short-cut custom MMA fight shorts (outer shell) →</Link><p>For custom BJJ shorts, check the closure against your gym or event requirements before approving hardware or fasteners.</p>
          </div>
          <div className="customization-audience-grid">
            <article><span>01</span><h3>Define the garment</h3><p>Record short length, side split, outer fabric, optional compression liner, waistband system, size chart and reinforcement points.</p><Link className="customization-card-link" href="/products/high-split-grappling-shorts">Inspect high-split 2-in-1 grappling shorts →</Link></article>
            <article><span>02</span><h3>Align brand artwork</h3><p>Share vector logos, panel artwork, color references, sponsor placements, labels and packing requirements before confirming the mockup.</p><Link className="customization-card-link" href="/resources/prepare-artwork-for-sublimation">Prepare sublimation artwork →</Link></article>
            <article><span>03</span><h3>Compare the order basis</h3><p>Use the same quantity by size and color, sample requirements, destination and delivery target. Confirm project-specific MOQ, pricing and timing in the quote.</p><Link className="customization-card-link" href="/resources/custom-fightwear-sampling-moq">Review sampling and order planning →</Link></article>
          </div>
          <div className={sourcing.feature}>
            <div className={sourcing.copy}>
              <article className={sourcing.topic}><h3>What to check when choosing a grappling shorts manufacturer</h3><p>Ask how the supplier controls fabric cutting around the side split, print placement across seams, reinforcement at split ends, and the waistband and liner attachment. Inspect the physical sample for movement, coverage, measurements and seam comfort; retain the approved specification for future orders. TONTON supports both branded reference styles and project-specific OEM development.</p><div className={sourcing.links}><Link className="customization-card-link" href="/factory/computerized-fabric-cutting">Inspect precision fabric cutting →</Link><Link className="customization-card-link" href="/resources/fightwear-quality-inspection-checklist">Review the production QC checklist →</Link><Link className="customization-card-link" href="/solutions/private-label-fightwear">Plan a private-label MMA shorts collection →</Link><Link className="customization-card-link" href={builderHref}>Request a custom fight-shorts quote →</Link></div></article>
            </div>
            <div className={sourcing.media}>
              <figure><img src="https://assets.tontongear.com/assets/factory/fabric-cutting/laser-cutting-head.webp" width="1200" height="800" loading="lazy" decoding="async" alt="Close-up of the cutting head over printed sportswear fabric at the TONTON factory" /><figcaption>Precision cutting of printed garment panels</figcaption></figure>
            </div>
          </div>
        </section>
      )}

      {(isRashGuardPage || isFightShortsPage) && <CustomOrderDecisions family={isRashGuardPage ? 'rashGuard' : 'mmaShorts'} />}

      <section className="customization-options">
        <div className="customization-shell customization-options-grid">
          <figure className="customization-options-media">
            <Image src={isFightShortsPage ? content.optionsImage : resolveImage(content.optionsImage)} alt={content.optionsAlt} fill unoptimized={isRashGuardPage || isFightShortsPage} sizes="(max-width: 900px) 100vw, 50vw" />
          </figure>
          <div className="customization-options-copy">
            <p className="customization-kicker customization-kicker-light">CUSTOMIZATION OPTIONS</p>
            <h2>{content.optionsTitle}</h2>
            <p className="customization-options-lead">{content.optionsLead}</p>
            <div className="customization-option-list">
              {content.options.map((option, index) => (
                <article key={option.title}>
                  <span>0{index + 1}</span>
                  <div><h3>{option.title}</h3><p>{option.text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {isTrainingShortsPage && (
        <>
          <section className="training-shorts-construction customization-shell" aria-labelledby="training-shorts-construction-title">
            <div className="training-shorts-section-heading">
              <div>
                <p className="customization-kicker">FUNCTIONAL PRODUCT CONSTRUCTION</p>
                <h2 id="training-shorts-construction-title">Technical details built for movement and everyday utility.</h2>
              </div>
              <p>This reference combines a light, structured woven direction with adjustable waist support, secure storage, airflow details, shaped panel lines, and reinforced finishing. Final composition, weight, stretch, and trim specifications are confirmed against the approved sample.</p>
            </div>
            <div className="training-shorts-spec-grid" aria-label="Functional training shorts development points">
              {TRAINING_SHORTS_SPECS.map((spec) => <article key={spec.value}><strong>{spec.value}</strong><span>{spec.label}</span></article>)}
            </div>
            <div className="training-shorts-overview-grid">
              <figure>
                <Image src={`${TRAINING_SHORTS_CATEGORY_ROOT}/training-shorts-flatlay.webp`} alt="Front overview of olive functional training shorts with adjustable waist, ventilation and contrast panels" width={1600} height={1600} unoptimized />
                <figcaption><span>FRONT CONSTRUCTION</span><h3>Review the complete functional system.</h3><p>Check the athletic silhouette, front shaping, perforated side details, curved hem, contrast stretch zones, waistband adjustment, and branding placement together.</p></figcaption>
              </figure>
              <figure>
                <Image src={`${TRAINING_SHORTS_CATEGORY_ROOT}/training-shorts-back.webp`} alt="Back overview of olive functional training shorts with shaped seams and side pocket opening" width={1600} height={1600} unoptimized />
                <figcaption><span>BACK & SIDE CONSTRUCTION</span><h3>Inspect panel shaping and movement areas.</h3><p>The rear and side views make seam direction, pocket integration, hem reinforcement, stretch-panel placement, and overall balance easier to approve before bulk production.</p></figcaption>
              </figure>
            </div>
          </section>

          <section className="training-shorts-details">
            <div className="customization-shell">
              <div className="training-shorts-section-heading training-shorts-section-heading-light">
                <div><p className="customization-kicker customization-kicker-light">REAL PRODUCT DETAILS</p><h2>Inspect the pocket, ventilation, waist, and finishing before sampling.</h2></div>
                <p>These close-ups show the visible product direction. Exact stitch type, fabric composition, perforation method, zipper specification, and logo process remain project-specific until confirmed.</p>
              </div>
              <div className="training-shorts-detail-grid">
                {TRAINING_SHORTS_DETAILS.map((detail, index) => (
                  <article key={detail.image}>
                    <figure><Image src={`${TRAINING_SHORTS_CATEGORY_ROOT}/${detail.image}`} alt={detail.alt} width={1600} height={1600} unoptimized /></figure>
                    <div><span>0{index + 1}</span><h3>{detail.title}</h3><p>{detail.text}</p></div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="training-shorts-use customization-shell" aria-labelledby="training-shorts-use-title">
            <div className="training-shorts-section-heading">
              <div><p className="customization-kicker">USE CASES</p><h2 id="training-shorts-use-title">A hybrid direction across training, outdoor activity, and functional style.</h2></div>
              <p>The silhouette can support several markets without making an unsupported competition-rule claim. Final product copy should follow the approved fabric, construction, and test results.</p>
            </div>
            <div className="training-shorts-use-grid">
              {TRAINING_SHORTS_USES.map((use, index) => <article key={use.title}><span>0{index + 1}</span><h3>{use.title}</h3><p>{use.text}</p></article>)}
            </div>
            <aside className="training-shorts-verification">
              <div><p className="customization-kicker">DEVELOPMENT CHECKPOINTS</p><h3>Confirm the specification before making performance claims.</h3></div>
              <ul>
                <li>Fabric composition, GSM, stretch, and recovery</li>
                <li>Abrasion, pilling, and colorfastness</li>
                <li>Perforation edge stability and tear resistance</li>
                <li>Zip-pocket strength and pull security</li>
                <li>Waist adjustment comfort and holding power</li>
                <li>Crotch, hem, logo, wash, and rub durability</li>
              </ul>
            </aside>
          </section>
        </>
      )}

      {isFightShortsPage && (
        <>
          <section className="fight-shorts-construction customization-shell" aria-labelledby="fight-shorts-construction-title">
            <div className="fight-shorts-section-heading">
              <div>
                <p className="customization-kicker">2-IN-1 HIGH-SPLIT CONSTRUCTION</p>
                <h2 id="fight-shorts-construction-title">Support inside. Unrestricted movement outside.</h2>
              </div>
              <p>These men&apos;s gladiator shorts combine a breathable quick-dry outer layer with a soft, supportive inner compression liner. The ultra-high split is designed for MMA, wrestling, grappling, boxing, and high-intensity gym training.</p>
            </div>
            <div className="fight-shorts-spec-grid" aria-label="Core fight-short specifications">
              {FIGHT_SHORTS_SPECS.map((spec) => <article key={spec.value}><strong>{spec.value}</strong><span>{spec.label}</span></article>)}
            </div>
            <div className="fight-shorts-evidence-grid">
              <figure>
                <Image src={`${FIGHT_SHORTS_CATEGORY_ROOT}/construction-overview.webp`} alt="2-in-1 high-split MMA shorts construction overview with outer fabric, inner liner, stitching, and waistband details" width={864} height={1821} unoptimized />
                <figcaption><span>CONSTRUCTION OVERVIEW</span><h3>Review the shell, liner, split, and waistband as one system.</h3><p>The outer shell uses a thick-yet-lightweight four-way-stretch direction, while the inner layer provides coverage and can carry approved custom artwork.</p></figcaption>
              </figure>
              <figure>
                <Image src={`${FIGHT_SHORTS_CATEGORY_ROOT}/detail-performance-board.webp`} alt="Close-up product details showing elastic waistband, reinforced seams, inner liner, side split, and quick-dry fabric" width={1360} height={2048} unoptimized />
                <figcaption><span>REAL PRODUCT DETAILS</span><h3>Inspect the areas that matter before sampling.</h3><p>Review reinforced stitching, the built-in liner, quick-dry fabric, side-split hem, elastic waist, drawstring direction, silicone grip, and tagless label requirements.</p></figcaption>
              </figure>
            </div>
          </section>

          <section className="fight-shorts-movement">
            <div className="customization-shell">
              <div className="fight-shorts-section-heading fight-shorts-section-heading-light">
                <div><p className="customization-kicker customization-kicker-light">COMBAT MOVEMENT</p><h2>Built for kicks, sprawls, shots, and hard training.</h2></div>
                <p>The outer short opens freely through the leg while the fitted compression layer maintains secure coverage underneath.</p>
              </div>
              <div className="fight-shorts-scene-grid">
                {FIGHT_SHORTS_SCENES.map((scene) => (
                  <figure key={scene.image}>
                    <Image src={`${FIGHT_SHORTS_CATEGORY_ROOT}/${scene.image}`} alt={scene.alt} width={1254} height={1254} unoptimized />
                    <figcaption><h3>{scene.title}</h3><p>{scene.text}</p></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          <section className="fight-shorts-size customization-shell" aria-labelledby="fight-shorts-size-title">
            <div className="fight-shorts-section-heading">
              <div><p className="customization-kicker">SIZE & FIT REFERENCE</p><h2 id="fight-shorts-size-title">Use the XS–5XL chart as a starting point.</h2></div>
              <p>The supplied EU and US regular-fit guide shows waist circumference and outer-short length. Final grading, tolerance, and size assortment are confirmed against the approved project specification.</p>
            </div>
            <figure>
              <Image src={`${FIGHT_SHORTS_CATEGORY_ROOT}/high-split-size-guide.webp`} alt="Men's 2-in-1 high-split MMA shorts size guide from XS to 5XL with waist and outseam measurements" width={1536} height={1024} unoptimized />
            </figure>
          </section>
        </>
      )}

      <section className="customization-products customization-shell" id="custom-products">
        <div className="customization-section-heading">
          <div><p className="customization-kicker">{isRashGuardPage ? 'REAL PRODUCT REFERENCES' : 'PRODUCT EXAMPLES'}</p><h2>{isRashGuardPage ? 'Compare two custom Rash Guard directions.' : `Explore ${category.name.toLowerCase()} directions`}</h2></div>
          <p>{isRashGuardPage ? 'A long-sleeve sublimated graphic sample and a tonal black short-sleeve sample are shown from multiple angles so buyers can review fit, fabric, seam direction, labeling, and branding areas.' : 'Use these products as a starting point. Colors, artwork, sizing, and selected construction details can be reviewed for your project.'}</p>
        </div>
        {content.skuGroups ? (
          <>
            <div className="customization-sku-grid">
              {content.skuGroups.map((group) => (
                <article className="customization-sku-card" key={group.name}>
                  <div className="customization-sku-gallery">
                    {group.images.map((image, index) => (
                      <figure className={index === 0 ? 'customization-sku-image customization-sku-image-featured' : 'customization-sku-image'} key={image.src}>
                        <Image src={resolveImage(image.src)} alt={image.alt} fill unoptimized sizes={index === 0 ? '(max-width: 660px) 100vw, (max-width: 1000px) 50vw, 33vw' : '(max-width: 660px) 33vw, 12vw'} />
                      </figure>
                    ))}
                  </div>
                  <div className="customization-sku-copy">
                    <span className="customization-sku-swatch" style={{ backgroundColor: group.color }} aria-hidden="true" />
                    <div><h3>{group.name}</h3><p>{group.summary}</p></div>
                  </div>
                </article>
              ))}
            </div>
            <div className="customization-product-links" aria-label="Related Rash Guard product specifications">
              <span>Related product specifications</span>
              {products.map((product) => <Link href={`/products/${product.id}`} key={product.id}>{product.name}<span aria-hidden="true">→</span></Link>)}
            </div>
          </>
        ) : (
          <div className="customization-product-grid">
            {products.map((product) => (
              <article className="customization-product-card" key={product.id}>
                <Link className="customization-product-image" href={`/products/${product.id}`}>
                  <Image src={resolveImage(product.image)} alt={product.name} fill sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                </Link>
                <div className="customization-product-copy">
                  <p>Custom {category.name}</p>
                  <h3><Link href={`/products/${product.id}`}>{product.name}</Link></h3>
                  <span>{product.description}</span>
                  <Link className="customization-card-link" href={`/products/${product.id}`}>View product details <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {isRashGuardPage && (
        <section className="customization-brand-video" id="rash-guard-brand-video" aria-labelledby="brand-video-title">
          <div className="customization-shell">
            <div className="customization-section-heading">
              <div><p className="customization-kicker">CUSTOM RASH GUARD / OEM &amp; ODM</p><h2 id="brand-video-title">Bring your Rash Guard brand direction into focus.</h2></div>
              <p>A 15-second overview for fightwear brands, BJJ academies and MMA teams exploring custom labeling, garment details and sublimation design.</p>
            </div>
            <figure className="customization-brand-video-media">
              <video controls playsInline preload="none" width="1280" height="720" poster="/assets/products/rash-guard-products/video/rash-guard-brand-customization-v2.webp" aria-label="Custom Rash Guard branding and OEM development overview" aria-describedby="brand-video-caption">
                <source src="/assets/products/rash-guard-products/video/rash-guard-brand-customization-v2.mp4" type="video/mp4" />
                <a href="/assets/products/rash-guard-products/video/rash-guard-brand-customization-v2.mp4">Watch the Rash Guard customization overview</a>
              </video>
              <figcaption id="brand-video-caption">Promotional visualization of custom Rash Guard development. Confirm fabric, labels, artwork and construction on your approved sample before bulk production.</figcaption>
            </figure>
            <div className="customization-brand-video-footer">
              <p>Share your logo, preferred colors, quantity and size range to discuss a private-label Rash Guard project.</p>
              <Link className="rg-btn-primary" href={builderHref}>Start Your Rash Guard Project</Link>
            </div>
          </div>
        </section>
      )}

      {isRashGuardPage && (
        <section className="customization-video" id="rash-guard-video">
          <div className="customization-shell customization-video-grid">
            <div className="customization-video-copy">
              <p className="customization-kicker">REAL PRODUCT VIDEO</p>
              <h2>Inspect the Rash Guard construction in motion.</h2>
              <p className="customization-video-lead">Real product footage gives buyers a closer view of how artwork, stretch panels, seams, and finishing details work together on a custom long-sleeve Rash Guard.</p>
              <div className="customization-video-points">
                <article><span>01</span><div><h3>Panel construction</h3><p>Review the neckline, raglan sleeve shape, side-panel direction, and visible seam transitions.</p></div></article>
                <article><span>02</span><div><h3>Breathable side panel</h3><p>See the mesh-panel area and how it is integrated into the body construction.</p></div></article>
                <article><span>03</span><div><h3>Custom artwork placement</h3><p>Check how full-body graphics, color blocking, and logo areas read on the finished sample.</p></div></article>
              </div>
            </div>
            <figure className="customization-video-media">
              <video controls playsInline preload="metadata" poster="/assets/products/rash-guard-products/video/custom-rash-guard-product-video-poster.webp" aria-label="Custom long-sleeve Rash Guard product video">
                <source src="/assets/products/rash-guard-products/video/custom-rash-guard-product-video.mp4" type="video/mp4" />
                Your browser does not support the video element.
              </video>
              <figcaption>Real product footage · Custom long-sleeve Rash Guard sample</figcaption>
            </figure>
          </div>
        </section>
      )}

      {content.productDetails && (
        <section className="customization-details">
          <div className="customization-shell">
            <div className="customization-section-heading">
              <div><p className="customization-kicker customization-kicker-light">PERFORMANCE CONSTRUCTION</p><h2>Inspect the fabric, seams, mesh, and finishing details.</h2></div>
              <p>Real sample photography shows the product areas a buyer should review before approving a custom sublimated graphic Rash Guard for BJJ, MMA, grappling, or training.</p>
            </div>
            {isRashGuardPage && (
              <dl className="customization-detail-specs" aria-label="Custom sublimated Rash Guard construction summary">
                <div><dt>Fabric direction</dt><dd>Polyester-spandex stretch performance fabric</dd></div>
                <div><dt>Ventilation option</dt><dd>Underarm and side mesh panel</dd></div>
                <div><dt>Seam direction</dt><dd>Low-profile flatlock construction</dd></div>
                <div><dt>Hem option</dt><dd>Silicone anti-slip grip</dd></div>
              </dl>
            )}
            {isRashGuardPage && <p>Compare actual sample details for custom BJJ rash guards: mesh panels, flatlock seams and an optional silicone gripper hem. These construction choices can be specified for private-label academy and brand orders. Click a detail photograph to inspect the full image.</p>}
            <div className="customization-detail-grid">
              {content.productDetails.map((detail, index) => (
                <article className="customization-detail-card" key={detail.title}>
                  <figure><a href={resolveImage(detail.image)} target="_blank" rel="noopener noreferrer" aria-label={`Enlarge: ${detail.title}`}><Image src={resolveImage(detail.image)} alt={detail.alt} fill unoptimized sizes="(max-width: 660px) 100vw, (max-width: 1000px) 50vw, 25vw" /></a></figure>
                  <div><span>0{index + 1}</span><h3>{detail.title}</h3><p>{detail.text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {isRashGuardPage && <section className="customization-overview customization-shell" aria-labelledby="rash-construction-approval"><h2 id="rash-construction-approval">Specify the construction before approving your rash guard sample.</h2><p>Send the mesh placement, seam finish and silicone hem requirements with your artwork and size allocation. Review these details together with <Link href="/fabrics/stretch-mesh">stretch mesh options</Link>, the <Link href="/resources/rash-guard-fabric-construction">rash guard fabric and construction guide</Link> and the <Link href="/resources/custom-fightwear-sampling-moq">sampling and MOQ guide</Link>.</p><p><Link href="/project-builder?product=Rash%20Guard&source=rash-guard-construction-details&reference=Mesh%20Flatlock%20Silicone%20Hem">Request a rash guard sample with these construction details →</Link></p></section>}

      {content.fabricGuide && content.craftSteps && (
        <section className="customization-technical customization-shell">
          <div className="customization-fabric-guide">
            <p className="customization-kicker">FABRIC DIRECTION</p>
            <h2>{content.fabricGuide.title}</h2>
            <p className="customization-technical-lead">{content.fabricGuide.intro}</p>
            <div className="customization-fabric-grid">
              {content.fabricGuide.items.map((item) => <article key={item.title}><h3>{item.title}</h3><p>{item.text}</p></article>)}
            </div>
          </div>
          <div className="customization-craft">
            <p className="customization-kicker">RASH GUARD CRAFT</p>
            <h2>How a sublimated Rash Guard moves from artwork to inspection.</h2>
            <div className="customization-craft-list">
              {content.craftSteps.map((step, index) => <article key={step.title}><span>0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></article>)}
            </div>
          </div>
        </section>
      )}

      <section className="customization-process">
        <div className="customization-shell customization-process-grid">
          <div className="customization-process-heading">
            <p className="customization-kicker">OEM / ODM PROCESS</p>
            <h2>From your idea to an approved custom product.</h2>
            <p>{content.processLead}</p>
            <Link className="customization-text-link customization-text-link-dark" href="/service-support">See the detailed service process <span aria-hidden="true">→</span></Link>
          </div>
          <div className="customization-process-list">
            {processSteps.map((step, index) => (
              <article key={step.title}>
                <span>0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProcurementEvidence slug={category.id} />



      {isRashGuardPage && <InternationalBuyerFeedback family="rash" />}
      {isFightShortsPage && <InternationalBuyerFeedback family="shorts" />}
      {isRashGuardPage && <FrenchBuyerFeedback />}
      {isRashGuardPage && <SouthAfricaBuyerFeedback />}

      <section className="customization-faq customization-shell">
        <div className="customization-faq-heading">
          <p className="customization-kicker">BUYER FAQ</p>
          <h2>{content.faqTitle}</h2>
          <p>Clear answers for brands, gyms, academies, teams, distributors, and private-label buyers.</p>
          <div className="customization-faq-actions">
            <Link href="/resources">Read Buyer Resources <span aria-hidden="true">→</span></Link>
            <Link href={builderHref}>Build Your Project Brief <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="customization-faq-list">
          {content.faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary><span>{String(index + 1).padStart(2, '0')}</span>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="customization-related">
        <div className="customization-shell customization-related-inner">
          <p className="customization-kicker customization-kicker-light">EXPLORE RELATED CUSTOMIZATION</p>
          <h2>{isRashGuardPage ? 'Order matching no-gi sets for your academy' : isFightShortsPage ? 'Choose a top for your custom MMA trunks' : 'Build a coordinated product range.'}</h2>
          {isRashGuardPage && <p>For a 24-person academy order, send separate size counts for tops and shorts. A medium rash guard may pair with large shorts. Mark the sleeve color by rank and confirm which athletes need a second top.</p>}
          {isFightShortsPage && <p>For a team kit, mark the sponsor position on both the shorts and the rash guard. Check the layout with the shirt untucked so its hem does not cover the sponsor on the waistband.</p>}
          <div className="customization-related-links">
            {isRashGuardPage && <Link href="/blog/how-to-choose-fabric-for-custom-rash-guards">Compare rash guard fabrics →</Link>}
            {isFightShortsPage && <Link href="/blog/custom-mma-bjj-fightwear-sizing-guide">Check fightwear sizing →</Link>}
            <Link href="/sports/wrestling-singlets">Custom wrestling singlets →</Link>
            {customizationCategories.filter((item) => item.id !== category.id).map((item) => (
              <Link href={`/customization/${item.id}`} key={item.id}>{item.name}<span aria-hidden="true">→</span></Link>
            ))}
          </div>
        </div>
      </section>

      {isRashGuardPage && <BuyerFitSpecification family="rashGuard" />}

      {(isRashGuardPage || isFightShortsPage) && <CustomerCaseTeaser />}
      <BuyerLearningPath family={isRashGuardPage ? 'rashGuard' : isTrainingShortsPage ? 'trainingShorts' : 'mmaShorts'} />
      <RelatedResources slugs={category.id === 'sublimated-rash-guards' ? ['rash-guard-fabric-construction', 'flatlock-vs-overlock-rash-guard-seams', 'rash-guard-sublimation-logo-placement', 'prepare-artwork-for-sublimation'] : category.id === 'sublimated-bjj-mma-shorts' ? ['high-split-grappling-shorts-specifications', 'high-split-vs-standard-grappling-shorts', '2-in-1-grappling-shorts-liner-construction', 'grappling-shorts-waistband-silicone-grip'] : ['training-shorts-fabric-ventilation-pocket-guide', 'fightwear-quality-inspection-checklist', 'prepare-artwork-for-sublimation', 'custom-fightwear-sampling-moq']} />

      <section className="customization-cta">
        <div className="customization-shell customization-cta-inner">
          <div><p className="customization-kicker customization-kicker-light">START YOUR PROJECT</p><h2>Tell us what you want to make.</h2></div>
          <div><p>Share your product type, quantity, target market, size range, artwork, and reference ideas. We will use them to clarify the next development step.</p><Link className="customization-button customization-button-red" href={builderHref}>Build Your Project Brief <span aria-hidden="true">→</span></Link></div>
        </div>
      </section>
    </div>
  );
}
