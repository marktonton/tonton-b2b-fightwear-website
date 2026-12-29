import { serializeStructuredData } from '../../../lib/structured-data';
import Pulse from './Pulse';
const url='https://www.tontongear.com/products/custom-navy-camo-wrestling-singlet';
const title='Custom Navy Camo Wrestling Singlet for Teams | TONTON';
const description='Order custom navy camo wrestling singlets for teams and private labels. Compare sizes, add your crest and request a factory quote for sublimated singlets.';
const images=['front','back'].map(side=>'https://assets.tontongear.com/assets/wrestling/TT-WS-003/'+side+'.webp');
export const metadata={title:{absolute:title},description,alternates:{canonical:url},openGraph:{title,description,url,images}};
export default function Page(){
 const product={'@context':'https://schema.org','@type':'Product',name:'Custom Navy Camo Wrestling Singlet',sku:'TT-WS-003',brand:{'@type':'Brand',name:'TONTON'},manufacturer:{'@id':'https://www.tontongear.com/#organization'},category:'Wrestling Singlets',material:'88% micro polyester, 12% spandex',image:images,description,url,additionalProperty:[['Decoration','Full digital sublimation'],['Fit','Compression fit'],['Construction','Reinforced flatlock seams'],['Service','OEM / ODM and private label']].map(([name,value])=>({'@type':'PropertyValue',name,value}))};
 const crumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['All Products','/products'],['Wrestling Singlets','/products/category/wrestling-singlets'],[product.name,'/products/custom-navy-camo-wrestling-singlet']].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:'https://www.tontongear.com'+path}))};
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeStructuredData(crumbs)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeStructuredData(product)}}/><Pulse/></>
}