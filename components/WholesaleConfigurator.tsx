'use client';
import {useState} from 'react';
import {wholesaleLandings, type WholesaleSlug} from '../lib/wholesale-landing';
export default function WholesaleConfigurator({slug}:{slug:WholesaleSlug}) {
  const c=wholesaleLandings[slug];
  const [style,setStyle]=useState(0), [material,setMaterial]=useState<string>(c.options[0]), [branding,setBranding]=useState('Full sublimation artwork'), [quantity,setQuantity]=useState('');
  const chosen=c.styles[style];
  const href='/project-builder?'+new URLSearchParams({source:'wholesale-studio',product:c.product,use:c.use,reference:chosen.id,cut:chosen.name,material,branding,quantity}).toString();
  return <section id="customize" className="wholesale-wrap"><h2>Build your {slug==='compression-shirts'?'compression shirt':'Muay Thai shorts'}</h2><div className="wholesale-config">
    <figure><img src={chosen.image} alt={c.product+' product reference'} width={800} height={800}/><figcaption>{slug==='muay-thai-shorts'?'Views of the same navy reference; alternative cuts are developed separately.':'Product reference only; requested changes appear on a separate proof.'} <a href={'/products/'+chosen.id}>View product details →</a></figcaption></figure>
    <div className="wholesale-fields">
      <fieldset><legend>Style / fit direction</legend>{c.styles.map((item,i)=><button type="button" key={item.name} aria-pressed={i===style} onClick={()=>setStyle(i)}>{item.name}</button>)}</fieldset>
      <fieldset><legend>Fabric direction</legend>{c.options.map(option=><button type="button" key={option} aria-pressed={material===option} onClick={()=>setMaterial(option)}>{option}</button>)}</fieldset>
      <fieldset><legend>Branding</legend>{['Full sublimation artwork','Logo placement only','Private label and packaging'].map(option=><button type="button" key={option} aria-pressed={branding===option} onClick={()=>setBranding(option)}>{option}</button>)}</fieldset>
      <label htmlFor="wholesale-qty">Estimated total quantity (optional)</label><input id="wholesale-qty" type="number" min="1" max="99999" step="1" value={quantity} onChange={e=>setQuantity(e.target.value)} placeholder="e.g. 100"/>
      <a className="wholesale-cta" href={href}>Continue to quote →</a><p>Specify size breakdown, artwork, destination and target date in the next step. We confirm the applicable minimum and price.</p>
    </div>
  </div></section>;
}
