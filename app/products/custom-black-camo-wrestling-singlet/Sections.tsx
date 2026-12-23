import {useState,type FormEvent} from 'react';
import white from '../../../data/catalog-white.json';
import catalog from '../../../data/products.json';
import {resolveImage} from '../../../lib/image-resolver';

export const details=[
 ['Chest artwork','The gold wordmark sits above the camo. Use this space for your club crest.',0,525,415,570],
 ['Neck binding','Check the scoop depth and binding color on your fit sample.',0,550,255,455],
 ['Camo print','Compare olive and sand tones on the printed knit, both relaxed and stretched.',0,548,670,390],
 ['Leg opening','The black band frames the thigh. Test the tension in a low stance.',0,677,1085,330],
 ['Racerback','Check shoulder clearance and the vertical name width on your smallest size.',1,544,386,474],
 ['Thigh mark','Keep the secondary logo clear of the leg band and side seam.',0,702,1023,236]
] as const;
export function Crop({index}:{index:number}){
 const [name,,side,x,y,w]=details[index];
 return <div className="wsCrop"><img loading="lazy" alt={name+' on TT-WS-001'} src={side?'/ws001/back.webp':'/ws001/front.webp'} style={{width:108600/w+'%',left:50-x*100/w+'%',top:50-y*100/w+'%'}}/></div>
}
const options=[
 ['Team colors','Send Pantone codes or a physical swatch.','M4 4h16v16H4z M4 12h16M12 4v16'],
 ['Graphics','Keep the brush pattern or supply new artwork.','M2 19L9 9l4 5 3-3 6 8z M15 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0'],
 ['Logos','Mark the chest, back and thigh positions.','M12 2l9 4v6q0 6-9 10Q3 18 3 12V6z M8 11l3 3 5-5'],
 ['Fit','Specify the cut and youth or adult size run.','M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5M3 12h18'],
 ['Fabric','Use the 88/12 blend or request a test swatch.','M3 6l9-4 9 4-9 4zM3 11l9 4 9-4M3 16l9 4 9-4'],
 ['Neck labels','Provide branding, care text and size format.','M3 4h18v16H3zM7 9h10M7 14h6'],
 ['Hang tags','Send tag dimensions and barcode requirements.','M3 3h9l10 10-9 9L3 12z M7 7h2v2H7z'],
 ['Packing','Group by athlete, size or delivery location.','M2 7l10-5 10 5v11l-10 5-10-5zM2 7l10 5 10-5M12 12v11M7 5l10 5']
];
const steps=[
 ['process/01-project-brief-design','Artwork & pattern','Review name lengths, crest size and panel boundaries before sampling.'],
 ['process/02-sublimation-printing','Digital printing','Compare the printed artwork with your approved color reference.'],
 ['factory/rotary-transfer/fabric-paper-loading','Heat transfer','Check the transferred color on the actual stretch fabric.'],
 ['factory/computerized-cutting/cad-panel-cutting','Computerized cutting','Verify the graded pattern and panel orientation for each size.'],
 ['process/04-smart-hanging-line','Sewing line','Use the approved sample to check binding, seams and leg tension.'],
 ['process/03-stitching-size-inspection','Inspection & packing','Match measurements and labels to the roster before packing.']
];
export function Banner({factory=false}){
 const url='/ws001/'+(factory?'workshop':'product')+'.webp';
 return <a className="wsBanner" href={url} target="_blank" rel="noopener"><img width="1920" height="800" loading="lazy" src={url} alt={factory?'TONTON factory-direct OEM/ODM production. Selected orders start at 10 pieces.':'TONTON black camo wrestling singlet with full sublimation and breathable stretch fabric'}/></a>
}
export function Overview(){return <>
 <Banner/>
 <section className="pair"><div className="wsFaces">{['front','back'].map(side=><img key={side} src={'/ws001/'+side+'.webp'} loading="lazy" alt={'TT-WS-001 '+side}/>)}</div>
 <div><small>01　/　TACTICAL CAMO</small><h2>One team crest. A name on every back.</h2><p>A solid black chest keeps your crest visible against the olive and sand print. The narrow racerback takes a vertical name, leaving the thigh free for a secondary mark.</p><p>For team orders, send the longest name and the smallest size together. Our designers can check the layout before you approve the sample.</p><a href="/resources/prepare-artwork-for-sublimation">Prepare your artwork →</a></div></section>
 <section className="pale" id="details"><small>02　/　DESIGN DETAILS</small><h2>Six details to review on your sample</h2><div className="wsTiles">{details.map(([title,copy],i)=><article key={title}><Crop index={i}/><h3>{title}</h3><p>{copy}</p></article>)}</div></section></>}
