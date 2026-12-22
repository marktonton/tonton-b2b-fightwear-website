import WholesaleHero from './WholesaleHero';
import { wholesaleLandings, type WholesaleSlug } from '../lib/wholesale-landing';
import { services } from '../lib/sports';
import { serializeStructuredData } from '../lib/structured-data';
import { ORGANIZATION_ID, SITE_URL } from '../lib/site-entity';
import WholesaleConfigurator from './WholesaleConfigurator';
import './wholesale.css';

export default function WholesaleLanding({slug}:{slug:WholesaleSlug}) {
  const c=wholesaleLandings[slug],url=SITE_URL+'/sports/'+slug;
  const quote=(mode?:string)=>'/project-builder?'+new URLSearchParams({product:c.product,use:c.use,source:slug,...(mode?{mode}: {})}).toString();
  return <article className="wholesale-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeStructuredData([
      {'@context':'https://schema.org','@type':'Service',name:c.heading,description:c.intro,url,provider:{'@id':ORGANIZATION_ID},serviceType:'Custom sportswear OEM and ODM'},
      {'@context':'https://schema.org','@type':'FAQPage',mainEntity:c.faqs.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))},
      {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Home',item:SITE_URL},{'@type':'ListItem',position:2,name:'By sport',item:SITE_URL+'/sports'},{'@type':'ListItem',position:3,name:c.product,item:url}]}
    ])}}/>
    <header className="wholesale-hero"><div><p className="wholesale-kicker">TONTON / OEM &amp; ODM MANUFACTURING</p><h1>{c.heading}</h1><p>{c.intro}</p><a href="#customize" className="wholesale-cta">Customize your garment ↓</a></div><WholesaleHero slug={slug} fallback={c.styles[0].image} name={c.product}/></header>
    <section className="wholesale-facts" aria-label="TONTON manufacturing facts">{[['2004','Established'],['30+','Designers'],['200+','Employees'],['100,000 pcs','Monthly factory capacity']].map(([n,label])=><div key={label}><strong>{n}</strong><span>{label}</span></div>)}</section>
    <WholesaleConfigurator slug={slug}/>
    <section className="wholesale-wrap wholesale-spec"><h2>Technical specification &amp; sample approval</h2><table><caption>Development reference — final specification is confirmed in writing.</caption><tbody>{c.specs.map(([k,v])=><tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table><nav className="wholesale-links"><a href="/size-guide">Size Guide Center →</a><a href="/resources/custom-fightwear-sampling-moq">Sampling &amp; MOQ →</a><a href="/downloads/tonton-fabric-construction-selection-guide-v1.pdf">Download fabric &amp; construction guide (PDF) ↓</a></nav></section>
    <section className="wholesale-wrap"><h2>Choose your cooperation model</h2><div className="wholesale-grid">{services.map(s=><article key={s.name}><h3>{s.name}</h3><strong>{s.buyer}</strong><p>{s.offer}</p><a href={quote(s.name)}>{s.action} →</a></article>)}</div></section>
    <section className="wholesale-dark"><div className="wholesale-wrap"><h2>From your brief to bulk production</h2><p>Tontonsports (Shenzhen) Co., Ltd. coordinates development in Shenzhen and manufacturing at its Xiantao production base in Hubei.</p><div className="wholesale-process">{[['01-project-brief-design','Artwork & pattern'],['02-sublimation-printing','Fabric & color'],['04-smart-hanging-line','Cutting & sewing'],['03-stitching-size-inspection','Quality inspection']].map(([file,label])=><article key={file}><img src={'/assets/process/'+file+'.webp'} alt={'TONTON workshop: '+label} loading="lazy"/><h3>{label}</h3></article>)}</div><p>These photographs show our general sportswear workflow. The specific materials, processing steps and quality checks depend on your approved specification.</p><a href="/factory">Inspect the factory →</a></div></section>
    <section className="wholesale-wrap"><h2>Buyer resources</h2><nav className="wholesale-links">{c.links.map(([label,href])=><a key={href} href={href}>{label} →</a>)}<a href="/solutions/private-label-fightwear">Private label manufacturing →</a><a href="/downloads/tonton-sample-approval-checklist-v1.pdf">Sample approval checklist (PDF) ↓</a></nav></section>
    <section className="wholesale-wrap wholesale-faq"><h2>Wholesale order FAQ</h2>{c.faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</section>
    <section className="wholesale-dark"><div className="wholesale-wrap wholesale-end"><h2>Ready to develop your range?</h2><a className="wholesale-cta" href="#customize">Build your specification ↑</a><a href={quote()}>Request a quote →</a></div></section>
  </article>;
}
