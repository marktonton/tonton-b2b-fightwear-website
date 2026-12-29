const facility = [
  {file:'sublimation-printing/digital-sublimation-printing',title:'Digital Sublimation Printing',copy:'Digital artwork is printed for heat transfer. Confirm your colors and logo placement on the approved sample before the bulk run.',alt:'TONTON Xiantao factory digital sublimation printer with sportswear pattern panels'},
  {file:'intelligent-sewing/intelligent-sewing-production',title:'Intelligent Sewing Production',copy:'The overhead garment transport system supports organized sewing operations and repeatable construction from the approved pattern.',alt:'TONTON Xiantao intelligent overhead hanger system and sewing line'},
  {file:'fabric-cutting/precision-fabric-cutting',title:'Precision Fabric Cutting',copy:'Cutting equipment helps maintain pattern accuracy and panel alignment across youth and adult size runs.',alt:'TONTON Xiantao automated fabric cutting equipment with printed garment panels'},
  {file:'quality-control/quality-control',title:'Quality Control',copy:'Check finished garments against approved artwork, construction and size requirements before packing and dispatch.',alt:'TONTON factory team member inspecting finished printed sportswear'},
];

// Select actual workshop photographs by style; quality inspection stays consistent.
const printVariants = [
  facility[0],
  {...facility[0],file:'sublimation-printing/printer-side-view',alt:'Side view of the TONTON digital sublimation printing equipment'},
  {...facility[0],file:'sublimation-printing/printed-pattern-panels',alt:'Printed garment pattern panels prepared in the TONTON factory'},
];
const sewingVariants = [
  facility[1],
  {...facility[1],file:'intelligent-sewing/sewing-line-aisle',alt:'TONTON Xiantao sewing workstation aisle with overhead garment carriers'},
  {...facility[1],file:'intelligent-sewing/jack-intelligent-hanger-system',alt:'Intelligent overhead garment hanger system in the TONTON sewing workshop'},
  {...facility[1],file:'intelligent-sewing/sewing-line-operator',alt:'TONTON sewing workshop operator handling garment panels'},
];
const cuttingVariants = [
  facility[2],
  {...facility[2],file:'fabric-cutting/laser-cutting-head',alt:'Close-up of automated cutting equipment over printed fabric panels'},
  {...facility[2],file:'fabric-cutting/cutting-equipment-side-view',alt:'TONTON automated fabric cutting equipment and workstations'},
];
const finishing = [
  {file:'heat-transfer/rotary-heat-transfer',title:'Rotary Heat Transfer',copy:'Transfer artwork to the fabric before sewing, with print and color reviewed against your approved sample.',alt:'Printed transfer material passing through rotary heat transfer equipment at TONTON'},
  {file:'packaging/garment-folding',title:'Finishing & Packing',copy:'Confirm size labels, folding and packing requirements for your team or private-label order.',alt:'TONTON factory worker folding finished sportswear for packing'},
];
const combinations = [[0,0,0],[1,1,1],[0,2,2],[2,3,0],[1,2,2],[2,1,1]];
function facilityFor(current:number){
  const [p,s,c]=combinations[current-1] ?? combinations[0];
  const cards=[printVariants[p],sewingVariants[s],cuttingVariants[c],facility[3]];
  return current===4||current===6 ? [...cards,...finishing] : cards;
}
export function WrestlingFactory({current=1}:{current?:number}){return <section id="production" className="b2bFactory"><aside id="product-workshop" aria-label="Factory production and custom order inquiry"><div className="b2bHeading"><div><small>XIANTAO, CHINA · FACTORY DIRECT</small><h2>Inside our manufacturing facility</h2><p>See the actual equipment and team behind TONTON custom sportswear, from print production to final inspection.</p></div><a href="/factory" className="b2bOutline">Explore the factory →</a></div><div className="b2bFactoryGrid">{facilityFor(current).map(item=><article key={item.file}><img width="1600" height="1066" loading="lazy" decoding="async" src={'https://assets.tontongear.com/assets/factory/'+item.file+'.webp'} alt={item.alt}/><div><h3>{item.title}</h3><p>{item.copy}</p></div></article>)}</div><p style={{marginTop:24}}><a className="b2bOutline" href={"/project-builder?product=Wrestling%20Singlets&reference=TT-WS-00"+current+"&source=product-workshop"}>Discuss your custom singlet project →</a></p></aside></section>}
const process = [['Share your brief','Send team artwork, size breakdown and expected quantity.'],['Design & sample','Review artwork placement, material and fit before approval.'],['Bulk production','Confirm specifications and production schedule after sample approval.'],['QC & delivery','Inspect finished goods and confirm packing and shipment.']];
export function WrestlingWorkflow(){return <section className="b2bWorkflow" id="order-process"><small>OEM / ODM ORDER PROCESS</small><h2>From your design to bulk delivery</h2><div className="b2bProcess">{process.map(([title,copy],i)=><article key={title}><span>{String(i+1).padStart(2,'0')}</span><h3>{title}</h3><p>{copy}</p></article>)}</div><a href="#quote" className="wsbtn">Start your custom project →</a></section>}
const styles = [['black-camo','Custom Black Camo Wrestling Singlet'],['blue-pink','Custom Blue & Pink Wrestling Singlet'],['navy-camo','Custom Navy Camo Wrestling Singlet'],['american-flag','Custom American Flag Wrestling Singlet'],['neon-monster','Custom Neon Monster Wrestling Singlet'],['stealth-black','Custom Stealth Black Wrestling Singlet']];
export function RelatedWrestling({current}:{current:number}){return <section className="b2bRelated" id="related"><div className="b2bHeading"><div><small>WRESTLING SINGLET COLLECTION</small><h2>Explore more custom wrestling singlets</h2></div><a className="b2bOutline" href="/products/category/wrestling-singlets">View all styles →</a></div><div className="b2bRelatedGrid">{styles.map(([slug,name],i)=>({slug,name,i:i+1})).filter(x=>x.i!==current).reverse().slice(0,4).map(({slug,name,i})=><a key={slug} href={'/products/custom-'+slug+'-wrestling-singlet'}><img width="1086" height="1448" loading="lazy" src={'https://assets.tontongear.com/assets/wrestling/TT-WS-00'+i+'/front.webp'} alt={name}/><div><span>TT-WS-00{i}</span><h3>{name}</h3><b>View specifications →</b></div></a>)}</div></section>}

