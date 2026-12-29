import data from '../data/products.json';
export const PRODUCT_CATALOG_CATEGORIES = [
  { slug: 'wrestling-singlets', name: 'Wrestling Singlets', description: 'Compare youth and adult sizing, fabric and artwork placement for team and private-label wrestling singlets.' },
  { slug: 'rash-guards', name: 'Rash Guards', description: 'Short- and long-sleeve compression tops for BJJ academies, MMA gyms and private-label training collections.' },
  { slug: 'mma-grappling-shorts', name: 'MMA & Grappling Shorts', description: 'Fight shorts, high-split cuts and two-layer grappling references for custom development.' },
  { slug: 'training-shorts', name: 'Training Shorts', description: 'Training short references for gym, team and activewear projects.' },
  { slug: 'teamwear-sets', name: 'Teamwear Sets', description: 'Coordinated rash guard and shorts sets with shared artwork and separate garment sizing.' },
] as const;
export function catalogCategoryForProduct(id: string, categoryId: string) {
  if (categoryId === 'wrestling-singlets') return 'wrestling-singlets';
  if (id === 'night-bloom-no-gi-kit' || id === 'black-white-mma-kit') return 'teamwear-sets';
  if (categoryId === 'sublimated-rash-guards') return 'rash-guards';
  return categoryId === 'sublimated-training-shorts' ? 'training-shorts' : 'mma-grappling-shorts';
}
export function catalogProducts(slug?: string) {
  const singlet = { id: 'custom-black-camo-wrestling-singlet', categoryId: 'wrestling-singlets', name: 'Custom Black Camo Wrestling Singlet', image: 'https://assets.tontongear.com/assets/wrestling/TT-WS-001/front.webp', description: 'TT-WS-001 · Youth and adult compression fit with a racerback cut.', features: ['88% micro polyester / 12% spandex', 'Full sublimation and reinforced flatlock seams'] };
  const pulse = {...singlet, id:'custom-blue-pink-wrestling-singlet', name:'Custom Blue & Pink Wrestling Singlet', image:'https://assets.tontongear.com/assets/wrestling/TT-WS-002/front.webp', description:'TT-WS-002 · Blue and pink sublimated graphics with a black racerback and striped leg openings.', features:['Four-way stretch with moisture management','Reinforced flatlock stitching']};
  const navy = {...singlet, id:'custom-navy-camo-wrestling-singlet', name:'Custom Navy Camo Wrestling Singlet', image:'https://assets.tontongear.com/assets/wrestling/TT-WS-003/front.webp', description:'TT-WS-003 · Tonal navy brushstrokes, a dark racerback and solid leg bands.', features:['Moisture-wicking four-way stretch','Full sublimation and reinforced flatlock seams']};
  const flag = {...singlet, id:'custom-american-flag-wrestling-singlet', name:'Custom American Flag Wrestling Singlet', image:'https://assets.tontongear.com/assets/wrestling/TT-WS-004/front.webp', description:'TT-WS-004 · Distressed stars and stripes with a black team name band and a bald eagle on the back.', features:['Four-way stretch and reinforced flatlock seams','Full sublimation with custom team graphics']};
  const monster = {...singlet, id:'custom-neon-monster-wrestling-singlet', name:'Custom Neon Monster Wrestling Singlet', image:'https://assets.tontongear.com/assets/wrestling/TT-WS-005/front.webp', description:'TT-WS-005 · Orange, magenta and lime comic-style monster artwork with a customizable chest band.', features:['Four-way stretch and moisture-wicking fabric','Full sublimation and reinforced flatlock seams']};
  const stealth = {...singlet,id:'custom-stealth-black-wrestling-singlet',name:'Custom Stealth Black Wrestling Singlet',image:'https://assets.tontongear.com/assets/wrestling/TT-WS-006/front.webp',description:'TT-WS-006 · Black and charcoal tonal brushstroke print with customizable chest, back and thigh branding.',features:['88% micro polyester / 12% spandex','Four-way stretch, flatlock seams and full sublimation']};
  return [stealth,monster,flag,navy,pulse,singlet,...data.products].filter(p => !slug || catalogCategoryForProduct(p.id,p.categoryId) === slug);
}
export const CATALOG_DESCRIPTION = 'Choose a category to compare styles, fabrics and sizes for your team or private label.';
