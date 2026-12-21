/** Schematic silhouettes for made-to-order styles without an approved sample photo. */
export default function Garment({slug}:{slug:string}) {
  const top = <g><path d="M34 12l-17 8L4 48l16 7 6-14-2 51h52l-2-51 6 14 16-7-13-28-17-8q-16 17-32 0Z"/><path d="M34 12l-8 29m40-29 8 29M25 86h50" fill="none" stroke="#94a4ac" strokeWidth="1.5"/><path fill="#e12234" d="M9 38l15 7-2 5-15-7zm82 0-15 7 2 5 15-7z"/></g>;
  const short = <g><path d="M18 22h64l8 57-32 5-8-29-8 29-32-5Z"/><path fill="#d81832" d="M18 22h64l1 9H17Zm-2 17 9-3-6 39-8-2zm68 0-9-3 6 39 8-2z"/></g>;
  const cuts:Record<string,React.ReactNode> = {
    'wrestling-singlets':<><path d="M28 5h10q0 34 24 17 4-6 3-17h9q-2 26 6 33l-4 18 6 36H55l-5-21-5 21H18l6-36-4-18q10-12 8-33"/><path fill="#df1830" d="M22 45l28 13 28-13-2 8-26 12-26-12z"/></>,
    'boxing-shorts':<><path d="M20 12h60l7 76H56l-6-29-6 29H13Z"/><path fill="#d5162b" d="M20 12h60v16H20zm0 21h8l-4 55h-8zm60 0h-8l4 55h8z"/><path fill="#fff" d="M35 15h30v10H35z"/></>,
    'muay-thai-shorts':<><path d="M21 21h58l16 46-35 12-10-22-10 22L5 67z"/><path fill="#db1730" d="M21 21h58l4 13H17ZM7 61l23-13-10 24-15-5zm86 0L70 48l10 24 15-5z"/><path fill="#fff" d="M35 24h30v7H35z"/></>,
    'grappling-spats':<><path d="M27 5h46l4 30-9 61H56l-6-58-6 58H32l-9-61z"/><path fill="#d1172d" d="M27 5h46v8H27zm-2 19 15 14-3 12-14-15zm50 0L60 38l3 12 14-15z"/></>,
    'vale-tudo-shorts':<><path d="M21 23h58l5 24-3 28H54l-4-22-4 22H19l-3-28z"/><path fill="#d1172d" d="M21 23h58l2 10H19zm-2 43h28l-1 6H19zm62 0H53l1 6h27z"/></>,
    'womens-fightwear':<><path d="M36 9 17 18 5 39l16 8 5-11q10 28-4 54h56q-14-26-4-54l5 11 16-8-12-21-19-9Q50 30 36 9"/><path fill="#d1172d" d="M26 37l14 21-11 12q2-20-3-33m48 0L60 58l11 12q-2-20 3-33"/></>,
    'compression-sets':<><g transform="translate(2 1) scale(.69)">{top}</g><g transform="translate(41 43) scale(.61)" stroke="#fff" strokeWidth="2">{short}</g></>,
    'custom-teamwear':<><g transform="translate(0 5) scale(.66)">{top}<text x="50" y="64" fill="white" fontSize="35" textAnchor="middle" fontWeight="bold">10</text></g><g transform="translate(33 29) scale(.68)" stroke="white" strokeWidth="2">{top}<text x="50" y="64" fill="white" fontSize="35" textAnchor="middle" fontWeight="bold">24</text></g></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 100 100" fill="#14212c">{cuts[slug]}</svg>;
}
