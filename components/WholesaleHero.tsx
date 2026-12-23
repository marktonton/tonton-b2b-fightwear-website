'use client';
import {useState} from 'react';
import type {WholesaleSlug} from '../lib/wholesale-landing';

export default function WholesaleHero({slug, fallback, name}:{slug:WholesaleSlug; fallback:string; name:string}) {
  const [failed,setFailed]=useState(false);
  return <figure className={'tt-banner '+slug+(failed?' fallback':'')}>
    <img src={failed?fallback:'https://assets.tontongear.com/assets/wholesale/'+(slug==='compression-shirts'?'b722d9ba-c39a-4d9a-ab0b-da449f4516d4.png':'eb2f8b84-b0f1-4ff3-9a7c-d6ca5141c72d.png')}
      alt={'TONTON SPORTS '+name+' design reference'} fetchPriority="high"
      onError={()=>setFailed(true)}/>
  </figure>;
}
