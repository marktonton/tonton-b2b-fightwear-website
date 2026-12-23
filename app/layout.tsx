import QuoteLink from '../components/QuoteLink';
import ContactIcon from '../components/ContactIcon';
import './footer-contact.css';
import HeaderContact from '../components/HeaderContact';
import FloatingContact from '../components/FloatingContact';
import { serializeStructuredData } from '../lib/structured-data';
import React from 'react';
import type { Metadata } from 'next';
import './globals.css';
import '../components/product-gallery-layout.css';
import '../components/product-nav.css';
import '../components/contact-access.css';
import '../components/buyer-fit.css';
import './site-map/site-map.css';
import './manufacturing.css';
import './buyer-tools.css';
import Wordmark from '../components/Wordmark';
import { sports } from '../lib/sports';
import { resolveImage } from '../lib/image-resolver';
import SearchMeasurement from '../components/SearchMeasurement';
import { BRAND_NAME, COMPANY_NAME, ORGANIZATION_SCHEMA, SITE_URL, WEBSITE_SCHEMA } from '../lib/site-entity';

const SITE_DESCRIPTION = 'TONTON makes custom MMA and BJJ rash guards, grappling shorts and training shorts for brands and gyms. Request a private label sample or quote.';
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || 'D92B86221444C90139E4EF3FA861A265';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Custom MMA & BJJ Fightwear Manufacturer | TONTON OEM',
    template: '%s | TONTON Sportswear',
  },
  description: SITE_DESCRIPTION,
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: ['/icon.svg'],
  },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: BRAND_NAME,
    title: 'Custom MMA & BJJ Fightwear Manufacturer | TONTON OEM',
    description: SITE_DESCRIPTION,
    images: [{ url: resolveImage('/assets/logo.png'), alt: 'TONTON Sportswear' }],
  },
  twitter: {
    card: 'summary',
    title: 'Custom MMA & BJJ Fightwear Manufacturer | TONTON OEM',
    description: SITE_DESCRIPTION,
    images: [resolveImage('/assets/logo.png')],
  },
  verification: {
    ...(googleVerification ? { google: googleVerification } : {}),
    ...(bingVerification ? { other: { 'msvalidate.01': bingVerification } } : {}),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head><link rel="preconnect" href="https://assets.tontongear.com" /><link rel="dns-prefetch" href="https://assets.tontongear.com" /><link rel="alternate" type="text/plain" href="/llms-full.txt" title="TONTON public website text" /></head>
      <body>
        <a className="skip-content" href="#main-content">Skip to page content</a>
        <SearchMeasurement />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData([ORGANIZATION_SCHEMA, { ...WEBSITE_SCHEMA, description: SITE_DESCRIPTION }]) }} />
        <div className="factory-utility">
          <span>Shenzhen office &nbsp; / &nbsp; Xiantao factory &nbsp; · &nbsp; Since 2004</span>
          <HeaderContact />
        </div>

        <header className="header maker-header">
          <a className="brand" href="/">
            <Wordmark />
          </a>
          <nav aria-label="Main navigation">
            <a href="/">Home</a>
            <div className="nav-dropdown products-nav">
              <a href="/products" className="nav-link">Products ▼</a>
              <div className="dropdown-content tt-products"><div>
                <a href="/products">All Products</a>
                <a href="/products/category/wrestling-singlets">Wrestling Singlets</a>
                <a href="/products/category/rash-guards">Rash Guards</a>
                <a href="/products/category/mma-grappling-shorts">MMA &amp; Grappling Shorts</a>
                <a href="/products/category/training-shorts">Training Shorts</a>
                <a href="/products/category/teamwear-sets">Teamwear Sets</a>
                <a href="/size-guide">Size Guide Center</a></div>
                <div><a href="/sports">Browse by Sport →</a>
                {sports.filter(item=>item.slug!=="wrestling-singlets").map(item => <a key={item.slug} href={'/sports/' + item.slug}>{item.name}</a>)}</div>
              </div>
            </div>
            <div className="nav-dropdown">
              <a href="/collections" className="nav-link">Customization ▼</a>
              <div className="dropdown-content">
                <a href="/#cooperation">Compare cooperation models</a>
                <a href="/sports/wrestling-singlets">Custom Wrestling Singlets</a>
                <a href="/sports/compression-shirts">Custom Compression Shirts</a>
                <a href="/sports/muay-thai-shorts">Custom Muay Thai Shorts</a>
                <a href="/solutions/private-label-fightwear">Private Label Fightwear</a>
                <a href="/customization/sublimated-rash-guards">Sublimated Rash Guards</a>
                <a href="/customization/sublimated-training-shorts">Sublimated Training Shorts</a>
                <a href="/customization/sublimated-bjj-mma-shorts">Sublimated BJJ MMA Shorts</a>
              </div>
            </div>
            <a href="/factory">Factory</a>
            <div className="nav-dropdown">
              <a href="/about" className="nav-link">Company ▼</a>
              <div className="dropdown-content">
                <a href="/about">Company Profile</a>
                <a href="/factory#credentials">Factory Documents</a>
                <a href="/factory">Factory &amp; Capabilities</a>
                <a href="/cases">Customer Cases</a>
                <a href="/service-support">Service &amp; Support</a>
              </div>
            </div>
            <div className="nav-dropdown">
              <a href="/blog" className="nav-link">Resources ▼</a>
              <div className="dropdown-content">
                <a href="/solutions/private-label-fightwear">Private Label Programs</a>
                <a href="/solutions/bjj-academy-uniforms">Academy Team Orders</a>
                <a href="/size-guide">Size Guide Center</a>
                <a href="/blog">All Articles</a>
                <a href="/resources">Technical Buyer Resources</a>
                <a href="/resources#downloads">Free Downloads</a>
                <a href="/resources/custom-fightwear-sampling-moq">Sampling &amp; MOQ</a>
              </div>
            </div>
            <QuoteLink className="nav-cta" source="global-navigation">Request a Quote</QuoteLink>
          </nav>
          <div className="maker-mobile">
            <QuoteLink source="global-navigation">Request a Quote</QuoteLink>
            <details>
              <summary>Menu</summary>
              <nav aria-label="Mobile navigation">
                <a href="/">Home</a><a href="/factory">Factory &amp; equipment</a>
                <a href="/products">All Products</a><a href="/products/category/wrestling-singlets">Wrestling Singlets</a><a href="/sports">Browse by sport</a><a href="/size-guide">Size Guide Center</a><a href="/collections">Customization</a><a href="/sports/wrestling-singlets">Custom Wrestling Singlets</a>
                <a href="/cases">Customer cases</a><a href="/about">About TONTON</a>
                <a href="/blog">Blog</a><a href="/resources">Buyer resources</a>
                <a href="/service-support">Service &amp; support</a>
              </nav>
            </details>
          </div>
          <FloatingContact />
        </header>

        <main id="main-content">{children}</main>

        <footer className="footer">
          <div className="footer-main" data-footer-layout="four-column">
            <div className="footer-column footer-brand">
              <Wordmark />
              <p><strong>{COMPANY_NAME}</strong></p>
              <p>Custom sportswear since 2004. Our Shenzhen team coordinates your brief with our production base in Xiantao, Hubei.</p>
            </div>
            <div className="footer-column">
              <h2>Custom Manufacturing</h2>
              <a href="/products">All Products</a>
              <a href="/collections">Product Collections</a>
              <a href="/customization/sublimated-rash-guards">Custom Rash Guards</a>
              <a href="/customization/sublimated-training-shorts">Custom Training Shorts</a>
              <a href="/customization/sublimated-bjj-mma-shorts">Custom BJJ & MMA Shorts</a>
            </div>
            <div className="footer-column">
              <h2>Buyer Resources</h2>
              <a href="/size-guide">Size Guide Center</a><a href="/sports">Browse by Sport</a>
              <a href="/service-support">Service &amp; Support</a>
              <a href="/about">About TONTON</a>
              <a href="/cases">Customer Cases</a>
              <a href="/blog">Fightwear Blog</a>
              <a href="/resources">Technical Guides</a>
              <a href="/project-builder?source=footer">Project Builder</a>
              <a href="/#products">Sample Specifications</a>
              <a href="/project-builder?source=footer-inquiry">Send Your Inquiry</a>
              <a href="/site-map">All Products &amp; Guides</a>
            </div>
            <div className="footer-column footer-contact">
              <h2>Contact Us</h2>
              <a href="mailto:gary@tontonsportswear.com"><ContactIcon kind="email" />gary@tontonsportswear.com</a>
              <a href="tel:+8617722438678"><ContactIcon kind="phone" />+86 17722438678</a>
              <a href="https://wa.me/8617722438678"><ContactIcon kind="whatsapp" />WhatsApp: +86 17722438678</a>
              <a href="/factory#locations"><ContactIcon kind="location" /><span>Xiantao factory &amp; locations →</span></a>
              <address><ContactIcon kind="location" />Shenzhen office: Jiewei, Shangmugu Community, Pinghu Street, Longgang District, Shenzhen 207, Building A, Industrial City Phase III</address>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 {BRAND_NAME}. All rights reserved.</p>
            <p><a href="/service-support">Order support</a></p>
          </div>
        </footer>
      </body>
    </html>
  );
}
