import { services } from '../lib/sports';

const facts = [
  ['20+', 'YEARS', 'Manufacturing Experience', 'M4 11h32M9 4v6m22-6v6M5 7h30v28H5ZM12 23l6 6 11-12'],
  ['30+', 'DESIGNERS', 'In-House Design Team', 'M6 34l4-13L28 3l9 9-18 18ZM23 8l9 9M10 21l9 9M23 34h13'],
  ['200+', 'EMPLOYEES', 'Production Team', 'M14 13a6 6 0 1 0 12 0 6 6 0 1 0-12 0M9 34v-3a11 10 0 0 1 22 0v3ZM8 19a5 5 0 1 1 2-9M32 19a5 5 0 1 0-2-9M2 32v-4q0-5 6-5M38 32v-4q0-5-6-5'],
  ['100,000', 'PCS', 'Monthly Capacity', 'M4 12l16-9 16 9v16l-16 9-16-9ZM4 12l16 9 16-9M20 21v16M12 8l16 9v7'],
];

export function FactoryFigures() {
  return <section className="tt-figures" aria-label="TONTON manufacturing capacity">{facts.map(([number,unit,label,path]) =>
    <div key={unit}><svg viewBox="0 0 40 40" fill="none" stroke="#cf162a" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={path}/></svg>
    <div><strong>{number} <small>{unit}</small></strong><span>{label}</span></div></div>)}</section>;
}

export function Cooperation() {
  return <section id="cooperation" className="tt-block"><p className="tt-label">CUSTOMIZATION SERVICES</p>
    <h2>How would you like to work with us?</h2>
    <div className="tt-modes">{services.map((mode,i) => <article key={mode.name}>
      <p className="tt-label">0{i+1} &nbsp; / &nbsp; {mode.buyer}</p><h3>{mode.name}</h3><p>{mode.offer}</p>
      <a href={'/project-builder?' + new URLSearchParams({source:'cooperation', mode:mode.name})}>{mode.action} →</a>
    </article>)}</div>
  </section>;
}
