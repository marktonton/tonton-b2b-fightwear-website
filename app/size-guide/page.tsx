import SizeQuantityPlanner from '../../components/SizeQuantityPlanner';
import { withPageSocialMetadata } from '../../lib/page-metadata';
import SizeCharts from './SizeCharts';
import './guide.css';

export const metadata = withPageSocialMetadata({
  title:{absolute:'Size Guide Center | US & EU Sizing and Team Order Planner | TONTON'},
  description:'Review men’s, women’s and youth size references, compare US and EU labels, check measurements and tolerances, and export a team size breakdown for custom fightwear.',
  alternates:{canonical:'/size-guide'},
});

export default function Guide(){
  return <div className="tt-guide">
    <div className="tt-block">
      <p className="tt-label">Buyer resources / Team orders</p>
      <h1>SIZE GUIDE CENTER</h1>
      <p>Start with the garment and fit you want. Compare measurements, then plan quantities separately for each style and color.</p>
      <nav className="tt-tools"><a href="#charts">Size charts</a><a href="#conversion">US / EU conversion</a><a href="#measurement">How to measure</a><a href="#tolerance">Tolerances</a><a href="#quantity-planner">Team quantities</a><a href="#custom-sizing">Custom sizing</a></nav>
      <SizeCharts />
      <section id="measurement"><h2>How to measure</h2>
        <div className="tt-measure">
          <div><h3>Body measurements</h3><p>Keep the tape level and snug without pulling it tight. Measure the fullest chest and hip, then the natural waist. For youth sizes record standing height without shoes.</p></div>
          <div><h3>Garment measurements</h3><p>Lay the sample flat, without stretching it. Measure chest width from underarm to underarm. For shorts, measure the outseam from the top of the waistband to the hem. Record flat widths separately from circumferences.</p></div>
        </div>
      </section>
      <section id="tolerance"><h2>Sample tolerances</h2><p>The men’s high-split guide allows ±1–2 cm for that style. Agree the method and tolerance for each measurement on your own size sheet. Check the approved sample before grading the remaining sizes.</p></section>
      <section id="custom-sizing"><h2>Use your own size chart</h2><p>Attach a PDF with your size labels, base size, measurement points, grading and tolerances. Include the intended market and fit. We’ll review the pattern and sample with you before bulk production.</p>
        <a className="tt-action" href="/project-builder?source=custom-sizing">Discuss custom sizing →</a>
        <nav className="tt-tools"><a href="/resources/custom-fightwear-size-quantity-planning">Team planning guide →</a><a href="/resources#downloads">Buyer downloads →</a></nav>
      </section>
    </div>
    <SizeQuantityPlanner />
  </div>;
}
