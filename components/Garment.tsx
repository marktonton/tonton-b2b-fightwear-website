import { sports } from '../lib/sports';

export default function Garment({slug}:{slug:string}) {
  const style = sports.find(item => item.slug === slug);
  if (!style) return null;
  return <img className="tt-garment" src={`/assets/products/sport-covers-v1/${slug}.webp`}
    alt={`TONTON ${style.name} — custom design concept`} width={627} height={627} decoding="async" />;
}
