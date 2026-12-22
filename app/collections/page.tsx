import { withPageSocialMetadata } from '../../lib/page-metadata';
import { serializeStructuredData } from '../../lib/structured-data';
import React from 'react';
import BuyerFacts from '../../components/BuyerFacts';
import './collections.css';
import Link from 'next/link';
import { resolveImage } from '../../lib/image-resolver';
import { CUSTOMIZATION_ENTRIES as categories } from '../../lib/manufacturing-services';
import type { Metadata } from 'next';

const SITE_URL = 'https://www.tontongear.com';

export const metadata: Metadata = withPageSocialMetadata({
  title: { absolute: 'Custom Fightwear Collections | Rash Guards & MMA Shorts' },
  description: 'Explore TONTON custom sublimated rash guards, training shorts, and BJJ/MMA shorts for brands, teams, clubs, and retailers.',
  alternates: { canonical: `${SITE_URL}/collections` },
  openGraph: {
    title: 'Customization Collections | TONTON Sportswear',
    description: 'Explore TONTON custom sublimated fightwear categories for brands, teams, clubs, and retailers.',
    url: `${SITE_URL}/collections`,
    type: 'website',
  },
});

export default function CollectionsPage() {
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'TONTON Custom Fightwear Collections',
    url: `${SITE_URL}/collections`,
    description: 'Custom sublimated rash guards, training shorts, and BJJ/MMA shorts for brands, gyms, clubs, and teams.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: categories.map((category, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: category.title,
        url: `${SITE_URL}${category.categoryHref}`,
      })),
    },
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Customization Collections', item: `${SITE_URL}/collections` },
    ],
  };

  return (
    <div className="section collections-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData([collectionSchema, breadcrumbSchema]) }} />
      <div className="section-head">
        <h1>Custom fightwear manufacturing</h1>
        <p>Select a garment to compare fabrics, construction and private label options. Bring your own pattern or start with a TONTON sample.</p>
      </div>
      
      <div className="product-grid collections-grid">
        {categories.map((category) => (
          <article className="product-card" key={category.categoryHref}>
            <Link href={category.categoryHref}>
              <img src={resolveImage(category.image)} alt={category.alt} />
              <h2>{category.title} →</h2>
            </Link>
            <p>{category.description}</p>
            <Link href={category.categoryHref + '#factory-review'}>Workshop and sample checks →</Link>
          </article>
        ))}
      </div>
      <div className="mill-brief">
        <div><p className="mill-label">Wrestling / Team orders</p><h2>Custom wrestling singlets</h2><p>Explore front and back views, choose binding and branding, and separate youth and adult quantities.</p></div>
        <div className="mill-links"><a href="/sports/wrestling-singlets">Customize your singlet →</a></div>
      </div>
      <div className="mill-brief">
        <div><p className="mill-label">Sampling &amp; production</p><h2>Already have a tech pack?</h2><p>Share your drawings, size breakdown and target quantities. We’ll review the construction and identify what needs a physical sample.</p></div>
        <div className="mill-links"><a href="/project-builder?source=collections">Discuss production →</a><a href="/factory">Visit the factory online →</a></div>
      </div>
      <BuyerFacts />
    </div>
  );
}