export function Options(){return <section id="options"><small>04　/　OEM &amp; PRIVATE LABEL</small><h2>Customize your singlet</h2><p>Choose what to change from TT-WS-001. We confirm availability, minimums and sample costs for your selection.</p><div className="wsTiles four">{options.map(([title,copy,d])=><article key={title}><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#b71934" strokeWidth="1.5"><path d={d}/></svg><h3>{title}</h3><p>{copy}</p></article>)}</div><a href="/sports/wrestling-singlets">Explore full customization →</a></section>}
export function Factory(){return <div id="production"><Banner factory/><section><small>06　/　XIANTAO FACTORY</small><h2>From approved sample to bulk order</h2><p>Selected designs start at 10 pieces. Confirm the minimum for each design and color before finalizing your roster.</p><div className="wsTiles">{steps.map(([file,title,copy])=><article key={file}><img loading="lazy" src={'/assets/'+file+'.webp'} alt={'TONTON sportswear production · '+title}/><h3>{title}</h3><p>{copy}</p></article>)}</div><a href="/factory">Tour the factory →</a></section>
 <section className="pale pair"><div><small>07　/　CUSTOMER PROJECT · UNITED STATES</small><h2>How a teamwear reorder works</h2><p>See how a U.S. customer discussed specifications and reordered rash guards and shorts. The anonymized case includes order records and buyer feedback.</p><a href="/cases/us-repeat-customer">Read the customer case →</a></div><a href="/cases/us-repeat-customer"><img loading="lazy" src="https://assets.tontongear.com/assets/cases/us-repeat-customer/case-02-reviews-redacted.png" alt="Anonymized buyer feedback on repeat rash guard and shorts orders"/></a></section></div>}
export function Related(){
 const images:Record<string,string>=white;
 return <section className="pale"><small>09　/　RELATED TEAMWEAR</small><h2>Complete the training kit</h2><div className="wsTiles four">{['tactical-digital-camo-rash-guard','spec-ops-jungle-short-sleeve-rash-guard','tactical-stripe-camo-scallop-fight-shorts','core-stealth-scallop-training-shorts'].map(id=>{
 const p=catalog.products.find(x=>x.id===id);
 return p?<a key={id} href={'/products/'+id}><img loading="lazy" src={images[id]||resolveImage(p.image)} alt={p.name}/><b>{p.name} →</b></a>:null})}</div></section>
}

export function Inquiry({total,list}:{total:number,list:string}){
 const [status,setStatus]=useState(''),[busy,setBusy]=useState(false),[done,setDone]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>){
 e.preventDefault();if(busy||done)return;
 const body=new FormData(e.currentTarget);
 const file=body.get('attachment');
 if(file&&typeof file!=='string'&&file.size>4194304){setStatus('Please choose a file under 4 MB.');return}
 if(total)body.set('quantity',String(total));
 body.set('sizes',list);body.set('entrySource','singlet-camo');body.set('referenceProduct','TT-WS-001');
 setBusy(true);setStatus('Sending…');
 try{const response=await fetch('/api/rfq',{method:'POST',body});const result=await response.json();
 if(response.ok&&result.ok&&result.reference){setDone(true);setStatus('Request received. Your reference is '+result.reference+'.')}
 else setStatus(result.message||'Please use email or WhatsApp below.')}
 catch{setStatus('Delivery could not be confirmed. Please contact us by email or WhatsApp below.')}
 finally{setBusy(false)}
 }
 return <form onSubmit={submit} className="wsForm">
 <label>Product<input readOnly name="product" value="Custom Black Camo Wrestling Singlet"/></label>
 <label>Style<input readOnly value="TT-WS-001"/></label>
 <label>Name *<input required name="name" autoComplete="name" maxLength={120}/></label>
 <label>Company or club<input name="company" autoComplete="organization" maxLength={160}/></label>
 <label>Email *<input required type="email" name="email" autoComplete="email" maxLength={254}/></label>
 <label>WhatsApp<input type="tel" name="phone" autoComplete="tel" maxLength={80}/></label>
 <label>Destination country<input name="destination" autoComplete="country-name" maxLength={160}/></label>
 <label>Order quantity * {total>0&&<a href="#sizes">Edit sizes ↑</a>}{total?<input key="auto" readOnly value={total}/>:<input key="estimate" required type="number" min="1" name="quantity" placeholder="Estimated pieces"/>}</label>
 <label className="wide">Artwork · PNG, JPG, WebP, PDF or AI up to 4 MB<input type="file" name="attachment" accept=".jpg,.jpeg,.png,.webp,.pdf,.ai"/></label>
 <label className="wide">Project requirements<textarea name="notes" maxLength={4000} rows={4} placeholder="Sample request, team colors, logo positions and target delivery date"/></label>
 <button type="submit" disabled={busy||done}>{done?'Request received':busy?'Sending…':'Request a free quote →'}</button><strong role="status">{status}</strong>
 </form>
}
