'use client';
import {useState} from 'react';
import type {WholesaleSlug} from '../lib/wholesale-landing';

export default function WholesaleHero({slug, fallback, name}:{slug:WholesaleSlug; fallback:string; name:string}) {
  const [failed,setFailed]=useState(false);
  return <figure className={'tt-banner '+slug+(failed?' fallback':'')}>
    <img src={failed?fallback:'https://assets.tontongear.com/assets/wholesale/'+slug+'-v1.webp'}
      alt={'TONTON SPORTS '+name+' design reference'} fetchPriority="high"
      onError={()=>setFailed(true)}/>
  </figure>;
}
