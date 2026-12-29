import { serializeStructuredData } from '../../../lib/structured-data';
import Pulse from './Pulse';
const url='https://www.tontongear.com/products/custom-american-flag-wrestling-singlet';
const title='Custom American Flag Wrestling Singlet for Teams | TONTON';
const description='Customize a black and white American flag wrestling singlet with an eagle back and your team name. Compare sizes and request a bulk quote from TONTON.';
const images=['front','model-front','model-back'].map(side=>'https://assets.tontongear.com/assets/wrestling/TT-WS-004/'+side+'.webp');
export const metadata={title:{absolute:title},description,alternates:{canonical:url},openGraph:{title,description,url,images}};
export default function Page(){
 const product={'@context':'https://schema.org','@type':'Product',name:'Custom American Flag Wrestling Singlet',sku:'TT-WS-004',brand:{'@type':'Brand',name:'TONTON'},manufacturer:{'@id':'https://www.tontongear.com/#organization'},category:'Wrestling Singlets',material:'88% micro polyester, 12% spandex',image:images,description,url,additionalProperty:[['Decoration','Full digital sublimation'],['Fit','Compression fit'],['Construction','Reinforced flatlock seams'],['Service','OEM / ODM and private label']].map(([name,value])=>({'@type':'PropertyValue',name,value}))};
 const crumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['All Products','/products'],['Wrestling Singlets','/products/category/wrestling-singlets'],[product.name,'/products/custom-american-flag-wrestling-singlet']].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:'https://www.tontongear.com'+path}))};
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeStructuredData(crumbs)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeStructuredData(product)}}/><Pulse/></>
}