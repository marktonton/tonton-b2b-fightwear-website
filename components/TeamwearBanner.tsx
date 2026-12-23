'use client';
import {useState} from 'react';
import styles from './teamwear.module.css';
export default function TeamwearBanner({quote}:{quote:string}){
 const [missing,setMissing]=useState(false);
 return <article className={styles.page}>
 <header className={styles.hero}>
 <div><p className={styles.tag}>TONTON / TEAM SPORTS</p>
 <h1>Custom Teamwear</h1>
 <p>Outfit your academy, club or school with matching jerseys, rash guards and shorts. Personalize each kit with your crest, player names and numbers.</p>
 <a className={styles.cta} href={quote}>Request a team quote →</a></div>
 <img fetchPriority="high" src={missing?'/assets/products/sport-covers-v1/custom-teamwear.webp':'https://assets.tontongear.com/assets/wholesale/teamwear-v1.webp'} onError={()=>setMissing(true)} alt={missing?'Custom team jersey concepts':'Six jiu-jitsu teammates wearing matching white academy shirts and black shorts'} style={missing?{objectFit:'contain',background:'white'}:undefined}/>
 </header>
 <section className={styles.info}>
 <div><h2>Plan your team kit</h2><p>Choose an academy uniform, a jersey and shorts, or separate adult and youth fits. List top and bottom sizes separately for each player.</p><a href="/size-guide">Open the size guide →</a></div>
 <div><h2>Check the sample</h2><p>Check names, numbers and sponsor artwork against the roster. Keep the approved colors, labels and size chart for new members and reorders.</p><a href="/solutions/bjj-academy-uniforms">Explore academy uniforms →</a></div>
 </section></article>
}
