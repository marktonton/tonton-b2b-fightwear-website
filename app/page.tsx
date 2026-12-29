'use client';
import { serializeStructuredData } from '../lib/structured-data';

import './home-product-media.css';
import { FactoryFigures, Cooperation } from '../components/BuyerSections';

import { ORGANIZATION_ID, SITE_URL } from '../lib/site-entity';
import CustomerCaseTeaser from '../components/CustomerCaseTeaser';
import BuyerLearningPath from '../components/BuyerLearningPath';
import BuyerFacts from '../components/BuyerFacts';
import BuyerSolutionsLinks from '../components/BuyerSolutionsLinks';

import React, { useState, useEffect } from 'react';
import { resolveImage } from '../lib/image-resolver';
import productsDataRaw from '../data/products.json';
import RelatedResources from '../components/RelatedResources';

interface Product {
  id: string;
  categoryId: string;
  name: string;
  image: string;
  description: string;
  features?: string[];
}

interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
}

const productsData = productsDataRaw as {
  categories: Category[];
  products: Product[];
};

const FAQ_ITEMS = [
  {
    question: 'What custom sportswear can TONTON produce?',
    answer: 'We work on custom fight wear, teamwear, activewear, gymwear and related sportswear projects. The exact product range is confirmed around your design and project brief.',
  },
  {
    question: 'Can you add our logo and support OEM or ODM work?',
    answer: 'Yes. Share your logo, artwork and requirements so our design and production team can confirm the suitable customization route for your project.',
  },
  {
    question: 'How do you confirm MOQ and repeat orders?',
    answer: 'MOQ and repeat-order terms depend on the product, customization details and production plan. We confirm them with you before the order is finalized.',
  },
  {
    question: 'Can you help with colors, labels and packaging?',
    answer: 'We can review color direction, labels and packaging requirements as part of the project brief and confirm the available options for your order.',
  },
  {
    question: 'What artwork files should we send?',
    answer: 'Please send your logo, design references and any available artwork files through the inquiry form. Our team will review the materials and advise on the next step.',
  },
  {
    question: 'How are sampling and production timing confirmed?',
    answer: 'Sampling and bulk-production timing are confirmed after the product, artwork and order details are reviewed. We will provide a project-specific schedule.',
  },
  {
    question: 'How will we receive progress updates?',
    answer: 'We keep project communication aligned around the confirmed production plan and share updates through the agreed contact channel.',
  },
  {
    question: 'What happens if there is a delivery or after-sales issue?',
    answer: 'Contact our team with the order details and issue description. We will review the situation and advise on the appropriate next step.',
  },
];

const BANNERS = [
  {
    desktop: 'assets/banners/banner-dark-desktop.jpg',
    mobile: 'assets/banners/banner-dark-mobile.jpg',
    alt: 'Custom fightwear manufacturing for teams and brands',
  },
  {
    desktop: 'assets/factory/factory-slider-01.jpg',
    alt: 'Intelligent hanging system and sewing operators in our Xiantao factory',
    kind: 'workshop',
    eyebrow: 'XIANTAO, HUBEI  /  TONTON FACTORY',
    title: 'INSIDE OUR SEWING FLOOR',
    description: 'Our overhead hanging system moves cut panels between sewing stations. See how the team handles each stage of production.',
    link: '/factory/intelligent-garment-hanging-system',
    action: 'SEE THE LINE IN ACTION',
  },
  {
    desktop: 'assets/process/01-project-brief-design.webp',
    alt: 'TONTON designers preparing custom sportswear artwork',
    kind: 'studio',
    eyebrow: 'DESIGN  /  SAMPLING  /  PRIVATE LABEL',
    title: 'FROM ARTWORK TO APPROVED SAMPLE',
    description: 'Choose a fabric, refine the fit and check your logo on a sample before bulk production.',
    link: '#cooperation',
    action: 'COMPARE SERVICES',
  },
  {
    desktop: 'assets/banners/banner-light-desktop.jpg',
    mobile: 'assets/banners/banner-light-mobile.jpg',
    alt: 'OEM and ODM custom sportswear production',
  },
];

