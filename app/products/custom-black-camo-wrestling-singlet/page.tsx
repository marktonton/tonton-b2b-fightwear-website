import Camo from './Camo';
const url='https://www.tontongear.com/products/custom-black-camo-wrestling-singlet';
const title='Custom Black Camo Wrestling Singlet for Teams | TONTON';
const description='Customize a black camo wrestling singlet with team artwork, 88% micro polyester and 12% spandex. Compare youth and adult sizes and request a bulk quote.';
const images=['front','back'].map(side=>'https://www.tontongear.com/ws001/'+side+'.webp');
export const metadata={title:{absolute:title},description,alternates:{canonical:url},openGraph:{title,description,url,images}};
export default function Page(){
 const product={'@context':'https://schema.org','@type':'Product',name:'Custom Black Camo Wrestling Singlet',sku:'TT-WS-001',brand:{'@type':'Brand',name:'TONTON'},material:'88% micro polyester, 12% spandex',image:images,description,url};
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(product)}}/><Camo/></>
}