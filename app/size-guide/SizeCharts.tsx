'use client';

import { useState } from 'react';
import { resolveImage } from '../../lib/image-resolver';

const fit = [
  ['XS','66–71','26–28',33],['S','71–76','28–30',34.5],['M','76–81','30–32',36],
  ['L','81–86','32–34',37],['XL','86–91','34–36',38.5],['2XL','91–97','36–38',39],
  ['3XL','97–102','38–40',40],['4XL','102–107','40–42',41.5],['5XL','107–112','42–44',43],
] as const;

const groups = [
  {name:'Men', source:'men', label:'Men’s trousers', cols:['US','EU','Waist (cm)'],
    rows:['26R 40 66–70','28R 42 70–74','30R 44 74–78','32R 46 78–82','33R 48 82–86','34R 50 86–90','36R 52 90–94','38R 54 94–98.5','40R 56 98.5–103','42R 58 103–107.5','44R 60 107.5–112','46R 62 112–116.5']},
  {name:'Women', source:'ladies-lower-body-garments', label:'Women’s bottoms', cols:['US','EU','Waist (cm)','Hip (cm)'],
    rows:['0 32 58–62 79–83','2 34 62–66 83–87','4 36 66–70 87–91','6 38 70–74 91–94.5','8 40 74–78 94.5–97.5','10 42 78–82.5 97.5–100.5','12 44 82.5–87.5 100.5–103.5','14 46 87.5–93 103.5–107.5','16 48 93–99 107.5–112.5','18 50 99–105 112.5–117.5','20 52 105–111 117.5–122.5','22 54 111–117.5 122.5–128','24 56 117.5–124.5 128–134','26 58 124.5–131.5 134–140']},
  {name:'Youth', source:'kids', label:'Youth by height', cols:['US','EU / Height (cm)','Chest (cm)','Waist (cm)'],
    rows:['6 116 60–63 56–57','6X 122 63–65 57–58','7 128 64–68 58–61','8 134 67–71 60–63','10 140 70–74 62–66','12 146 73–78 64–68','14 152 77–82 65–70','16 158 80–86 66–73','18 164 82–89 67–75','20 170 85–91 68–77']},
];
export default function SizeCharts(){
  const [group,setGroup] = useState(0);
  const [index,setIndex] = useState(0);
  const chart = groups[group];
  const rows = chart.rows.map(row => row.split(' '));
  return <section id="charts" className="tt-charts">
    <div className="tt-tabs" aria-label="Choose size range">{groups.map(({name},i) => <button type="button" key={name} aria-pressed={i===group} onClick={() => {setGroup(i);setIndex(0);}}>{name}</button>)}</div>
    {group===0 && <div>
      <h2>Men’s 2-in-1 high-split MMA shorts</h2>
      <p>TONTON regular fit · US &amp; EU markets. Compare your body waist with the first two measurements. Outseam is the finished garment length.</p>
      <table><thead><tr><th>Size</th><th>Waist (cm)</th><th>Waist (in)</th><th>Outseam (cm)</th></tr></thead>
        <tbody>{fit.map(([size,cm,inch,length]) => <tr key={size}><th scope="row">{size}</th><td>{cm}</td><td>{inch}</td><td>{length}</td></tr>)}</tbody>
      </table>
      <nav className="tt-tools"><a href={resolveImage('assets/products/grappling-shorts-category/high-split-size-guide.webp')}>Original illustrated guide →</a>
      <a href="/products/high-split-grappling-shorts">Check this style →</a></nav>
    </div>}
    <div id="conversion">
      <h2>{chart.label} · US / EU</h2>
      <p><strong>External size reference for planning only.</strong> These retail labels vary by brand and do not define TONTON production measurements. {group===2 && 'Youth ranges combine both cuts in the source by height. Confirm the actual pattern before grading.'}</p>
      <div className="tt-convert">{['US','EU'].map((label,col) => <label key={label}>{label} label<select value={index} onChange={e=>setIndex(Number(e.target.value))}>{rows.map((r,i)=><option key={r[0]} value={i}>{r[col]}</option>)}</select></label>)}
      <output aria-live="polite">US {rows[index][0]} / EU {rows[index][1]}</output></div>
      <table><thead><tr>{chart.cols.map(col => <th key={col}>{col}</th>)}</tr></thead><tbody>
        {rows.map((row,i) => <tr key={row[0]} data-selected={i===index}>{row.map((v,j)=><td key={j}>{v}</td>)}</tr>)}
      </tbody></table>
      <p>Source · <a href={'https://id.hm.com/en/pages/size-guide-' + chart.source} target="_blank" rel="noreferrer">H&amp;M {chart.label.toLowerCase()} size guide →</a></p>
    </div>
  </section>;
}