const CUSTOMIZATION_ENTRIES = [
  {
    number: '01',
    title: 'Custom Rash Guards',
    description: 'Full-sublimation Rash Guards for academies, fightwear brands and coordinated team programs.',
    image: 'assets/products/rash-guard-products/home-category-white-rash-guard-v1.webp',
    alt: 'White custom short-sleeve TONTON Rash Guard on a model',
    categoryHref: '/customization/sublimated-rash-guards',
    builderProduct: 'Rash Guard',
  },
  {
    number: '02',
    title: 'Custom Training Shorts',
    description: 'Lightweight training shorts with custom colors, logos, waistband and construction options.',
    image: 'assets/products/grappling-shorts-products/home-training-shorts-model-v2.webp',
    alt: 'Athletic male model wearing olive green custom training shorts in a studio',
    categoryHref: '/customization/sublimated-training-shorts',
    builderProduct: 'Training Shorts',
  },
  {
    number: '03',
    title: 'Custom BJJ & MMA Shorts',
    description: 'Custom grappling and fight shorts with split, liner, waistband and artwork directions.',
    image: 'assets/products/grappling-shorts-products/high-split-2-in-1/high-split-grappling-shorts-main-v1.webp',
    alt: 'High-split two-in-one custom grappling shorts construction',
    categoryHref: '/customization/sublimated-bjj-mma-shorts',
    builderProduct: 'BJJ / MMA Shorts',
  },
] as const;

function getCategoryWhatsAppHref(entry: (typeof CUSTOMIZATION_ENTRIES)[number]) {
  const message = `Hello TONTON, I would like to request a quote for ${entry.title}. Please send me more information about customization, MOQ and sampling.`;
  return `https://wa.me/8617722438678?text=${encodeURIComponent(message)}`;
}

const FACTORY_IMAGES = [
  'assets/factory/factory-slider-01.jpg',
  'assets/factory/factory-slider-02.jpg',
  'assets/factory/factory-slider-03.jpg',
  'assets/factory/factory-slider-04.jpg',
  'assets/factory/factory-slider-05.jpg',
  'assets/factory/factory-slider-06.jpg',
  'assets/factory/factory-slider-07.jpg'
];

const PRODUCT_DETAIL_ENTRIES = [
  {
    id: 'blue-team-rash-guard',
    buyer: 'Academies, fightwear brands and coordinated team programs',
    specs: ['220gsm Ultra-Fine Lycra', '85% Polyester / 15% Spandex', 'Silicone Anti-Slip Hem'],
    customization: 'Full sublimation, colors, logos, sleeves, labels and hem details',
  },
  {
    id: 'samurai-graphic-rash-guard',
    buyer: 'Brands developing premium long-sleeve competition collections',
    specs: ['220gsm Ultra-Fine Lycra', 'Long-Sleeve Compression Fit', 'Opaque Four-Way Stretch'],
    customization: 'Full-body artwork, panel graphics, sleeve branding and neckline logos',
  },
  {
    id: 'custom-logo-shorts',
    buyer: 'Clubs and brands needing a clear entry-level competition short',
    specs: ['Elastic Waistband', 'Full-Color Sublimation', 'Custom Logo Placement'],
    customization: 'Colors, logos, waistband direction, labels and artwork layout',
  },
  {
    id: 'pro-mma-shorts-07',
    buyer: 'MMA gyms and fightwear brands developing lightweight combat and No-Gi training shorts',
    specs: ['88% Polyester / 12% Spandex', 'Adjustable Elastic Waist', 'Reinforced Split & Topstitched Hem'],
    customization: 'Sublimated camo, asymmetric graphics, colors, logos, waistband direction and private labels',
  },
  {
    id: 'high-split-grappling-shorts',
    buyer: 'Grappling and MMA brands requiring mobility and layered construction',
    specs: ['Quick-Dry Four-Way Stretch Shell', '250gsm Milk-Silk Liner', 'Anti-Slip Waistband'],
    customization: 'High-split shape, liner artwork, waistband, labels and team graphics',
  },
  {
    id: 'black-white-mma-kit',
    buyer: 'Teams ordering a coordinated rash guard and shorts program',
    specs: ['Matching Rash Guard + Shorts', 'Coordinated Sublimation Artwork', 'Team-Ready Set'],
    customization: 'Shared color system, logos, athlete names, labels and set packaging',
  },
] as const;

