'use client';
import { serializeStructuredData } from '../lib/structured-data';

import { CUSTOMIZATION_ENTRIES } from '../lib/manufacturing-services';

import { ORGANIZATION_ID, SITE_URL } from '../lib/site-entity';
import CustomerCaseTeaser from '../components/CustomerCaseTeaser';
import BuyerSolutionsLinks from '../components/BuyerSolutionsLinks';

import React, { useState } from 'react';
import { resolveImage } from '../lib/image-resolver';
import productsDataRaw from '../data/products.json';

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
    answer: 'Attach a logo or design reference to your quote request. We can review a PNG, JPG, WEBP, PDF or AI file up to 4 MB.',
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

const workshopViews = [
  'Sewing floor and overhead garment carriers',
  'Sewing operator with panels on the hanging line',
  'Garment carriers between workstations',
  'Production team assembling printed sportswear',
  'Panel handling at a sewing station',
  'Numbered workstations on the hanging line',
  'Close-up of a sewing operator at work',
];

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
    specs: ['220gsm Ultra-Fine Lycra', '85% Polyester / 15% Spandex', 'Silicone Anti-Slip Hem'],
    customization: 'Full sublimation, colors, logos, sleeves, labels and hem details',
  },
  {
    id: 'samurai-graphic-rash-guard',
    specs: ['220gsm Ultra-Fine Lycra', 'Long-Sleeve Compression Fit', 'Opaque Four-Way Stretch'],
    customization: 'Full-body artwork, panel graphics, sleeve branding and neckline logos',
  },
  {
    id: 'custom-logo-shorts',
    specs: ['Elastic Waistband', 'Full-Color Sublimation', 'Custom Logo Placement'],
    customization: 'Colors, logos, waistband direction, labels and artwork layout',
  },
  {
    id: 'pro-mma-shorts-07',
    specs: ['88% Polyester / 12% Spandex', 'Adjustable Elastic Waist', 'Reinforced Split & Topstitched Hem'],
    customization: 'Sublimated camo, asymmetric graphics, colors, logos, waistband direction and private labels',
  },
  {
    id: 'high-split-grappling-shorts',
    specs: ['Quick-Dry Four-Way Stretch Shell', '250gsm Milk-Silk Liner', 'Anti-Slip Waistband'],
    customization: 'High-split shape, liner artwork, waistband, labels and team graphics',
  },
  {
    id: 'black-white-mma-kit',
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

export default function HomePage() {
  const [currentFactory, setCurrentFactory] = useState(0);

  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData({ '@context': 'https://schema.org', '@type': 'WebPage', url: SITE_URL + '/', name: 'Custom MMA & BJJ Fightwear Manufacturer', description: 'Custom MMA and BJJ fightwear manufacturer for brands, gyms and teams. Develop sublimated rash guards, grappling shorts and training shorts with TONTON OEM/ODM support.', about: { '@id': ORGANIZATION_ID } }) }} />
      <section className="mill-intro" aria-labelledby="homepage-hero-title">
        <div className="mill-grid">
          <div className="mill-copy">
            <p className="mill-label">OEM / ODM · Private label</p>
            <h1 id="homepage-hero-title">Custom MMA &amp; BJJ fightwear manufacturer</h1>
            <p>Send a sketch, sample or tech pack. Our Shenzhen team develops the fit and artwork with you. Our Xiantao factory prints, cuts and sews your order after sample approval.</p>
            <div className="mill-links">
              <a href="/project-builder?source=homepage-hero">Request a quote →</a>
              <a href="#factory-film">Watch factory film</a>
            </div>
          </div>
          <figure className="mill-photo">
            <img width="1500" height="1000" fetchPriority="high" src={resolveImage(FACTORY_IMAGES[currentFactory])} alt={workshopViews[currentFactory] + ' at TONTON in Xiantao, China'} />
            <figcaption>
              <div aria-live="polite"><b>0{currentFactory + 1} / 07 &nbsp; Xiantao, China</b><span>{workshopViews[currentFactory]}</span></div>
              <button type="button" aria-label="Previous workshop photo" onClick={() => setCurrentFactory(n => (n + FACTORY_IMAGES.length - 1) % FACTORY_IMAGES.length)}>←</button>
              <button type="button" aria-label="Next workshop photo" onClick={() => setCurrentFactory(n => (n + 1) % FACTORY_IMAGES.length)}>→</button>
            </figcaption>
          </figure>
        </div>
      </section>
      <nav className="mill-route" aria-label="Manufacturing services">
        <a href="/collections"><small>01 / Development</small>Fabric, fit &amp; branding →</a>
        <a href="/resources/custom-fightwear-sampling-moq"><small>02 / Sampling</small>MOQ &amp; sample approval →</a>
        <a href="/factory#equipment"><small>03 / Manufacturing</small>Machinery &amp; workshops →</a>
        <a href="/factory#quality"><small>04 / Inspection</small>Quality control →</a>
      </nav>

      <section className="sourcing-block" aria-labelledby="custom-entry-title">
        <p className="mill-label">Custom manufacturing services</p>
        <h2 id="custom-entry-title">What would you like to make?</h2>
        <div className="sourcing-families">
          {CUSTOMIZATION_ENTRIES.map(entry => (
            <article key={entry.title}>
              <a href={entry.categoryHref}>
                <img src={resolveImage(entry.image)} alt={entry.alt} loading="lazy" />
                <h3>{entry.title} →</h3>
              </a>
              <p>{entry.description}</p>
              <a href={entry.categoryHref + '#factory-review'}>See sample checks →</a>
            </article>
          ))}
        </div>
      </section>

      <section id="factory-film" className="production-film" aria-labelledby="factory-film-title">
        <div>
          <p className="mill-label">Xiantao production base · Hubei, China</p>
          <h2 id="factory-film-title">Inside the TONTON factory</h2>
          <p>Follow printed panels through sewing and inspection. See how the team handles your design from the first sample to a repeat order.</p>
          <dl>
            <div><dt>Employees</dt><dd>200+</dd></div>
            <div><dt>Designers</dt><dd>30+</dd></div>
            <div><dt>Monthly capacity</dt><dd>100,000 pcs</dd></div>
          </dl>
          <a href="/factory#capacity">Review capacity and workshop videos →</a>
        </div>
        <video controls playsInline preload="none" width="1920" height="1080"
          aria-label="Inside the TONTON factory, from printing to inspection"
          poster={resolveImage('assets/home/tonton-arc.mp4/tonton-arc.webp')}
          src={resolveImage('assets/home/tonton-arc.mp4/tonton-arc.mp4')} />
      </section>

      <section className="sourcing-block" id="products" aria-labelledby="product-details-title">
        <p className="mill-label">Sample specifications</p>
        <h2 id="product-details-title">Compare fabrics, cuts and branding</h2>
        <p className="sourcing-note">Selected styles start at 10 pieces. We aim to make your sample in 3–7 days after confirming the details and artwork. We’ll confirm the minimum per color and the production schedule with your quote.</p>
        <div className="spec-row spec-head" aria-hidden="true"><span>Sample</span><span>Construction</span><span>Custom options</span><span>Quotation</span></div>
        {PRODUCT_DETAIL_ENTRIES.map(entry => {
          const product = productsData.products.find(item => item.id === entry.id);
          if (!product) return null;
          return <article key={entry.id} className="spec-row">
            <h3><a href={'/products/' + product.id}>{product.name} →</a></h3>
            <p><b>Construction</b>{entry.specs.join(' · ')}</p>
            <p><b>Custom options</b>{entry.customization}</p>
            <a href={getProductBuilderHref(product)} aria-label={'Request a quote for ' + product.name}>Get a quote →</a>
          </article>;
        })}
        <a className="all-styles" href="/products">View the full sample catalog →</a>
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

      <section id="factory" className="mill-evidence">
        <div>
          <p className="mill-label">Tontonsports (Shenzhen) Co., Ltd.</p>
          <h2>What stays on file for a repeat order?</h2>
          <p>Agree on the fabric, size chart and artwork version when you sign off the sample. For the next run, identify any changes in quantity, sizing or labels so our team can review them against that reference.</p>
          <a href="/factory#orders">See how we coordinate reorders →</a>
        </div>
        <figure><img src={resolveImage('/assets/factory/quality-control/quality-check-01.JPG')} width="2400" height="1600" loading="lazy" alt="TONTON inspector examining garments at a quality control table" /><figcaption>Garment inspection · Xiantao production base</figcaption></figure>
      </section>
      <BuyerSolutionsLinks />
      <CustomerCaseTeaser />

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
