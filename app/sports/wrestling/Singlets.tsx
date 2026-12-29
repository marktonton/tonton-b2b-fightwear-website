import Studio from './Studio';
import s from './singlet.module.css';
import {serializeStructuredData} from '../../../lib/structured-data';

const steps=[
 ['01-project-brief-design','Artwork & pattern','Send team colors, approved logos and your size breakdown. Check the longest surname on the smallest back panel.'],
 ['02-sublimation-printing','Fabric & color','Approve a printed swatch on the selected stretch knit. Compare the team color at rest and under tension.'],
 ['04-smart-hanging-line','Cutting & sewing','Confirm the pattern revision before cutting. Check that the binding lies flat and the leg bands recover after stretching.'],
 ['03-stitching-size-inspection','Inspection & packing','Compare the finished measurements with your approved sample. Sort garments by size and verify the roster before packing.']
];
const questions=[
 ['Can we order custom wrestling singlets with names?', 'Yes. List the exact printed name, size and color for each singlet. For a two-color set, specify whether each athlete needs both colors. Check spelling and placement on the smallest youth size before approving the proof.'],
 ['Can I order adult and youth wrestling singlets together?', 'List each group separately. Send the chest, hip and torso measurements for each fit. We will confirm whether the patterns can share a minimum and where separate samples are needed.'],
 ['What is the minimum order and sample time?', 'Selected TONTON projects start at 10 pieces. We confirm the minimum for each singlet design and colorway. The usual sample target is 3–7 days after specifications and usable artwork are confirmed. Bulk timing and shipping are quoted separately.'],
 ['Can you develop a private label range?', 'Yes. Send a fit sample or measurement chart, label artwork, size codes and packaging instructions. Ask for garment, labeling and packing costs separately so you can compare quantities.'],
 ['Can the singlets be made for a particular event?', 'Send the current organizer requirements for cut, coverage, color and logo placement. Have your team check the proof and fit sample against those requirements before approving production.'],
 ['How do we reorder for new athletes?', 'Keep the approved pattern number, color proof, size chart and artwork version. Send the new quantities by size and highlight any changes to names or sponsor marks.']
];
export default function Singlets(){
 return <article className={s.page}>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeStructuredData({'@context':'https://schema.org','@type':'Service',name:'Custom wrestling singlet manufacturing',provider:{'@type':'Organization',name:'Tontonsports (Shenzhen) Co., Ltd.',url:'https://www.tontongear.com/'},url:'https://www.tontongear.com/sports/wrestling-singlets',serviceType:'Team uniforms and private label wrestling singlets'})}}/>
  <header className={s.hero}>
   <div className={s.visual}><img src="/wrestling/print-angle.webp" width="990" height="1238" alt="Blue and black wrestling singlet with lime binding and blue leg cuffs"/></div>
   <div className={s.copy}>
    <p className={s.tag}>TONTON &nbsp; / &nbsp; Teamwear manufacturing</p>
    <h1>Custom <br/>Wrestling<br/>Singlets<span>.</span></h1>
    <p>Custom wrestling singlets manufactured for clubs, schools, teams and private-label brands. Choose adult and youth fits, add your club crest and athlete names, then request a factory quote.</p>
    <a className={s.cta} href="#customize">Customize your singlet <span>↓</span></a>
   </div>
  </header>
  <section className={s.wrap+' '+s.catalog} aria-labelledby="singlet-designs">
    <div className={s.catalogHead}><div><p className={s.tag}>Wrestling singlet collection</p><h2 id="singlet-designs">Choose your team design</h2><p>Six artwork references for custom sublimated singlets. Change colors, logos and names; confirm the fit and fabric on your own sample before bulk production.</p></div><a className={s.line} href="/products/category/wrestling-singlets">All singlet designs →</a></div>
    <div className={s.catalogGrid}>{[
      ['006','stealth-black','Stealth Black'],['001','black-camo','Black Camo'],['002','blue-pink','Blue & Pink'],
      ['003','navy-camo','Navy Camo'],['004','american-flag','American Flag'],['005','neon-monster','Neon Monster']
    ].map(([sku,slug,name])=><a key={sku} href={'/products/custom-'+slug+'-wrestling-singlet'} className={s.catalogCard}><img src={'https://assets.tontongear.com/assets/wrestling/TT-WS-'+sku+'/front.webp'} alt={name+' TONTON custom wrestling singlet front design reference'} loading="lazy" width="360" height="480"/><div><small>TT-WS-{sku}</small><h3>{name}</h3><span>View design &amp; specifications →</span></div></a>)}</div>
    <div className={s.orderBottom}><div><h3>Factory-direct team and wholesale orders</h3><p>Selected projects start at 10 pieces. Free artwork mockup; typical sample target 3–7 days after artwork and specifications are confirmed. Bulk production, shipping and sample charges are confirmed in your written quote.</p><p className={s.orderLinks}><a href="/blog/wrestling-singlet-size-chart">Wrestling singlet size guide</a><a href="/blog/best-wrestling-singlets-buying-guide">Singlet buying guide</a><a href="/service-support">Manufacturing services</a></p></div><a className={s.cta} href="/project-builder?product=Wrestling%20Singlets&amp;source=wrestling-collection">Get a factory quote <span>→</span></a></div>
  </section>
  <Studio/>
  <div className={s.dark}><section className={s.wrap}>
    <p className={s.tag}>02 &nbsp; / &nbsp; Sample review</p><h2>Check the fit in motion</h2>
    <div className={s.details}>{[
     ['print-back','Racerback & binding','Check the edge against the shoulder in a low stance. Keep the back logo clear of the curved seam.'],
     ['print-front','Print & fabric','Compare opacity and logo shape at full stretch. Request a swatch to confirm knit weight, recovery and hand feel.'],
     ['black-angle','Leg opening & grip','Measure the relaxed opening and test for ride-up through a shot. Compare a self-fabric cuff with a gripper option.']
    ].map(([pic,title,copy],i)=><div key={pic}><img loading="lazy" src={'/wrestling/'+pic+'.webp'} alt={title+' reference'} style={{objectPosition:'50% '+[5,32,98][i]+'%'}}/><h3>{title}</h3><p>{copy}</p></div>)}</div>
    <a className={s.line} href="/size-guide">Open the size guide →</a>
  </section></div>
  <section id="factory-review" className={s.wrap}>
    <p className={s.tag}>03 &nbsp; / &nbsp; Inside TONTON</p><h2>From proof to production</h2>
    <p>Our Shenzhen team coordinates your brief with the Xiantao factory. These workshop photos show our general sportswear production process.</p>
    <div className={s.process}>{steps.map(([file,title,body],i)=><div key={file}><img loading="lazy" src={'/assets/process/'+file+'.webp'} alt={'TONTON workshop — '+title}/><h3><span>0{i+1}</span> {title}</h3><p>{body}</p></div>)}</div>
    <a className={s.line} href="/factory">Tour our factory →</a>
  </section>
  <section id="team-order" className={s.wrap+' '+s.order}>
    <h2>Custom wrestling uniforms for teams &amp; brands</h2>
    <p>Choose the intended fit before developing the artwork. The two renders in the studio are design references, not separate men's, women's or youth pattern approvals.</p>
    <div className={s.fitChoices}>
      <article><h3>Men's wrestling singlets</h3><p>Compare neckline, back coverage and torso length against your team’s existing adult fit. Approve the leg opening in a wrestling stance.</p><a className={s.line} href="#customize">Choose your design →</a></article>
      <article><h3>Women's wrestling singlets</h3><p>Provide a women's fit reference and preferred neckline, armhole and chest coverage. Confirm a dedicated pattern and size run before production.</p><a className={s.line} href="/sports/womens-fightwear">Explore women's fightwear →</a></article>
      <article><h3>Youth wrestling singlets</h3><p>Group school or club wrestlers by youth size and torso measurement, rather than scaling down the adult pattern automatically.</p><a className={s.line} href="/resources/custom-fightwear-size-quantity-planning#quantity-planner">Plan youth quantities →</a></article>
      <article><h3>Freestyle &amp; Greco-Roman</h3><p>Send the event’s current uniform requirements, approved colors and logo placement. Confirm eligibility and fit with your organizer before production.</p><a className={s.line} href="#customize">Specify your cut →</a></article>
    </div>
    <div className={s.orderBottom}>
      <div><h3>Prepare a bulk or private label order</h3><p>Send quantities by design, adult/youth size breakdown, team crest, destination and target delivery date. Confirm the knit weight, stretch recovery, print and binding on an approved sample. Selected projects start from 10 pieces; the minimum is confirmed per design and color.</p><p className={s.orderLinks}><a href="/size-guide">Size Guide Center</a><a href="/solutions/private-label-fightwear">Private label manufacturing</a><a href="/resources/custom-fightwear-sampling-moq">Sampling &amp; MOQ</a></p></div>
      <a className={s.cta} href="#customize">Request a team quote <span>↑</span></a>
    </div>
  </section>
  <section className={s.wrap+' '+s.faq}>
    <div><p className={s.tag}>04 &nbsp; / &nbsp; Ordering</p><h2>Team order FAQ</h2><a className={s.line} href="/resources/custom-fightwear-size-quantity-planning#quantity-planner">Plan quantities by size →</a></div>
    <div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>
  <section className={s.wrap}><h2>Plan a two-color wrestling team order</h2><p>For 18 adult and 6 youth wrestlers who each need a red and a blue singlet, request 48 pieces. List 18 adult and 6 youth sizes for each color. Ask us to confirm minimums separately for each fit and color before you finalize the roster.</p><p className={s.orderLinks}><a href="/sports/custom-teamwear">Custom teamwear</a><a href="/resources/prepare-artwork-for-sublimation">Prepare your club artwork</a><a href="/downloads/tonton-sample-approval-checklist-v1.pdf">Sample approval checklist (PDF)</a><a href="/factory/digital-sublimation-printing">Sublimation workshop</a><a href="/project-builder?product=Wrestling%20Singlets&amp;source=wrestling-guide">Request a wholesale quote</a></p></section>
  <footer className={s.end}><h2>Ready to brief our team?</h2><a className={s.cta} href="#customize">Review your choices <span>↑</span></a></footer>
 </article>
}
