import type { ReactNode } from 'react';
import { catalogCategoryForProduct, PRODUCT_CATALOG_CATEGORIES } from '../../../lib/product-catalog';
import data from '../../../data/products.json';

export default function ProductLayout({ children, params }: { children: ReactNode; params: { id: string } }) {
  const item = data.products.find(product => product.id === params.id);
  if (!item) return children;
  const family = catalogCategoryForProduct(item.id, item.categoryId);
  const category = PRODUCT_CATALOG_CATEGORIES.find(entry => entry.slug === family);
  return <>
    <nav className="sample-nav" aria-label="Manufacturing and sample review">
      <span>OEM / ODM · {category?.name}</span>
      <a href="#product-workshop"><img src="/assets/process/04-smart-hanging-line.webp" width="68" height="42" alt="" />Workshop &amp; sample checks ↓</a>
      <a href={'/products/category/' + family}>Compare styles →</a>
    </nav>
    {children}
  </>;
}