export function BuyerServices(){const services=[
 ['Free design mockup','Review team artwork and logo placement before sampling.','M12 2l9 4v6q0 6-9 10Q3 18 3 12V6z M8 11l3 3 5-5'],
 ['Custom samples','Fit, material and print review; sample terms confirmed on request.','M3 3h18v18H3z M7 8h10M7 12h10M7 16h5'],
 ['Made to order','Confirm MOQ, production schedule and packaging for your bulk order.','M2 7l10-5 10 5v11l-10 5-10-5z M2 7l10 5 10-5M12 12v11'],
 ['Worldwide shipping support','Freight options and delivery timing confirmed for your destination.','M2 5h13v12H2z M15 9h4l3 4v4h-7 M6 20a2 2 0 1 0 0-4 2 2 0 1 0 0 4 M18 20a2 2 0 1 0 0-4 2 2 0 1 0 0 4']
];return <aside aria-label="Custom order services" style={{borderTop:'1px solid #d4dce1',marginTop:24,paddingTop:20}}><h2 style={{fontSize:19,letterSpacing:'-.01em',margin:'0 0 16px'}}>Factory services for your order</h2><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))',gap:'16px 20px'}}>{services.map(([title,copy,d])=><div key={title} style={{display:'flex',gap:12,alignItems:'start'}}><svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#bd112c" strokeWidth="1.5" style={{flexShrink:0}}><path d={d}/></svg><div><strong>{title}</strong><p style={{fontSize:13,margin:'3px 0 0'}}>{copy}</p></div></div>)}</div><p style={{fontSize:13,margin:'16px 0 0'}}><a href="/service-support">Explore OEM service and support →</a></p></aside>}
