import catalog from '../../../data/products.json';
import { catalogCategoryForProduct } from '../../../lib/product-catalog';
import styles from './ProductWorkshop.module.css';

const media = 'https://assets.tontongear.com/assets/factory/';
const families = {
  'rash-guards': {
    brief: 'Rash Guard', title: 'How a rash guard comes together',
    assembly: 'The sewing team joins the body and sleeves. On stretch knits, the seams need to move with the fabric.',
    inspection: 'Compare the chest width, sleeve length and hem against the approved sample.',
  },
  'mma-grappling-shorts': {
    brief: 'BJJ / MMA Shorts', title: 'Inside the fight shorts workshop',
    assembly: 'The waistband and leg panels come together at the sewing stations. Side openings need reinforcement where the seams end.',
    inspection: 'Check the relaxed waist, leg openings and outseam length against your size chart.',
  },
  'training-shorts': {
    brief: 'Training Shorts', title: 'From cut panels to training shorts',
    assembly: 'The sewing team joins the leg panels and fits the elastic waistband. Even tension keeps the gathers consistent.',
    inspection: 'Check waistband recovery, the finished length of each leg and the stitching along both hems.',
  },
  'teamwear-sets': {
    brief: 'Coordinated Team Kit', title: 'How a team kit comes together',
    assembly: 'Tops and shorts follow separate sewing steps. A shared artwork reference keeps the team identity consistent across both pieces.',
    inspection: 'Compare the colors and crest placement side by side, then match each size pair to your team roster.',
  },
};

const sampleChecks: Record<string, string> = {
  'tactical-digital-camo-rash-guard': "Check where the camo meets the solid chest panel. Raise both arms to see whether the raglan seams pull or the cuff lettering twists.",
  'dune-code-training-shorts': "Review the fine pattern on a full-size sand fabric sample. Check that the curved hems match at the side openings.",
  'night-bloom-no-gi-kit': "Lay the top and shorts together under the same light to check the floral colors. Approve the two size charts separately.",
  'mono-script-grip-hem-rash-guard': "Stretch the printed sleeve to check the lettering, then test the grip hem through a full round of movement.",
  'ice-mesh-silicone-grip-rash-guard': "Feel the seam where mesh meets the main fabric and test whether the silicone hem stays flat when you bend.",
  'aero-block-short-sleeve-rash-guard': "Raise both arms to check the mesh under the sleeves. Look for puckering along the upper-back seam.",
  'urban-shadow-short-sleeve-rash-guard': "Compare the grey camouflage and white lettering on the actual fabric, especially where the sleeve curves around the arm.",
  'spec-ops-jungle-short-sleeve-rash-guard': "Check how the jungle pattern meets the sleeve seam and whether the logo stays readable with the arm bent.",
  'concrete-grey-combat-training-shorts': "Compare the grey panels in daylight and measure each leg from the waistband to the finished hem.",
  'tactical-olive-short-sleeve-rash-guard': "Approve the olive shade on the stretched fabric and check whether the sleeves sit evenly in a fighting stance.",
  'dazzle-vector-combat-training-shorts': "Check the angle of the graphic on both legs and make sure the hem stitching clears the printed edges.",
  'tactical-python-camo-rash-guard': "Check the scale of the camouflage on a cut sleeve and the space between your chest logo and the raglan seams.",
  'midnight-navy-muay-thai-shorts': "Test the leg opening with a high knee and check that the waistband returns to shape after stretching.",
  'two-tone-long-sleeve-rash-guard': "Check sleeve length with arms extended, then compare the color break on the left and right sleeves.",
  'tactical-stripe-camo-scallop-fight-shorts': "Follow the stripe down to the scalloped hem. Check both curves against the pattern before approving the sample.",
  'yin-yang-split-combat-training-shorts': "Compare the two side openings with the shorts laid flat, then check coverage in a deep squat.",
  'cosmic-blast-short-sleeve-rash-guard': "Review the smallest details in the artwork on a printed panel and check that the academy crest stands out.",
  'alpine-map-short-sleeve-rash-guard': "Check that fine map lines remain distinct on the fabric and that the shoulder seams clear the key artwork.",
  'flow-wave-short-sleeve-rash-guard': "Follow the wave graphic across the panels, then stretch the lower edge to check that the grip hem lies flat.",
  'dual-tone-colorblock-rash-guard': "Line up the sample at the shoulders and compare the height of the color blocks on both sides.",
  'jiu-jitsu-oni-long-sleeve-rash-guard': "Check that the face in the Oni artwork sits on the intended centerline and that the sleeve print clears the cuffs.",
  'snake-scale-mma-fight-shorts': "Open and close the fly, test the drawcord and check how the stretch gusset moves during a sprawl.",
  'cyber-gradient-training-fight-shorts': "Review the gradient on a full leg panel for visible bands, then compare the two legs under the same light.",
  'white-short-sleeve-compression-rash-guard': "Check the white fabric over a contrasting base layer at full stretch and review the seam finish under the arms.",
  'blue-team-rash-guard': "Approve your team blue on the actual knit and check the crest position on both the smallest and largest sizes.",
  'samurai-graphic-rash-guard': "Stretch the fine knit across the shoulder and check how it recovers. Review the artwork placement on the full sleeve.",
  'fuji-art-rash-guard': "Check the large sleeve graphics with the elbow bent and inspect the seams where contrast panels meet.",
  'black-gold-rash-guard': "Check the placement of the chest logo against the color blocks and compare sleeve lengths with arms extended.",
  'high-split-grappling-shorts': "Test the split during a deep lunge. Check the inner layer for coverage and inspect the stitching at the top of the split.",
  'custom-logo-shorts': "Confirm the logo size and distance from the hem on each leg before scaling the artwork across the size range.",
  'pro-mma-shorts-07': "Check that the side openings move freely during a kick and that the camouflage leaves enough contrast for the logo.",
  'pro-mma-shorts-08': "Compare the black fabric and stitching in daylight, then test waistband recovery after a squat.",
  'lightweight-quick-dry-training-shorts': "Review the hand feel and coverage of the lightweight fabric, then check that the hem lies flat after washing.",
  'black-white-mma-kit': "Compare the black and white panels of both garments together. Record separate top and shorts sizes for each athlete.",
  'samurai-kabuto-long-sleeve-rash-guard': "Check the center of the helmet artwork against the collar and inspect the long sleeves with both arms extended.",
  'core-stealth-scallop-training-shorts': "Match the two scalloped edges and inspect the seam finish where the curved hems meet the side panels.",
};

