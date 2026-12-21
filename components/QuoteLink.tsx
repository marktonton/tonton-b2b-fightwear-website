'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';

function getQuoteTarget(path: string, source: string) {
  if (path === '/project-builder') return '#project-builder-rfq';
  const params = new URLSearchParams({ source });
  // A category must never inherit a style just because it is listed first.
  let selector = '';
  if (path.startsWith('/sports/')) selector = '[data-sport-quote]';
  else if (path.startsWith('/products/category/')) selector = '.catalog-help a[href*="source=product-catalog"]';
  else if (path.startsWith('/products/')) selector = '[data-variant-quote], #product-workshop a[href*="product="]';
  else if (path.startsWith('/customization/')) selector = 'a[href*="source=customization-page"]';
  else if (path.startsWith('/blog/')) selector = 'a[href*="/project-builder?"][href*="product="]';
  if (selector) {
    const link = document.querySelector<HTMLAnchorElement>('main ' + selector);
    if (link) {
      const query = new URL(link.href).searchParams;
      for (const key of ['product', 'reference', 'use']) {
        const value = query.get(key);
        if (value) params.set(key, value);
      }
    }
  }
  return '/project-builder?' + params;
}

type Props = { children: ReactNode; className?: string; source: string; label?: string };
export default function QuoteLink({ children, className, source, label }: Props) {
  const path = usePathname();
  const [href, setHref] = useState('/project-builder?source=' + source);
  useEffect(() => {
    const update = () => setHref(getQuoteTarget(path, source));
    update();
    const variant = document.querySelector('[data-variant-quote]');
    if (!variant) return;
    const observer = new MutationObserver(update);
    observer.observe(variant, { attributes: true, attributeFilter: ['href'] });
    return () => observer.disconnect();
  }, [path, source]);
  return <a href={href} aria-label={label} className={className}>{children}</a>;
}
