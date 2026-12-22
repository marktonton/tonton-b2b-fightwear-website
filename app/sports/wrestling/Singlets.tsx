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
   <div className={s.visual}><img src="/wrestling/green-front.webp" width="1162" height="1353" alt="Black and green TONTON wrestling singlet with outlined team lettering"/></div>
   <div className={s.copy}>
    <p className={s.tag}>TONTON &nbsp; / &nbsp; Teamwear manufacturing</p>
    <h1>Custom <br/>Wrestling<br/>Singlets<span>.</span></h1>
    <p>From your club crest to a full team order. Develop adult and youth fits, custom graphics and private labels with our factory.</p>
    <a className={s.cta} href="#customize">Customize your singlet <span>↓</span></a>
   </div>
  </header>
  <Studio/>
  <div className={s.dark}><section className={s.wrap}>
    <p className={s.tag}>02 &nbsp; / &nbsp; Sample review</p><h2>Inspect the finished singlets</h2>
    <div className={s.details}>{[
     ['chevron','Back lettering & binding','The team name sits between the contrast seam and the red panel. Check the longest name on the smallest size and test the sky-blue binding in a low stance.'],
     ['mesh','Mesh gusset & stitching','Follow the seam from the striped leg band along the blue mesh insert. On your sample, stretch the join and check for puckering or rubbing during a shot.'],
     ['stars','Panel print & leg bands','Compare the star panel and red binding against your color proof. Check both leg bands for even width and test for ride-up during a squat.']
    ].map(([pic,title,copy])=><div key={pic}><a href={'/wrestling/'+pic+'.webp'} target="_blank" rel="noopener" aria-label={'Enlarge '+title}><img loading="lazy" src={'/wrestling/'+pic+'.webp'} alt={title+' on a photographed wrestling singlet'}/></a><h3>{title}</h3><p>{copy}</p></div>)}</div>
    <a className={s.line} href="/size-guide">Open the size guide →</a>
  </section></div>
  <section id="factory-review" className={s.wrap}>
    <p className={s.tag}>03 &nbsp; / &nbsp; Inside TONTON</p><h2>From proof to production</h2>
    <p>Our Shenzhen team coordinates your brief with the Xiantao factory. These workshop photos show our general sportswear production process.</p>
    <div className={s.process}>{steps.map(([file,title,body],i)=><div key={file}><img loading="lazy" src={'/assets/process/'+file+'.webp'} alt={'TONTON workshop — '+title}/><h3><span>0{i+1}</span> {title}</h3><p>{body}</p></div>)}</div>
    <a className={s.line} href="/factory">Tour our factory →</a>
  </section>
  <section className={s.wrap+' '+s.faq}>
    <div><p className={s.tag}>04 &nbsp; / &nbsp; Ordering</p><h2>Team order FAQ</h2><a className={s.line} href="/resources/custom-fightwear-size-quantity-planning#quantity-planner">Plan quantities by size →</a></div>
    <div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>
  <footer className={s.end}><h2>Ready to brief our team?</h2><a className={s.cta} href="#customize">Review your choices <span>↑</span></a></footer>
 </article>
}
