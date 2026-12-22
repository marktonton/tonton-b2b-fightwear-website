import { sports } from '../lib/sports';

export default function Garment({slug}:{slug:string}) {
  const style = sports.find(item => item.slug === slug);
  if (!style) return null;
  if (slug === "compression-shirts") return <img className="tt-garment" src="https://assets.tontongear.com/assets/products/white-compression-rash-guard/white-rash-guard-front.webp" alt="TONTON white short sleeve compression shirt reference" width={627} height={627} decoding="async" />;
  return <img className="tt-garment" src={`/assets/products/sport-covers-v1/${slug}.webp`}
    alt={`TONTON ${style.name} — custom design concept`} width={627} height={627} decoding="async" />;
}
