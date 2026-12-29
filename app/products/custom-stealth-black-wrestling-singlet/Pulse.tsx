'use client';
import {WrestlingFactory,WrestlingWorkflow,RelatedWrestling,BuyerServices} from '../../../components/WrestlingB2B';
import {Overview,Options,Inquiry} from './Sections';
import {useState,useRef} from 'react';
const data=[['YXS','25.5-26','23.5-24','27-28','23.5',''],['YS','26-27','24-25.5','28-29.5','24.5','40-60'],['YM','27-29.5','25.5-27','29.5-31.5','25.5','60-75'],['YL','29.5-32','27-28','31.5-33.5','26.5','75-90'],['AXS','32-35','28-29','33.5-35','27.5','90-110'],['AS','35-37.5','29-32','35-37.5','29.5','110-130'],['AM','37.5-41','32-35','37.5-41','30.5','130-155'],['AL','41-44','35-38','41-44','31.5','155-185'],['AXL','44-48.5','38-43','44-47','33','185-225'],['A2XL','48.5-53.5','43-47.5','47-50.5','34','225-275'],['A3XL','53.5-58','47.5-52.5','50.5-53.5','35','275+']];
export default function Pulse(){
 const [q,setQ]=useState<number[]>(()=>data.map(()=>0));
 const [slide,select]=useState(0), [metric,setMetric]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const base='https://assets.tontongear.com/assets/wrestling/TT-WS-006/';
 const labels=['Front','Back','Fit front','Alternate front','Size chart'];
 const media=(i:number)=>i!==4?<img width="1086" height="1448" src={base+['front','back','model-front','alternate-front'][i]+'.webp'} alt={['TONTON custom stealth black wrestling singlet front with charcoal brushstroke print','Rear racerback view with vertical team logo','Men’s black wrestling singlet on model, front compression fit','Alternate front view of black sublimated wrestling singlet'][i]}/>:
 <svg viewBox="0 0 1086 1448" role="img" aria-label="TONTON SPORTS TD-1100 singlet measurement guide and size chart in inches and pounds" fontFamily="Arial,sans-serif" fontSize="16" fontWeight="400" fill="#141414">
 <rect width="1086" height="1448" fill="white"/><rect x="8" y="9" width="1070" height="1432" fill="none" stroke="#bcbcbc" strokeWidth="2"/>
 <text x="31" y="59" fontSize="34" fontWeight="900">SIZING</text><text x="31" y="88" fontSize="24">Mens Singlet</text>
 <text x="757" y="55" fontSize="27" fill="#102e4c" fontWeight="bold">TONTON SPORTS</text>
 {[[1032,45,1],[456,307,.52]].map(([x,y,s])=><g key={x} transform={'translate('+x+' '+y+') scale('+s+')'} stroke="#101010" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">{[0,120,240].map(r=><path key={r} transform={'rotate('+r+')'} d="M-18 -20L0 -10L18 -20M-22 -15L0 -2L22 -15"/>)}</g>)}
 <g stroke="#888" strokeWidth="2.5" fill="none">
 <path d="M362 723V654Q365 562 383 451L387 346Q424 325 421 135L455 124Q508 350 560 124L594 135Q590 325 629 346L632 451Q652 562 653 654V723H539Q536 628 507 628Q478 628 475 723Z"/>
 <path fill="#999" d="M446 127L456 124Q508 340 559 124L570 127Q556 298 508 298Q460 298 446 127M420 135L428 132Q440 319 384 350V339Q419 319 420 135M594 135L586 132Q574 319 630 350V339Q595 319 594 135"/>
 <path d="M464 723Q469 613 507 613Q545 613 550 723"/></g>
 <g stroke="#172734" strokeWidth="2" fill="none"><path d="M482 122H534M483 723H534M572 354V383H975M454 457V486H59M566 590V618H977"/>
 {[[388,354,626],[388,457,626],[372,590,644],[132,-508,713]].map(([x,y,z])=><g key={y} transform={y<0?'rotate(90)':undefined}><path strokeDasharray="6 4" d={'M'+x+' '+y+'H'+z}/><path fill="#263948" d={'M'+x+' '+y+'l15 -6 -3 6 3 6Z M'+z+' '+y+'l-15 -6 3 6 -3 6Z'}/></g>)}
 {[[572,354],[454,457],[566,590]].map(([x,y])=><circle key={x} cx={x} cy={y} r="4" fill="#263948"/>)}</g>
 <text x="707" y="128" fontSize="24" fontWeight="bold">Mens Singlet</text>
 {['88% Micro Poly / 12% Spandex Performance fabric','Durable, lightweight 4-way stretch technical fabric','responds to your movements','Reinforced stitching for durability and performance','Moisture wicking','Compression fit, secure feel around thighs','','TD-1100'].map((line,i)=><text key={i} x="707" y={164+i*18} fontSize="15">{line}</text>)}
 {([ [740,418,'Chest','Measure around the fullest part of','your chest, keeping the measuring','tape horizontal'],[60,521,'Waist','Measure around the narrowest part','of your waist, keeping the measuring','tape horizontal'],[760,644,'Hips','Measure the fullest part of hips,','keeping the tape horizontal'],[367,754,'Length','Measure down from the top of your shoulder','straight down your torso to the hem'] ] as const).map(([x,y,title,...lines])=><g key={title}><text x={x} y={y} fontSize="19" fontWeight="bold">{title}</text>{lines.map((line,i)=><text key={i} x={x} y={y+20+i*19}>{line}</text>)}</g>)}
 <rect x="96" y="846" width="830" height="78" fill="#484f56"/><text fill="white" x="115" y="895" fontSize="23" fontWeight="bold">Size Chart</text>
 <rect x="96" y="924" width="830" height="13" fill="#cacaca"/>
 {[['Size','Chest','Waist','Hips','Length','Approx Weight'],...data].map((row,j)=><g key={j} transform={'translate(0 '+(j?974+(j-1)*35.45:937)+')'}>
 <rect x="96" width="830" height={j?35.5:37} fill={j?j%2?'white':'#f5f5f5':'#2d4153'}/>
 {row.map((v,k)=><text key={k} x={[115,251,390,530,665,806][k]} y="24" fontSize={j?16:17} fill={j?'#141414':'white'}>{!j||!k?v:k!==5?v.replace('-',' - '):!v?'40 lbs -':v==='275+'?'275 lbs +':v.replace('-',' - ')+' lbs'}</text>)}</g>)}
 {[231,369,507,645,784].map(x=><path key={x} d={'M'+x+' 974V1364'} stroke="#888"/>)}
 <rect x="96" y="1364" width="830" height="44" fill="#211d1e"/><text x="115" y="1390" fill="white" fontStyle="italic">Please allow for a tolerance of + or - 1 inch</text>
 </svg>;
 const total=q.reduce((a,b)=>a+b,0);
 const list=q.map((v,i)=>v?data[i][0]+' × '+v:'').filter(Boolean).join(', ');
 const message=encodeURIComponent('Please quote TT-WS-006 stealth black wrestling singlets. '+(total?total+' pcs, '+list:'Quantity to confirm.')+' Please include MOQ, sampling and bulk lead time.');
 return <div id="ws006"><style>{`#ws006 *{box-sizing:border-box}#ws006{margin:0;color:#111d26;font:16px/1.55 Arial,sans-serif}#ws006 a{color:inherit;text-underline-offset:4px}#ws006 section,#ws006 footer,#ws006 .stats{padding:clamp(28px,5vw,76px) max(5vw, (100vw - 1210px)/2)}#ws006 footer,#ws006 .dark,#ws006 .stats{background:#101c26;color:white}#ws006 .bar,#ws006 nav{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap}#ws006 header{padding-block:15px}#ws006 header b{font:bold italic 28px Arial;letter-spacing:-2px;border-left:6px solid #e31a38;padding-left:5px}#ws006 header a,#ws006 footer a{font-size:14px}#ws006 header b a{font:inherit;text-decoration:none}#ws006 .wsbtn,#ws006 button{display:inline-block;padding:14px 21px;background:#ce1230;color:white;font:bold 14px Arial;text-decoration:none;border:1px solid transparent;cursor:pointer}#ws006 button{background:white;color:#142431;border-color:#bcc4ca}#ws006 button[aria-pressed=true]{background:#12212c;color:white}#ws006 .pair,#ws006 .grid{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:5%}#ws006 .grid{gap:30px;align-items:start}#ws006 .hero{padding-top:32px}#ws006 .hero img{max-height:680px;object-fit:contain;background:white}#ws006 img{width:100%;display:block}#ws006 h1,#ws006 h2,#ws006 h3{letter-spacing:-.05em;line-height:1.04;margin:16px 0}#ws006 h1{font-size:clamp(38px,4.5vw,68px)}#ws006 h2{font-size:clamp(32px,3.3vw,50px)}#ws006 h3{font-size:23px}#ws006 small{font:bold 12px Arial;letter-spacing:1.5px}#ws006 small:before{content:'';display:inline-block;width:28px;border-top:3px solid #da1533;margin:0 9px 3px 0}#ws006 p{max-width:740px;color:#445460}#ws006 .dark p,#ws006 footer p{color:#d3dce1}#ws006 nav{margin:12px 0;justify-content:flex-start}#ws006 dl{display:grid;grid-template-columns:34% 66%;font-size:15px;margin:23px 0}#ws006 dt,#ws006 dd,#ws006 details{margin:0;padding:11px 0;border-top:1px solid #ccd4da}#ws006 dt,#ws006 summary{font-weight:bold}#ws006 summary{cursor:pointer}#ws006 .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding-block:32px}#ws006 .stats b{display:block;font-size:clamp(26px,3.2vw,48px);line-height:1.2;letter-spacing:-.04em}#ws006 .stats div{border-left:2px solid #dc1837;padding-left:14px;font-size:14px}#ws006 .pale{background:#f1f4f5}#ws006 figure{margin:0}#ws006 figcaption{font-size:13px;margin-top:9px}#ws006 .scroll{overflow:auto}#ws006 table{border-collapse:collapse;width:100%;white-space:nowrap;text-align:left}#ws006 td,#ws006 th{padding:10px 13px}#ws006 thead{background:#152733;color:white}#ws006 tbody tr:nth-child(even){background:#eff3f5}#ws006 em{color:#ae1327;font-style:normal}#ws006 input{width:72px;padding:7px;font:inherit;border:1px solid #a8b4bb}#ws006 .bar{margin:18px 0}#ws006 #total{font-size:24px}#ws006 dialog{padding:0;border:0;width:min(95vw,780px)}#ws006 dialog button{position:sticky;top:0;float:right}#ws006 dialog::backdrop{background:#081722da}#ws006 .zoom{padding:0;border:0;width:100%;cursor:zoom-in}#ws006 .zoom img{height:auto}#ws006 footer{padding-block:45px}#ws006 .dark a{color:white}@media(max-width:780px){#ws006 .pair,#ws006 .grid{grid-template-columns:1fr;gap:24px}#ws006 .stats{grid-template-columns:1fr 1fr}#ws006 header nav{display:none}#ws006{font-size:15px}#ws006 .hero img{max-height:440px}#ws006 .hero{padding-top:15px}#ws006 td,#ws006 th{padding:9px}#ws006 button,#ws006 .wsbtn{padding:12px 14px}#ws006 .bar{gap:10px}}
#ws006 .pair>*{min-width:0}#ws006 .zoom img{height:auto;max-width:100%}#ws006 dialog{margin:auto}#ws006 section{scroll-margin-top:110px}#ws006 .dark h2,#ws006 .dark h3{color:white}
#ws006{background:#fff;color:#101c26;color-scheme:light;display:flow-root}
#ws006 .hero{background:#fff;color:#101c26;grid-template-columns:1.18fr 1fr;gap:4%;align-items:center}
#ws006 .hero h1{font-size:clamp(36px,3.35vw,54px);color:#101c26}
#ws006 .hero p,#ws006 .hero dd{color:#304354}
#ws006 .hero dt,#ws006 .hero small{color:#111d26}
#ws006 .gallery{display:grid;grid-template-columns:16% 81%;gap:3%}
#ws006 .rail button{display:block;width:100%;padding:0;margin-bottom:10px;font-size:12px}
#ws006 .rail span{display:block;padding:7px 0}
#ws006 .rail button[aria-pressed=true]{border-color:#101c26}
#ws006 .gallery img,#ws006 .gallery svg,#ws006 dialog svg{display:block;width:100%;height:auto;max-height:none;aspect-ratio:3/4}
#ws006 .stage{position:relative;align-self:start;border:1px solid #e3e6e9;line-height:0}
#ws006 .stage>button:not(.zoom),#ws006 .zoom span{position:absolute;top:50%;transform:translateY(-50%);left:1%;background:#ffffffe6;color:#101c26;border:0;border-radius:50%;width:40px;height:40px;padding:0;font:22px/40px Arial}
#ws006 .stage>button:last-child,#ws006 .zoom span{left:auto;right:1%}
#ws006 .zoom span{top:10px;transform:none}
#ws006 .artwork h2,#ws006 #quote h2{font-style:italic;text-transform:uppercase}
#ws006 .artwork ul{padding-left:20px;font-weight:bold;font-style:italic}
#ws006 .artwork li{margin:18px 0;padding-left:6px}
#ws006 .artwork li::marker{color:#ce1230}
#ws006 .artwork img{aspect-ratio:4/3;object-fit:cover}
#ws006 #quote{max-width:1210px;margin:0 auto 5vw;text-align:center;padding:5% 4%;background:linear-gradient(#06111dcc,#06111ddd),url(https://assets.tontongear.com/assets/factory/intelligent-sewing/sewing-line-aisle.webp) center/cover,#101c26}
#ws006 #quote p{margin:12px auto;color:white}
#ws006 #quote nav{justify-content:center;margin-top:28px}
#ws006 #quote .wsbtn{background:white;color:#101c26;border-radius:40px}
#ws006 .pale article img{width:100%;aspect-ratio:3/2;object-fit:cover}
#ws006 dialog{background:#fff;color:#101c26}
#ws006 dialog img{object-fit:contain;max-height:81vh}
#ws006 .wsbtn{background:#bd112c;color:white}
@media(max-width:900px){#ws006 .hero{grid-template-columns:1fr;gap:20px}#ws006 .gallery{max-width:610px;margin:auto}}
@media(max-width:600px){#ws006 .gallery{display:flex;flex-direction:column;gap:10px}#ws006 .stage{width:100%;order:-1}#ws006 .rail{display:flex;gap:10px}#ws006 .rail button{width:22%;margin:0}#ws006 #quote{padding:40px 6%}}
#ws006 .stage.sizing{padding-bottom:44px}
#ws006 .stage.sizing>button:not(.zoom),#ws006 .sizing .zoom span{top:auto;bottom:2px;transform:none;background:#edf1f4}
#ws006 .sizing .zoom span{right:calc(50% - 20px)}
#ws006 dialog:has(svg){width:min(96vw,1086px)}
#ws006 dialog:has(svg) button{float:none;display:block;margin-left:auto}

#ws006 .wsTiles,#ws006 .wsFaces,#ws006 .wsForm{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin:28px 0}
#ws006 .wsTiles.four{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
#ws006 .wsTiles.four>*{background:white;border:1px solid #d9e0e5;padding:20px}
#ws006 .wsTiles.four a img{object-fit:contain;aspect-ratio:4/5;margin-bottom:12px}
#ws006 .wsTiles h3{font-size:21px;letter-spacing:-.025em;margin:14px 0 6px}
#ws006 .wsTiles p{margin:0;font-size:15px}
#ws006 .wsTiles article>img{aspect-ratio:3/2;object-fit:cover}
#ws006 .wsFaces,#ws006 .wsForm{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
#ws006 .wsBanner{display:block;background:#101c26}
#ws006 .wsBanner img{height:auto;aspect-ratio:12/5;object-fit:contain}
#ws006 .wsCrop{position:relative;aspect-ratio:4/3;overflow:hidden}
#ws006 .wsCrop img{position:absolute;height:auto;max-width:none;max-height:none;aspect-ratio:3/4}
#ws006 .wsJump{background:white;border-block:1px solid #d8dfe5;padding:16px 5%;margin:0;justify-content:center;gap:clamp(12px,3vw,50px);font:bold 14px Arial}
#ws006 .wsJump a:hover{color:#b61832}
#ws006 #production{scroll-margin-top:110px}
#ws006 .wsForm{padding:clamp(16px,4vw,40px);background:white;color:#10202c;text-align:left;max-width:850px;margin:26px auto;gap:16px}
#ws006 .wsForm label{font:bold 14px Arial;min-width:0}
#ws006 .wsForm input,#ws006 .wsForm textarea{display:block;width:100%;margin-top:8px;font:16px Arial;border:1px solid #b6c2cb;background:#fff;color:#14222b;padding:12px;border-radius:0}
#ws006 .wsForm input:read-only:not([type=file]){background:#edf2f4}
#ws006 .wsForm .wide{grid-column:1/-1}
#ws006 .wsForm button{background:#bd112c;color:white;border:0}
#ws006 .wsForm button:disabled{background:#354b57}
#ws006 .wsForm a{color:#ac1329}
#ws006 .wsForm strong{align-self:center}
#ws006 .rail{max-height:clamp(400px,48vw,680px);overflow:auto}
#ws006 .gallery .wsCrop,#ws006 dialog .wsCrop{aspect-ratio:3/4;width:100%}
#ws006 dialog .wsCrop{max-width:58vh;margin:auto}
#ws006 .rail .wsCrop img,#ws006 .stage .wsCrop img,#ws006 dialog .wsCrop img{height:auto;max-height:none;max-width:none;object-fit:fill}
@media(max-width:850px){#ws006 .wsTiles,#ws006 .wsTiles.four{grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}}
@media(max-width:600px){#ws006 .wsForm,#ws006 .wsTiles{grid-template-columns:1fr}#ws006 .wsTiles.four>*{padding:12px}#ws006 .rail button{flex:0 0 19%}#ws006 .wsTiles h3{font-size:18px}#ws006 .wsTiles.four{gap:8px}#ws006 .wsJump{justify-content:flex-start}#ws006 .wsForm{margin:18px 0}}

#ws006 .hero{grid-template-columns:minmax(0,.88fr) minmax(0,1.12fr);align-items:start;gap:5%;padding-block:clamp(28px,4vw,56px)}
#ws006 .hero h1{font-size:clamp(32px,3vw,50px);line-height:1.12;letter-spacing:-.035em}
#ws006 .hero .b2bQuote{background:#f0f3f5;border-left:4px solid #be1830;padding:18px 20px;margin:20px 0}
#ws006 .hero .b2bQuote strong{font-size:21px;display:block}
#ws006 .hero .b2bQuote p{font-size:14px;margin:4px 0 0}
#ws006 .hero dl{margin:18px 0}
#ws006 .hero dt,#ws006 .hero dd{padding:9px 0}
#ws006 .hero .b2bActions{gap:10px}
#ws006 .b2bOutline{display:inline-block;border:1px solid #101c26;text-decoration:none;padding:12px 16px;font-weight:bold;font-size:14px;white-space:nowrap}
#ws006 .b2bHeading{display:flex;align-items:end;justify-content:space-between;gap:24px;margin-bottom:26px}
#ws006 .b2bHeading h2{margin-bottom:8px}
#ws006 .b2bFactory{background:#edf1f3}
#ws006 .b2bFactoryGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
#ws006 .b2bFactoryGrid article{background:#fff;border:1px solid #d4dce1;min-width:0}
#ws006 .b2bFactoryGrid img{width:100%;height:auto;aspect-ratio:3/2;object-fit:contain;background:#111d26}
#ws006 .b2bFactoryGrid article>div{padding:18px 22px 22px}
#ws006 .b2bFactoryGrid h3,#ws006 .b2bProcess h3,#ws006 .b2bRelated h3{font-size:20px;line-height:1.2;letter-spacing:-.015em;margin:0 0 8px}
#ws006 .b2bFactoryGrid p,#ws006 .b2bProcess p{font-size:15px;margin:0}
#ws006 .b2bProcess{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin:24px 0}
#ws006 .b2bProcess article{border-top:2px solid #b71934;padding-top:16px}
#ws006 .b2bProcess span{font-size:24px;font-weight:bold;color:#b71934;display:block;margin-bottom:12px}
#ws006 .b2bRelated{background:#f0f3f5}
#ws006 .b2bRelatedGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
#ws006 .b2bRelatedGrid a{background:white;border:1px solid #d9e0e5;text-decoration:none;display:flex;flex-direction:column}
#ws006 .b2bRelatedGrid img{aspect-ratio:3/4;width:100%;height:auto;object-fit:contain}
#ws006 .b2bRelatedGrid a>div{padding:14px;display:flex;flex-direction:column;flex:1}
#ws006 .b2bRelatedGrid span{font-size:12px;color:#566371;margin-bottom:8px}
#ws006 .b2bRelatedGrid h3{font-size:17px;margin-bottom:12px}
#ws006 .b2bRelatedGrid b{font-size:13px;color:#b71934;margin-top:auto}
#ws006 .b2bTechnical{background:#fff;display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:start}
#ws006 .b2bTechnical dl{margin:0;grid-template-columns:40% 60%}
#ws006 .b2bTechnical h2{font-size:clamp(28px,3vw,44px)}
@media(max-width:900px){#ws006 .hero{grid-template-columns:1fr}#ws006 .b2bProcess,#ws006 .b2bRelatedGrid{grid-template-columns:repeat(2,minmax(0,1fr))}#ws006 .b2bHeading{align-items:start;flex-direction:column;gap:12px}#ws006 .b2bTechnical{grid-template-columns:1fr}}
@media(max-width:600px){#ws006 .b2bFactoryGrid{grid-template-columns:1fr}#ws006 .b2bRelatedGrid{gap:10px}#ws006 .b2bRelatedGrid h3{font-size:15px}#ws006 .b2bFactoryGrid article>div{padding:16px}#ws006 .b2bProcess{gap:16px}}
`}</style>
<nav aria-label="Breadcrumb" style={{margin:'22px max(5vw, (100vw - 1210px)/2) 0',fontSize:14}}><a href="/products">All Products</a> / <a href="/products/category/wrestling-singlets">Wrestling Singlets</a> / <span aria-current="page">TT-WS-006</span></nav>
<section id="overview" className="pair hero"><div><div className="gallery">
 <div className="rail">{labels.map((label,i)=><button key={label} aria-pressed={slide===i} onClick={()=>select(i)}>{media(i)}<span>{label}</span></button>)}</div>
 <div className={slide===4?'stage sizing':'stage'}><button className="zoom" aria-label={'Enlarge '+labels[slide]} onClick={()=>dialog.current?.showModal()}>{media(slide)}<span>＋</span></button>
 <button aria-label="Previous image" onClick={()=>select((slide+labels.length-1)%labels.length)}>←</button><button aria-label="Next image" onClick={()=>select((slide+1)%labels.length)}>→</button></div></div><nav><a href="#sizes">Size chart ↓</a><a href="#quote">Request a quote ↓</a></nav></div>
<div><small>FACTORY DIRECT · OEM / ODM　 /　 TT-WS-006</small><h1>Custom Stealth Black Wrestling Singlet</h1><p>A low-contrast charcoal brushstroke pattern on a black compression singlet gives clubs and private-label brands a clean competition look. Customize the chest logo, vertical racerback wordmark and thigh mark for your team.</p>
<div className="b2bQuote"><strong>MOQ from 10 pieces*</strong><p>For teams, clubs, brands and distributors. *Final minimum varies by design, color and material.</p></div><dl><dt>Fabric</dt><dd>88% micro polyester / 12% spandex · Four-way stretch · Moisture-wicking and quick-drying</dd><dt>Fit</dt><dd>Compression · Youth YXS–YL and adult AXS–A3XL (men’s chart)</dd><dt>Construction</dt><dd>Reinforced flatlock stitching and close-fitting leg openings</dd><dt>Decoration</dt><dd>Full sublimation · Custom colors and logos</dd><dt>Private label</dt><dd>Custom logos, team names, labels and packaging</dd><dt>Production</dt><dd>Xiantao, China · Sampling and bulk manufacturing</dd></dl>
<nav className="b2bActions"><a className="wsbtn" href="#quote">REQUEST FACTORY QUOTE →</a><a className="b2bOutline" href="#quote">Request a custom sample</a><a href="#sizes">Plan team quantities ↓</a></nav><BuyerServices/></div></section><dialog ref={dialog}><button onClick={()=>dialog.current?.close()}>Close ×</button>{media(slide)}</dialog>
<nav className="wsJump" aria-label="Product sections">{[['overview','Overview'],['options','Customization'],['technical','Specifications'],['production','Factory'],['order-process','Order process'],['sizes','Size guide'],['related','More styles'],['faq','FAQ'],['quote','Inquiry']].map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</nav>
<div className="stats"><div><b>2004</b>Established</div><div><b>30+</b>Designers</div><div><b>200+</b>Employees</div><div><b>100,000</b>Pieces/month · Factory-wide capacity</div></div>
<Options/><Overview/><WrestlingFactory current={6}/><WrestlingWorkflow/>
<section id="sizes"><small>TEAM ORDER SIZE BREAKDOWN</small><h2>Build your size breakdown</h2><p>Measure around the fullest chest and hips and the narrowest waist. Keep the tape level. Measure length from the top of the shoulder to the hem. Use weight as a secondary guide.</p><div className="bar"><div><button aria-pressed={!metric} onClick={()=>setMetric(false)}>Inches / lb</button><button aria-pressed={metric} onClick={()=>setMetric(true)}>CM / kg</button></div><strong aria-live="polite">{total} pcs</strong></div>
<div className="scroll"><table><thead><tr><th>Size</th><th>Qty</th><th>Chest</th><th>Waist</th><th>Hips</th><th>Length</th><th>Approx. weight</th></tr></thead><tbody>{data.map(([size,...cells],i)=><tr key={size}><th scope="row">{size}</th><td><input type="number" min="0" max="99999" aria-label={size+' quantity'} value={q[i]||''} placeholder="0" onChange={e=>{const n=Math.min(99999,Math.max(0,Math.floor(Number(e.target.value)||0)));setQ(prev=>prev.map((a,j)=>j===i?n:a))}}/></td>{cells.map((v,j)=><td key={j}>{v?v.replace(/[0-9.]+/g,n=>metric?String(Math.round(Number(n)*(j===4?0.45359237:2.54)*10)/10):n).replace('-','–'):<em>Confirm</em>}</td>)}</tr>)}</tbody></table></div>
<p>Men’s singlet chart · TD-1100 reference only. Confirm the fit and measurements for this style before ordering. Allow ±1 inch (2.54 cm). <em>Confirm YXS weight with the factory before ordering.</em> Metric values are rounded.</p><a href="#quote" className="wsbtn">Use this breakdown for a quote ↓</a></section>
<RelatedWrestling current={6}/><section id="faq" className="grid"><div><small>PROCUREMENT</small><h2>Team order FAQ</h2><a href="/sports/wrestling-singlets">Explore team customization →</a></div><div>
<h3>Fit &amp; artwork</h3>
<details><summary>How do we check whether the legs ride up?</summary><p>Try a low stance and a full shot in the sample. Mark any movement at the hem before approving the leg opening.</p></details>
<details><summary>Can we check coverage under stretch?</summary><p>Request a printed swatch and check it under tension in bright light. Confirm coverage in the fitted sample as well.</p></details>
<details><summary>Can every athlete have a different name?</summary><p>Send a roster with exact spellings and sizes. Check the longest name against the narrowest racerback before printing.</p></details>
<details><summary>Can we add private labels?</summary><p>Include your neck label, care text and packing requirements in the brief so we can price them separately.</p></details>
<h3>Samples &amp; bulk orders</h3>
<details><summary>What is the minimum order?</summary><p>Selected orders start at 10 pieces. The final minimum depends on the fabric, cut and quantity per design and color.</p></details>
<details><summary>When could our team receive the order?</summary><p>Share your event date, delivery country and size breakdown. Ask for separate estimates for sampling, production after approval and transit.</p></details>
<details><summary>What should we check before shipment?</summary><p>Compare measurements, seam finish and artwork with your approved sample. Verify names, sizes and packing groups against the final roster.</p></details>
<details><summary>Can we mix youth and adult sizes?</summary><p>Send both size runs and quantities per color. We will confirm the minimum for each pattern and whether separate fit samples are needed.</p></details>
<details><summary>How do we approve a sample?</summary><p>Send your event date, destination and artwork. Ask for sample costs and timing separately from the production quote. Approve the physical fit, print and labels before bulk cutting.</p></details>
<details><summary>How do we reorder for new athletes?</summary><p>Reference the approved artwork revision and size chart. Flag new names, sizes and any sponsor changes so we can confirm the reorder minimum.</p></details></div></section>
<section className="dark" id="quote"><small>TT-WS-006　 /　 OEM &amp; ODM</small><h2>Get a factory quote</h2><p>{total?total+' pcs · '+list:'Add quantities above or send an estimated order size.'}</p><p>Include your club or brand, colors, destination and delivery date. Attach your logo if available. The email and WhatsApp drafts include your selected quantities.</p><Inquiry total={total} list={list}/><nav><a className="wsbtn" href={'mailto:gary@tontonsportswear.com?subject=TT-WS-006%20Team%20Quote&body='+message}>Request pricing by email →</a><a href={'https://wa.me/8617722438678?text='+message}>WhatsApp</a><a href="/project-builder?product=Wrestling%20Singlets&reference=TT-WS-006&source=singlet-stealth-black">Open project form →</a></nav></section>
</div>
}