import { serializeStructuredData } from '../../../lib/structured-data';
import Pulse from './Pulse';
const url='https://www.tontongear.com/products/custom-stealth-black-wrestling-singlet';
const title='Custom Stealth Black Wrestling Singlet | OEM Factory | TONTON';
const description='Factory-direct custom black wrestling singlets for teams, clubs and brands. 88% micro polyester / 12% spandex, full sublimation, flatlock seams, MOQ from 10 pieces.';
const images=['front','back','model-front','alternate-front'].map(side=>'https://assets.tontongear.com/assets/wrestling/TT-WS-006/'+side+'.webp');
export const metadata={title:{absolute:title},description,alternates:{canonical:url},robots:{index:true,follow:true},openGraph:{title,description,url,images},twitter:{card:'summary_large_image',title,description,images:[images[0]]}};
export default function Page(){
 const product={'@context':'https://schema.org','@type':'Product',name:'Custom Stealth Black Wrestling Singlet',sku:'TT-WS-006',brand:{'@type':'Brand',name:'TONTON'},manufacturer:{'@id':'https://www.tontongear.com/#organization'},material:'88% micro polyester, 12% spandex',color:'Black and charcoal',category:'Wrestling Singlets',image:images,description,url,additionalProperty:[['Decoration','Full digital sublimation'],['Fit','Compression fit'],['Construction','Reinforced flatlock seams'],['Service','OEM / ODM and private label'],['Minimum order','From 10 pieces; confirmed for each order']].map(([name,value])=>({'@type':'PropertyValue',name,value}))};
 const crumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['All Products','/products'],['Wrestling Singlets','/products/category/wrestling-singlets'],[product.name,'/products/custom-stealth-black-wrestling-singlet']].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:'https://www.tontongear.com'+path}))};
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeStructuredData(crumbs)}}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeStructuredData(product)}}/><Pulse/></>
}