export default function ProductWorkshop({ id }: { id: string }) {
  const product = catalog.products.find(item => item.id === id);
  if (!product) throw new Error('Unknown workshop product: ' + id);
  const family = families[catalogCategoryForProduct(id, product.categoryId)];
  const query = new URLSearchParams({
    product: id === 'high-split-grappling-shorts' ? 'High-Split Grappling Shorts' : family.brief,
    reference: product.name,
    source: 'product-workshop',
  });

  return (
    <aside id="product-workshop" className={styles.panel} aria-labelledby="workshop-heading">
      <div className={styles.inner}>
        <div className={styles.kicker}>TONTON factory · Xiantao, China</div>
        <h2 id="workshop-heading">{family.title}</h2>
        <div className={styles.grid}>
          <figure>
            <video controls playsInline preload="none" width="1280" height="720"
              aria-label="TONTON factory tour: printing, sewing and garment handling"
              poster={media + 'production-video/tonton-factory-production-poster.jpg'}
              src={media + 'production-video/tonton-factory-production.mp4'} />
            <figcaption><strong>On the factory floor · 15 sec</strong>
              See printing, sewing and garment handling at TONTON. Your fabric, artwork and construction determine which steps your order needs.
            </figcaption>
          </figure>
          <figure>
            <img loading="lazy" decoding="async" width="1600" height="1067" src="/assets/process/04-smart-hanging-line.webp"
              alt="Overhead garment carriers beside sewing stations in the TONTON workshop" />
            <figcaption><strong>Assembly line</strong>{family.assembly}</figcaption>
          </figure>
          <figure>
            <img loading="lazy" decoding="async" width="1600" height="1066" src="/assets/process/03-finished-garment-qc.webp"
              alt="TONTON quality inspector checking a garment at the inspection table" />
            <figcaption><strong>Quality control</strong>{family.inspection}</figcaption>
          </figure>
        </div>
        <div className={styles.review}>
          <div><strong>Sample review · {product.name}</strong>{sampleChecks[id] ?? family.inspection}</div>
          <div className={styles.actions}>
            <a className={styles.cta} href={'/project-builder?' + query}>Request a sample quote →</a>
            <a href="/factory">Explore the factory →</a>
          </div>
        </div>
      </div>
    </aside>
  );
}

// Keep the original editorial wrapper and insert a server-rendered panel at a
// complete section boundary, before buyer reviews or FAQs. Only trusted local HTML.
export function WorkshopEditorial({ html, id }: { html: string; id: string }) {
  const frame = html.trim().match(/^<(main|div) class="([^"]+)">([\s\S]+)<\/\1>$/);
  if (frame) {
    const [, tag, className, body] = frame;
    const Wrapper = tag === 'main' ? 'main' : 'div';
    const cut = body.lastIndexOf('<section', body.indexOf('<details'));
    if (cut > 0 && body.slice(0, cut).trimEnd().endsWith('</section>')) {
      return <Wrapper className={className}>
        <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: body.slice(0, cut) }} />
        <ProductWorkshop id={id} />
        <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: body.slice(cut) }} />
      </Wrapper>;
    }
  }
  return <><div dangerouslySetInnerHTML={{ __html: html }} /><ProductWorkshop id={id} /></>;
}
