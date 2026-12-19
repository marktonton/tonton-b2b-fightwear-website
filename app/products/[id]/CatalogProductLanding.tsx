import ProductWorkshop from './ProductWorkshop';
import BuyerFitSpecification from '../../../components/BuyerFitSpecification';
import { procurementFamilyForProduct } from '../../../lib/product-procurement';
import Link from 'next/link';
import AnswerEvidencePanel from '../../../components/AnswerEvidencePanel';
import ProductLandingLinks from '../../../components/ProductLandingLinks';
import ProductSpecificationTable from '../../../components/ProductSpecificationTable';
import RelatedResources from '../../../components/RelatedResources';
import { CATALOG_PRODUCT_CONTENT, type CatalogProductId } from '../../../lib/catalog-product-content';
import { resolveImage } from '../../../lib/image-resolver';

type Product = {
  id: string;
  name: string;
  image: string;
  images?: string[];
};

export default function CatalogProductLanding({ product }: { product: Product }) {
  const content = CATALOG_PRODUCT_CONTENT[product.id as CatalogProductId];
  const isDigitalCamo = product.id === 'tactical-digital-camo-rash-guard';
  const gallery = product.images ?? [product.image];
  const whatsappHref = `https://wa.me/8617722438678?text=${encodeURIComponent(`Hello TONTON, I would like to discuss ${content.headline}.`)}`;

  return (
    <div className="rg-product-page catalog-product-page">
      <nav aria-label="Breadcrumb" className="rg-breadcrumb">
        <Link href="/">Home</Link><span>/</span>
        <Link href={content.categoryHref}>{content.categoryLabel}</Link><span>/</span>
        <span aria-current="page">{content.headline}</span>
      </nav>

      <section className="rg-product-hero catalog-product-hero">
        <div className="rg-product-hero-media">
          <img src={resolveImage(product.image)} alt={content.imageAlts?.[0] ?? `${content.headline} product reference`} />
        </div>
        <div className="rg-product-hero-copy">
          <p className="rg-eyebrow">{content.eyebrow}</p>
          <h1>{content.headline}</h1>
          <p className="rg-lead">{content.intro}</p>
          <div className="rg-spec-strip" aria-label="Core product specifications">
            {content.specs.map(([label, value]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
          <ul className="rg-hero-features">
            {content.verifiedFeatures.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
          <div className="rg-hero-actions">
            <Link className="rg-btn-primary" href={{ pathname: '/project-builder', query: { product: content.builderProduct, reference: content.headline, source: 'product-page' } }}>Build This Product Brief</Link>
            <a className="rg-btn-secondary" href={whatsappHref} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
          </div>
        </div>
      </section>

      {product.id === 'dune-code-training-shorts' && (
        <section aria-labelledby="dune-film" style={{background:'#090b0d',color:'#fff',padding:'clamp(24px,5vw,72px) 5%',display:'flex',alignItems:'center',justifyContent:'center',flexWrap:'wrap',gap:'clamp(24px,6vw,92px)'}}>
          <div style={{maxWidth:400}}>
            <strong style={{color:'#e0be87',letterSpacing:2}}>TONTON / 15 SEC</strong>
            <h2 id="dune-film" style={{fontSize:'clamp(38px,5vw,72px)',lineHeight:1,margin:'18px 0',color:'white'}}>DUNE CODE</h2>
            <p style={{lineHeight:1.6}}>See the drawcord waist, tonal print and curved leg openings from every angle.</p>
            <img loading="lazy" style={{width:'100%',height:'auto'}} src="https://assets.tontongear.com/assets/products/dune-code-training-shorts/details.webp" alt="Drawcord waist, tonal microprint and curved hem details" />
          </div>
          <video controls playsInline preload="none" width="1080" height="1920"
            aria-label="Dune Code shorts: front, side and back views with instrumental music"
            poster={resolveImage(product.image)}
            style={{width:'min(100%, 405px, 42vh)',height:'auto',aspectRatio:'9 / 16',objectFit:'contain',background:'#000'}}>
            <source src="https://assets.tontongear.com/assets/products/dune-code-training-shorts/dune-code-15s.mp4" type="video/mp4" />
            <a href="https://assets.tontongear.com/assets/products/dune-code-training-shorts/dune-code-15s.mp4">Watch the Dune Code film</a>
          </video>
        </section>
      )}

      {product.id === 'night-bloom-no-gi-kit' && (
        <section aria-labelledby="night-bloom-film" style={{background:'#090b0d',color:'#fff',padding:'clamp(24px,5vw,72px) 5%',display:'flex',alignItems:'center',justifyContent:'center',flexWrap:'wrap',gap:'clamp(24px,6vw,92px)'}}>
          <div style={{maxWidth:400}}>
            <strong style={{color:'#ff6749',letterSpacing:2}}>TONTON / 15 SEC</strong>
            <h2 id="night-bloom-film" style={{fontSize:'clamp(38px,5vw,72px)',lineHeight:1,margin:'18px 0',color:'white'}}>ONE PRINT.<br/>ONE TEAM.</h2>
            <p style={{lineHeight:1.6}}>See the Night Bloom print on the rash guard’s side panels and the curved openings of the matching fight shorts.</p>
          </div>
          <video controls playsInline preload="none" width="1080" height="1920"
            aria-label="Night Bloom kit: front, side and back views with instrumental music"
            poster={resolveImage(product.image)}
            style={{width:'min(100%, 405px, 42vh)',height:'auto',aspectRatio:'9 / 16',objectFit:'contain',background:'#000'}}>
            <source src="https://assets.tontongear.com/assets/products/night-bloom-no-gi-kit/TONTON-Night-Bloom-15s%20(1).mp4" type="video/mp4" />
            <a href="https://assets.tontongear.com/assets/products/night-bloom-no-gi-kit/TONTON-Night-Bloom-15s%20(1).mp4">Watch the Night Bloom film</a>
          </video>
        </section>
      )}

      {isDigitalCamo && <section aria-labelledby="camo-film" style={{maxWidth:1060,margin:'32px auto',padding:'0 16px'}}>
        <h2 id="camo-film">Digital camo in motion</h2>
        <video controls playsInline preload="none" aria-label="TONTON digital camo rash guard campaign film" poster={resolveImage(product.image)} width="1280" height="720" style={{width:'100%',height:'auto',aspectRatio:'16 / 9',background:'#171b15'}}>
          <source src="https://assets.tontongear.com/assets/products/tactical-digital-camo-rash-guard/camo.mp4" type="video/mp4" />
        </video>
        <p>Campaign film. See the product photos below for logo placement and stitching.</p>
      </section>}
      <AnswerEvidencePanel quoteHref={`/project-builder?source=answer-evidence&product=${encodeURIComponent(content.builderProduct)}&reference=${encodeURIComponent(product.name)}`} question={content.buyerQuestion} answer={content.buyerAnswer} />

      {product.id === 'night-bloom-no-gi-kit' && <figure style={{maxWidth:720,margin:'24px auto',padding:'0 16px'}}>
        <img style={{width:'100%',height:'auto'}} loading="lazy" src="https://assets.tontongear.com/assets/products/night-bloom-no-gi-kit/fabric-options.webp" alt="Night Bloom sampling options: stretch knit for the top and stretch woven for the shorts" />
        <figcaption>Fabric concepts for sampling. Compare fit, recovery and drape on the finished kit.</figcaption>
      </figure>}
      <ProductSpecificationTable
        title={isDigitalCamo ? 'Compression fabric, stitching and care' : product.id === 'dune-code-training-shorts' ? 'Training shorts: fabric performance and seam options' : 'Fabric and construction options'}
        intro={isDigitalCamo ? 'Use these details to specify your team sample and choose a fabric weight.' : product.id === 'dune-code-training-shorts' ? 'The first three rows describe the photographed shorts. Use the next five to specify your own sample.' : 'Visible product evidence is separated from values that still require a fabric swatch, artwork approval or physical sample.'}
        eyebrow={isDigitalCamo ? 'Rash guard construction' : product.id === 'dune-code-training-shorts' ? 'Sample details and customization options' : undefined}
        reviewedDate={isDigitalCamo || product.id === 'dune-code-training-shorts' ? 'December 14, 2026' : undefined}
        rows={content.specificationRows}
      />

      <section className="gs-benefits-section" aria-labelledby="catalog-decision-title">
        <div className="rg-section-heading">
          <p className="rg-eyebrow">BUYER DECISION GUIDE</p>
          <h2 id="catalog-decision-title">{isDigitalCamo ? 'How to check the fit in training' : product.id === 'dune-code-training-shorts' ? 'Three checks before approving your sample' : 'Why this product direction is distinct'}</h2>
          <p>{content.audience}. Compare the visible construction, intended use and approval points before opening a custom brief.</p>
        </div>
        <div className="gs-benefit-grid">
          {content.decisionCards.map((item, index) => (
            <article key={item.title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.copy}</p></article>
          ))}
        </div>
      </section>

      {gallery.length > 1 && (
        <section className="rg-detail-section" aria-labelledby="catalog-gallery-title">
          <div className="rg-section-heading"><p className="rg-eyebrow">PRODUCT EVIDENCE</p><h2 id="catalog-gallery-title">Inspect the available product references</h2><p>Use these images to discuss silhouette, panel direction and branding. Final technical values are confirmed separately.</p></div>
          <div className="rg-detail-grid">
            {gallery.slice(1).map((image, index) => (
              <article key={image}><div className="rg-detail-image"><img src={resolveImage(image)} alt={content.imageAlts?.[index+1] ?? `${content.headline} product detail ${index + 1}`} loading="lazy" /></div></article>
            ))}
          </div>
        </section>
      )}

      <ProductWorkshop id={product.id} />

      <section className="rg-custom-section">
        <div>
          <p className="rg-eyebrow">CUSTOM DEVELOPMENT</p>
          <h2>Convert the visual reference into an approved specification</h2>
          <p>AI-readable product facts help discovery, but buyer confidence comes from a brief that clearly separates what is shown from what must be confirmed.</p>
        </div>
        <ol>
          {content.customization.map((item, index) => <li key={item.title}><span>{String(index + 1).padStart(2, '0')}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div></li>)}
        </ol>
      </section>

      <section className="rg-process-section">
        <div className="rg-section-heading"><p className="rg-eyebrow">OEM / ODM PROCESS</p><h2>From reference image to repeatable team order</h2></div>
        <div className="rg-process-grid">
          <article><span>01</span><h3>Share the buyer brief</h3><p>Send intended use, quantity, sizes, artwork status and target delivery window.</p></article>
          <article><span>02</span><h3>Confirm the specification</h3><p>Align fit, fabric, construction, colors, logo methods, labels and packing.</p></article>
          <article><span>03</span><h3>Approve the sample</h3><p>Review movement, measurements, opacity, seams, artwork and finishing.</p></article>
          <article><span>04</span><h3>Produce and inspect</h3><p>Bulk production follows the approved sample and documented order requirements.</p></article>
        </div>
      </section>

      <section className="rg-faq-section">
        <div className="rg-faq-heading"><p className="rg-eyebrow">BUYER FAQ</p><h2>Team order questions</h2><p>Direct answers clarify product fit, evidence boundaries, customization and the next purchasing step.</p></div>
        <div className="rg-faq-list">
          {content.faqs.map((item, index) => <details key={item.question} open={index === 0}><summary><span>{String(index + 1).padStart(2, '0')}</span>{item.question}</summary><p>{item.answer}</p></details>)}
        </div>
      </section>

      <BuyerFitSpecification productType={content.builderProduct} reference={product.name} family={procurementFamilyForProduct(product.id)} />

      <RelatedResources slugs={content.relatedGuides} />
      {product.id === 'dune-code-training-shorts' && <Link href="/project-builder?product=Training%20Shorts&reference=Dune%20Code%20Custom%20Training%20Shorts&source=dune-code-banner" style={{display:'block',maxWidth:1180,margin:'24px auto'}}>
        <img loading="lazy" style={{width:'100%',height:'auto'}} src="https://assets.tontongear.com/assets/products/dune-code-training-shorts/campaign.webp" alt="Start a custom Dune Code training shorts brief" />
      </Link>}
      {product.id === 'night-bloom-no-gi-kit' && <Link href="/project-builder?product=Coordinated%20Team%20Kit&reference=Night%20Bloom&source=night-bloom-banner" style={{display:'block',maxWidth:1180,margin:'24px auto'}}>
        <img loading="lazy" style={{width:'100%',height:'auto'}} src="https://assets.tontongear.com/assets/products/night-bloom-no-gi-kit/campaign.webp" alt="Start a custom Night Bloom rash guard and fight shorts brief" />
      </Link>}
      <ProductLandingLinks productId={product.id} />
    </div>
  );
}