function getBuilderProductType(product: Product) {
  if (product.id === 'high-split-grappling-shorts') return 'High-Split Grappling Shorts';
  if (product.categoryId === 'sublimated-rash-guards') return 'Rash Guard';
  if (product.categoryId === 'sublimated-training-shorts') return 'Training Shorts';
  if (product.name.toLowerCase().includes('kit')) return 'Coordinated Team Kit';
  return 'BJJ / MMA Shorts';
}

function getProductBuilderHref(product: Product) {
  const params = new URLSearchParams({
    product: getBuilderProductType(product),
    reference: product.name,
    source: 'homepage-product',
  });
  return `/project-builder?${params.toString()}`;
}

function getProductWhatsAppHref(product: Product) {
  const message = `Hello TONTON, I would like to request a quote for ${product.name}. Please send me more information about customization, MOQ and sampling.`;
  return `https://wa.me/8617722438678?text=${encodeURIComponent(message)}`;
}

export default function HomePage() {
  const [currentBanner, setCurrentBanner] = useState(0);
  const banner = BANNERS[currentBanner];
  const [paused, setPaused] = useState(false);
  const [currentFactory, setCurrentFactory] = useState(0);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bannerTimer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % BANNERS.length);
    }, 6000);
    return () => clearInterval(bannerTimer);
  }, [paused, currentBanner]);

  const nextBanner = () => setCurrentBanner((prev) => (prev + 1) % BANNERS.length);
  const prevBanner = () => setCurrentBanner((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData({ '@context': 'https://schema.org', '@type': 'WebPage', url: SITE_URL + '/', name: 'Custom MMA & BJJ Fightwear Manufacturer', description: 'Custom MMA and BJJ fightwear manufacturer for brands, gyms and teams. Develop sublimated rash guards, grappling shorts and training shorts with TONTON OEM/ODM support.', about: { '@id': ORGANIZATION_ID } }) }} />
      {/* 1. HERO SECTION - Cinematic Full Width */}
      <section className={`hero hero--${banner.desktop.includes('light-desktop') ? 'light' : 'dark'} ${banner.kind || ''}`} aria-label="Custom fightwear and manufacturing">
        <div className="banner-slider" role="region" aria-roledescription="carousel" aria-label="TONTON custom fightwear" onFocusCapture={() => setPaused(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}>
          <div className="slides" aria-live="off">
            {BANNERS.map((banner, i) => (
              <div
                key={banner.desktop}
                className={`slide ${banner.kind || ''} ${i === currentBanner ? 'active' : ''}`}
                aria-hidden={i !== currentBanner}
              >
                {banner.kind === 'studio' ? <div className="tt-studio-grid">
                  <img src={resolveImage(banner.desktop)} alt={banner.alt} loading="lazy" />
                  <img src={resolveImage('assets/products/rash-guard-products/construction-details/stretch-fabric-seam.webp')} alt="Fabric stretch and seam detail" loading="lazy" />
                  <img src={resolveImage('assets/process/02-pattern-cutting.webp')} alt="Cutting printed sample panels" loading="lazy" />
                  <img src={resolveImage('assets/process/03-finished-garment-qc.webp')} alt="Inspecting finished garments" loading="lazy" />
                </div> : <img src={resolveImage(banner.desktop)} alt={banner.alt} loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : 'low'} />}
              </div>
            ))}
          </div>

          <div className="hero-copy">
            {BANNERS.filter(item => item.kind).map(item => (
              <div key={item.kind} className="tt-panel" aria-hidden={banner.kind !== item.kind}>
              <p className="hero-eyebrow">{item.eyebrow}</p>
              <h2>{item.title}</h2>
              <p className="hero-description">{item.description}</p>
              <div className="hero-actions"><a className="hero-cta-primary" href={item.link}>{item.action}</a>
                <a className="hero-cta-secondary" href="/project-builder?source=home-banner">REQUEST A QUOTE</a></div>
              </div>
            ))}
            <div className="tt-panel" aria-hidden={Boolean(banner.kind)}>
            <p className="hero-eyebrow">OEM / ODM FIGHTWEAR FACTORY</p>
            <h1 id="homepage-hero-title">CUSTOM MMA &amp; BJJ FIGHTWEAR MANUFACTURER</h1>
            <p className="hero-description">
              Custom sublimated rash guards, training shorts and BJJ/MMA shorts for brands, gyms and teams.
            </p>
            <ul className="hero-benefits" aria-label="Project benefits">
              <li>FROM 10 PCS ON SELECTED STYLES</li>
              <li>FREE DESIGN MOCKUP</li>
              <li>OEM / ODM SUPPORT</li>
            </ul>
            <div className="hero-actions">
              <a className="hero-cta-primary" href="/project-builder?source=homepage-pricing">GET CUSTOM PRICING</a>
              <a className="hero-cta-secondary" href="/factory">EXPLORE OUR FACTORY</a>
            </div></div>
          </div>

          <button className="slider-arrow prev" onClick={prevBanner} aria-label="Previous slide">
            <span aria-hidden="true">‹</span>
          </button>
          <button className="slider-arrow next" onClick={nextBanner} aria-label="Next slide">
            <span aria-hidden="true">›</span>
          </button>

          <div className="banner-dots" aria-label="Choose banner slide">
            {BANNERS.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === currentBanner ? 'active' : ''}`}
                onClick={() => setCurrentBanner(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === currentBanner ? 'true' : undefined}
              />
            ))}
          </div>
        </div>
      </section>

      <FactoryFigures />

      {/* 2. CUSTOMIZATION ENTRY CARDS */}
      <section className="custom-entry-section" aria-labelledby="custom-entry-title">
        <header className="custom-entry-heading">
          <div>
            <p>START WITH YOUR PRODUCT</p>
            <h2 id="custom-entry-title">Custom rash guards, grappling shorts and training shorts</h2>
          </div>
          <p>Compare sample designs, fabrics and construction. Send your logo and quantities for a private label quote. Outfitting a wrestling team? <a style={{textDecoration:'underline',fontWeight:700}} href="/sports/wrestling-singlets">Design custom wrestling singlets →</a></p>
        </header>

        <div className="custom-entry-grid">
          {CUSTOMIZATION_ENTRIES.map((entry) => (
            <article className="custom-entry-card" key={entry.title}>
              <a className="custom-entry-media" href={entry.categoryHref} aria-label={`Explore ${entry.title}`}>
                <img src={resolveImage(entry.image)} alt={entry.alt} loading="lazy" />
                <span aria-hidden="true">{entry.number}</span>
              </a>
              <div className="custom-entry-copy">
                <p>PRODUCT CATEGORY</p>
                <h3>{entry.title}</h3>
                <span>{entry.description}</span>
                <div className="custom-entry-actions">
                  <a
                    className="custom-entry-primary"
                    href={`/project-builder?product=${encodeURIComponent(entry.builderProduct)}&reference=${encodeURIComponent(entry.title)}&source=homepage-category`}
                  >
                    Build This Project
                  </a>
                  <div className="product-detail-quick-actions">
                    <a className="custom-entry-secondary" href={entry.categoryHref}>View Products <span aria-hidden="true">→</span></a>
                    <a
                      className="product-detail-whatsapp"
                      href={getCategoryWhatsAppHref(entry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Request a WhatsApp quote for ${entry.title}`}
                    >
                      <span aria-hidden="true">→</span> Quote on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. PROCUREMENT TRUST STRIP */}
      <Cooperation />
      <section className="procurement-trust-strip" aria-labelledby="procurement-trust-title">
        <header className="procurement-trust-heading">
          <p>BUYER CONFIDENCE</p>
          <h2 id="procurement-trust-title">Clear starting points before production.</h2>
          <span>Review the usual project baseline, then confirm the exact terms for your product brief.</span>
        </header>

        <div className="procurement-trust-grid">
          <article>
            <strong>10 PCS</strong>
            <h3>Low MOQ</h3>
            <p>Available for selected styles; the final size and color breakdown is confirmed with your brief.</p>
            <a href="/resources/custom-fightwear-sampling-moq">Read MOQ Guide <span aria-hidden="true">→</span></a>
          </article>
          <article>
            <strong>FREE</strong>
            <h3>Design Mockup</h3>
            <p>Review colors, logo placement and artwork direction before the sampling route is confirmed.</p>
            <a href="/service-support">View Service Process <span aria-hidden="true">→</span></a>
          </article>
          <article>
            <strong>3–7 DAYS</strong>
            <h3>Target Sample Lead Time</h3>
            <p>Target window after product details and usable artwork files have been confirmed.</p>
            <a href="/service-support">Plan a Sample <span aria-hidden="true">→</span></a>
          </article>
          <article>
            <strong>OEM / ODM</strong>
            <h3>Factory Support</h3>
            <p>Design, sampling, production and QC support for brands, gyms and team programs.</p>
            <a href="/factory">Explore Factory <span aria-hidden="true">→</span></a>
          </article>
        </div>
      </section>

      {/* 4. REAL PRODUCT DETAILS */}
      <section className="product-details-section" id="products" aria-labelledby="product-details-title">
        <header className="product-details-heading">
          <div>
            <p>REAL PRODUCT DETAILS</p>
            <h2 id="product-details-title">Compare a practical starting point for your project.</h2>
          </div>
          <p>Review product construction, buyer fit and customization scope before opening a product-specific brief.</p>
        </header>

        <div className="product-details-grid">
          {PRODUCT_DETAIL_ENTRIES.map((entry) => {
            const product = productsData.products.find((item) => item.id === entry.id);
            if (!product) return null;

            return (
              <article className="product-detail-card" key={entry.id}>
                <a className={`product-detail-media${product.id === 'black-white-mma-kit' ? ' product-detail-media-clean-kit' : ''}`} href={`/products/${product.id}`} aria-label={`View ${product.name} details`}>
                  <img src={resolveImage(product.image)} alt={product.name} loading="lazy" />
                </a>
                <div className="product-detail-copy">
                  <p className="product-detail-audience">{entry.buyer}</p>
                  <h3>{product.name}</h3>
                  <dl className="product-detail-baseline">
                    <div><dt>MOQ</dt><dd>From 10 pcs*</dd></div>
                    <div><dt>Target Sample</dt><dd>3–7 days*</dd></div>
                  </dl>
                  <ul aria-label={`${product.name} specifications`}>
                    {entry.specs.map((spec) => <li key={spec}>{spec}</li>)}
                  </ul>
                  <div className="product-detail-customization">
                    <span>Customization</span>
                    <p>{entry.customization}</p>
                  </div>
                  <div className="product-detail-actions">
                    <a className="product-detail-primary" href={getProductBuilderHref(product)}>Get Pricing for This Product</a>
                    <div className="product-detail-quick-actions">
                      <a className="product-detail-secondary" href={`/products/${product.id}`}>View Details <span aria-hidden="true">→</span></a>
                      <a
                        className="product-detail-whatsapp"
                        href={getProductWhatsAppHref(product)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Request a WhatsApp quote for ${product.name}`}
                      >
                        <span aria-hidden="true">→</span> Quote on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p style={{marginTop:24}}><a className="product-detail-secondary" href="/products">View All Products →</a></p>
        <p className="product-details-note">*MOQ and target sampling windows apply to selected styles and begin after product details and usable artwork are confirmed.</p>
      </section>

      {/* 5. OEM / ODM PROCESS */}
      <section className="oem-process-section" id="custom-process" aria-labelledby="oem-process-title">
        <header className="oem-process-heading">
          <div>
            <p>CUSTOM OEM / ODM PROCESS</p>
            <h2 id="oem-process-title">From project brief to bulk production.</h2>
          </div>
          <p>Use our <a style={{textDecoration: "underline"}} href="/blog">fightwear buying guides</a> to <a style={{textDecoration: "underline"}} href="/blog/custom-fightwear-manufacturer-quote-comparison">compare supplier quotes</a> and check your sample before bulk production.</p>
        </header>

        <div className="oem-process-list">
          <article className="oem-process-step">
            <div className="oem-process-media">
              <figure className="oem-process-media-main"><img src={resolveImage('assets/process/01-project-brief-design.webp')} alt="TONTON designers preparing custom sportswear artwork on computers" loading="lazy" /></figure>
              <figure className="oem-process-media-side"><img src={resolveImage('assets/process/01-requirements-confirmation.webp')} alt="TONTON team reviewing artwork and project requirements" loading="lazy" /></figure>
            </div>
            <div className="oem-process-copy">
              <span className="oem-process-number">01</span>
              <p className="oem-process-kicker">START YOUR PROJECT</p>
              <h3>Send Your Project Brief</h3>
              <p className="oem-process-lead">Final artwork is not required to start. Share the direction you have, and our team will organize the next questions around your product.</p>
              <div className="oem-process-details">
                <div><strong>Helpful to share</strong><ul><li>Product type and estimated quantity</li><li>Logo or reference images</li><li>Target colors and required timing</li></ul></div>
                <div><strong>We review</strong><ul><li>Product fit and customization route</li><li>Missing specifications or artwork</li><li>Practical next step for the brief</li></ul></div>
              </div>
              <a className="oem-process-link" href="/project-builder?source=homepage-process-step-1">Start Your Project Brief <span aria-hidden="true">→</span></a>
            </div>
          </article>

          <article className="oem-process-step">
            <div className="oem-process-media">
              <figure className="oem-process-media-main"><img src={resolveImage('assets/process/02-sublimation-printing.webp')} alt="TONTON sublimation printing equipment producing custom sportswear panels" loading="lazy" /></figure>
              <figure className="oem-process-media-side"><img src={resolveImage('assets/process/02-pattern-cutting.webp')} alt="TONTON worker cutting printed garment panels for a custom sample" loading="lazy" /></figure>
            </div>
            <div className="oem-process-copy">
              <span className="oem-process-number">02</span>
              <p className="oem-process-kicker">ALIGN THE SPECIFICATION</p>
              <h3>Confirm Design, Specifications &amp; Quote</h3>
              <p className="oem-process-lead">Before sampling, we align the product construction, fabric direction, artwork placement and commercial terms for the selected style.</p>
              <div className="oem-process-details">
                <div><strong>We confirm</strong><ul><li>Logo, colors and artwork layout</li><li>Fabric and construction direction</li><li>MOQ and sample route</li></ul></div>
                <div><strong>You receive</strong><ul><li>Mockup or design direction</li><li>Product-specific recommendation</li><li>Project quotation for review</li></ul></div>
              </div>
            </div>
          </article>

          <article className="oem-process-step">
            <div className="oem-process-media">
              <figure className="oem-process-media-main"><img src={resolveImage('assets/process/03-finished-garment-qc.webp')} alt="TONTON quality control staff checking finished custom garments" loading="lazy" /></figure>
              <figure className="oem-process-media-side"><img src={resolveImage('assets/process/03-stitching-size-inspection.webp')} alt="Close inspection of stitching and garment construction at TONTON" loading="lazy" /></figure>
            </div>
            <div className="oem-process-copy">
              <span className="oem-process-number">03</span>
              <p className="oem-process-kicker">CHECK BEFORE BULK</p>
              <h3>Review &amp; Approve the Sample</h3>
              <p className="oem-process-lead">The target sampling window is 3–7 days after product details and usable artwork are confirmed. Exact timing depends on the selected construction.</p>
              <div className="oem-process-details">
                <div><strong>Review points</strong><ul><li>Fit, sizing and construction</li><li>Colors, logos and print placement</li><li>Labels, waistband and detail options</li></ul></div>
                <div><strong>Approval</strong><ul><li>Record requested revisions</li><li>Confirm the approved specification</li><li>Authorize bulk-production planning</li></ul></div>
              </div>
            </div>
          </article>

          <article className="oem-process-step">
            <div className="oem-process-media">
              <figure className="oem-process-media-main"><img src={resolveImage('assets/process/04-smart-hanging-line.webp')} alt="TONTON smart hanging production line for custom sportswear manufacturing" loading="lazy" /></figure>
              <figure className="oem-process-media-side"><img src={resolveImage('assets/process/04-folding-packing.webp')} alt="TONTON staff folding and packing completed custom sportswear orders" loading="lazy" /></figure>
            </div>
            <div className="oem-process-copy">
              <span className="oem-process-number">04</span>
              <p className="oem-process-kicker">MAKE, CHECK &amp; SHIP</p>
              <h3>Bulk Production, QC &amp; Shipping</h3>
              <p className="oem-process-lead">Bulk production follows the approved sample and confirmed schedule, with inspection and shipping coordination based on the final order requirements.</p>
              <div className="oem-process-details">
                <div><strong>Production control</strong><ul><li>Fabric, printing and construction checks</li><li>Size, stitching and detail inspection</li><li>Packaging against confirmed requirements</li></ul></div>
                <div><strong>Order handover</strong><ul><li>Progress updates through the agreed channel</li><li>Final QC before packing</li><li>Shipping method confirmed by destination</li></ul></div>
              </div>
            </div>
          </article>
        </div>

        <div className="oem-process-cta">
          <div><p>READY TO DEFINE YOUR PRODUCT?</p><h3>Start with a clear brief. We will help organize the production details.</h3></div>
          <a href="/project-builder?source=homepage-process-cta">Build Your Project Brief <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section id="factory-film" aria-labelledby="factory-film-title" style={{ background: '#080e19', color: '#fff', padding: 'clamp(28px, 5vw, 72px) 5%' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto' }}>
          <h2 id="factory-film-title" style={{ color: '#fff', fontSize: 'clamp(26px, 4vw, 46px)', lineHeight: 1.1, margin: '0 0 12px' }}>Inside the TONTON factory</h2>
          <p style={{ color: '#d2d7df', fontSize: 16, lineHeight: 1.5, margin: '0 0 24px' }}>Follow our team from printing and stitching to final inspection in 20 seconds.</p>
          <video controls playsInline preload="none" width="1920" height="1080"
            aria-label="Inside the TONTON factory: printing, sewing and final inspection"
            poster={resolveImage('assets/home/tonton-arc.mp4/tonton-arc.webp')}
            style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '16 / 9', background: '#000' }}>
            <source src={resolveImage('assets/home/tonton-arc.mp4/tonton-arc.mp4')} type="video/mp4" />
            <a href={resolveImage('assets/home/tonton-arc.mp4/tonton-arc.mp4')}>Watch the factory film</a>
          </video>
        </div>
      </section>

      {/* 3. FACTORY DUAL-COLUMN SECTION (IMAGE 3 STYLE) - v1.0.2 */}
      <section className="factory-container" id="factory">
        {/* Left Column: Slider */}
        <div className="factory-slider">
          <div className="factory-slides" style={{ pointerEvents: 'none' }}>
            {FACTORY_IMAGES.map((src, i) => (
              <img
                key={i}
                src={resolveImage(src)} loading="lazy"
                className={i === currentFactory ? 'active' : ''}
                alt={`TONTON garment manufacturing facility — supplied workshop photograph ${i + 1}`}
              />
            ))}
          </div>
          <div className="factory-overlay">
            <p>SMART FACTORY</p>
            <h2>Manufacturing Partner</h2>
          </div>
          <div className="slider-controls" style={{ position: 'absolute', top: '50%', left: 0, right: 0, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'space-between', padding: '0 15px', zIndex: 3, pointerEvents: 'none' }}>
            <button
              onClick={() => setCurrentFactory((prev) => (prev - 1 + FACTORY_IMAGES.length) % FACTORY_IMAGES.length)}
              style={{ width: '45px', height: '45px', borderRadius: '50%', background: 'rgba(0,0,0,0.6)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', cursor: 'pointer', pointerEvents: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >{'<'}</button>
            <button
              onClick={() => setCurrentFactory((prev) => (prev + 1) % FACTORY_IMAGES.length)}
              style={{ width: '45px', height: '45px', borderRadius: '50%', background: 'rgba(0,0,0,0.6)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', cursor: 'pointer', pointerEvents: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >{'>'}</button>
          </div>
        </div>

        {/* Right Column: Company Introduction */}
        <div className="factory-features">
          <p className="eyebrow">About TONTON</p>
          <h2>Tontonsports (Shenzhen) Co., Ltd.</h2>
          <div className="factory-intro">
            <p>
              With more than 20 years of experience in fight wear and professional sportswear, TONTON brings together a strong design and production team for custom apparel projects.
            </p>
            <p>
              We support custom sportswear companies, brand buyers, start-up retailers, sports clubs, and teams with fight, team, active, gym, and custom apparel concepts.
            </p>
          </div>
          <div className="factory-contact">
            <a
              className="factory-whatsapp-cta"
              href="https://wa.me/8617722438678?text=Hello%20TONTON%2C%20I%20would%20like%20to%20discuss%20a%20custom%20sportswear%20project."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Send a custom sportswear inquiry on WhatsApp"
            >
              WhatsApp Inquiry
            </a>
            <p className="factory-email">
              Email: <a href="mailto:gary@tontonsportswear.com">gary@tontonsportswear.com</a>
            </p>
          </div>
        </div>
      </section>

      {/* WHY BRANDS CHOOSE TONTON */}
      <section className="tt-capabilities" aria-labelledby="why-brands-title">
        <div className="tt-capabilities-intro">
          <p className="eyebrow">Why Brands Choose TONTON</p>
          <h2 id="why-brands-title">Your custom sportswear manufacturing partner</h2>
          <p>From product development and artwork to in-house production and quality control, TONTON supports sportswear brands, clubs and wholesale buyers with OEM and ODM manufacturing.</p>
          <a className="tt-capabilities-cta" href="/project-builder?source=homepage-capabilities">Discuss your project <span aria-hidden="true">→</span></a>
        </div>
        <div className="tt-capabilities-grid">
          {[
            {
              title: 'Product Development',
              image: '/assets/factory/fabric-cutting/laser-cutting-head.webp',
              alt: 'Precision cutting equipment processing custom sportswear fabric at the TONTON factory',
              description: 'Develop styles, fit and fabric specifications around your target sport, size requirements and sample brief.',
              href: '/products',
              link: 'Explore product collections',
            },
            {
              title: 'Custom Design & Sublimation',
              image: '/assets/factory/sublimation-printing/printed-pattern-panels.webp',
              alt: 'Custom sportswear graphics and garment panels prepared for sublimation printing at TONTON',
              description: 'Coordinate artwork, team colors, logos and full-coverage sublimated graphics before bulk production.',
              href: '/resources/prepare-artwork-for-sublimation',
              link: 'Explore artwork preparation',
            },
            {
              title: 'Manufacturing & Quality Control',
              image: '/assets/factory/intelligent-sewing/sewing-line-aisle.webp',
              alt: 'Intelligent hanging sewing production line inside TONTON’s Xiantao manufacturing facility',
              description: 'In-house cutting, printing, sewing and garment inspection support consistent execution across production orders.',
              href: '/factory',
              link: 'Explore our factory',
            },
            {
              title: 'OEM, ODM & Private Label Service',
              image: '/assets/factory/packaging/garment-folding.webp',
              alt: 'TONTON factory team folding finished custom sportswear for order preparation',
              description: 'From sampling and order confirmation to private-label production, packaging and delivery coordination.',
              href: '/service-support',
              link: 'View manufacturing services',
            },
          ].map((capability) => (
            <article className="tt-capabilities-card" key={capability.title}>
              <div className="tt-capabilities-image">
                <img
                  src={resolveImage(capability.image)}
                  alt={capability.alt}
                  width={2048}
                  height={1365}
                  loading="lazy"
                  decoding="async"
                  onError={(event) => { event.currentTarget.hidden = true; }}
                />
              </div>
              <div className="tt-capabilities-card-body">
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                <a href={capability.href}>{capability.link} <span aria-hidden="true">→</span></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <BuyerFacts />
      <BuyerSolutionsLinks />
      <CustomerCaseTeaser />
      <BuyerLearningPath />
      <RelatedResources />

      {/* 4. Discuss your production requirements */}
      <section className="mill-brief" id="inquiry" aria-labelledby="send-inquiry-title">
        <div><p className="mill-label">Work with our factory</p>
          <h2 id="send-inquiry-title">Get a quote for your production run</h2>
          <p>Start with the garment, estimated quantities by size and destination. A sketch or logo is enough to discuss sampling. We’ll review the fabric, branding, minimums and timing with you.</p>
        </div>
        <div className="mill-links">
          <a href="/project-builder?source=homepage-inquiry">Start a quote request →</a>
          <a href="https://wa.me/8617722438678">WhatsApp</a>
          <a href="mailto:gary@tontonsportswear.com">Email our team</a>
        </div>
      </section>
      <div className="top-picks-inquiry">
        <section className="top-picks-faq" aria-labelledby="faq-title">
          <div className="top-picks-faq-heading">
            <p className="eyebrow">Helpful Answers</p>
            <h2 id="faq-title">Frequently Asked Questions</h2>
          </div>
          <div className="top-picks-faq-grid">
            {FAQ_ITEMS.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: FAQ_ITEMS.map((item) => ({
              '@type': 'Question',
              name: item.question,
              acceptedAnswer: { '@type': 'Answer', text: item.answer },
            })),
          }) }} />
        </section>
      </div>

    </div>
  );
}
