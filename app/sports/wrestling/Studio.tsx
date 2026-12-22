'use client';
import {useState} from 'react';
import s from './singlet.module.css';

const looks = ['Blue / lime', 'Tonal black'];
const views = ['Front','Angle','Back'];
const cuts = ['High-cut singlet','Low-cut singlet','To be discussed'];
const brands = ['Full sublimation artwork','Logo placement only','Private label and packaging'];
const edges = ['Contrast binding','Matching binding','To be discussed'];
function Options({label, choices, value, change}:{label:string; choices:string[];value:number;change:(i:number)=>void}){
  return <fieldset><legend>{label}</legend><div className={s.options}>{choices.map((x,i)=>
    <button type="button" key={x} aria-pressed={i===value} onClick={()=>change(i)}>{choices===looks && <i style={{background:i?'#16181a':'linear-gradient(135deg,#152f64 60%,#9fd333 60%)'}}/>}{x}</button>)}</div></fieldset>
}
export default function Studio(){
 const [style,setStyle]=useState(0),[view,setView]=useState(0),[cut,setCut]=useState(2),[brand,setBrand]=useState(0),[edge,setEdge]=useState(0);
 const [roster,setRoster]=useState(['','']);
 const total=roster.reduce((n,x)=>n+Number(x),0);
 const prefix=style?'black':'print';
 const params=new URLSearchParams({source:'singlet-studio',product:'Wrestling Singlets',use:brand===2?'Retail / private label':'Wrestling',reference:'Singlet — '+looks[style]+' / '+edges[edge],cut:cuts[cut],branding:brands[brand],adult:roster[0],youth:roster[1]});
 return <section className={s.wrap} id="customize">
   <p className={s.tag}>01 &nbsp; / &nbsp; Customization</p>
   <h2>Build your singlet</h2>
   <div className={s.grid}>
    <div className={s.gallery}>
      <img width="990" height="1238" alt={looks[style]+' wrestling singlet, '+views[view]+' view'} src={'/wrestling/'+prefix+'-'+views[view].toLowerCase()+'.webp'}/>
      <div className={s.views}>{views.map((x,i)=><button key={x} type="button" aria-pressed={i===view} onClick={()=>setView(i)}><img src={'/wrestling/'+prefix+'-'+x.toLowerCase()+'.webp'} alt=""/>{x}</button>)}</div>
      <p>Design references only. Your cut, trim and artwork will be shown on a separate proof.</p>
    </div>
    <div className={s.panel}>
     <Options label="01  /  Design reference" choices={looks} value={style} change={i=>{setStyle(i);setBrand(i);setEdge(i)}}/>
     <Options label="02  /  Neckline & armholes" choices={cuts} value={cut} change={setCut}/>
     <Options label="03  /  Trim" choices={edges} value={edge} change={setEdge}/>
     <Options label="04  /  Branding" choices={brands} value={brand} change={setBrand}/>
     <fieldset><legend>05 &nbsp; / &nbsp; Team quantities</legend>
      <div className={s.counts}>{['Adult','Youth'].map((x,i)=><label key={x}>{x}<input type="text" inputMode="numeric" maxLength={5} placeholder="0" value={roster[i]} onChange={e=>{const v=e.target.value;if(/^\d{0,5}$/.test(v))setRoster(roster.map((r,j)=>j===i?v:r))}}/></label>)}
      <strong aria-live="polite">{total?total+' pcs':'TBC'}</strong></div>
     </fieldset>
     <a data-sport-quote className={s.cta} href={'/project-builder?'+params}>Continue to quote <span>→</span></a>
     <p>Attach a team crest or tech pack on the next page. Confirm the minimum per design and color before placing your order.</p>
    </div>
   </div>
 </section>
}
