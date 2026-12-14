'use client';

import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { getDiscoveryAttribution } from '../lib/traffic-attribution';

import { analyticsMeasurementId as measurementId, sendAnalyticsEvent as sendEvent } from '../lib/analytics';

function ConversionTracker() {
  const pathname = usePathname();

  useEffect(() => {
    getDiscoveryAttribution();
    sendEvent('page_view', {
      page_location: `${window.location.origin}${pathname}`,
      page_path: pathname,
      page_title: document.title,
    });
  }, [pathname]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest('a') : null;
      if (!target) return;
      const raw = target.getAttribute('href') ?? '';
      const href = raw.startsWith('https://www.tontongear.com/') ? raw.slice('https://www.tontongear.com'.length) : raw;
      const linkText = target.textContent?.trim().slice(0, 100) ?? '';
      const context = { link_text: linkText, page_path: window.location.pathname };
      if (/^\/downloads\/[a-z0-9-]+\.pdf(?:$|[?#])/.test(href)) {
        sendEvent('buyer_resource_download', { page_path: window.location.pathname, file_name: href.split('/').pop()!.split(/[?#]/)[0], interaction_type: target.hasAttribute('download') ? 'download' : 'open_pdf' });
        return;
      }
      if (href.includes('wa.me/')) sendEvent('contact_whatsapp', context);
      else if (href.startsWith('mailto:')) sendEvent('contact_email', context);
      else if (href.startsWith('tel:')) sendEvent('contact_phone', context);
      else if (href.includes('#inquiry')) sendEvent('inquiry_view', context);
      else if (href.startsWith('/project-builder')) {
        const destination = new URL(href, window.location.origin);
        sendEvent('project_builder_open', {
          ...context,
          product_type: destination.searchParams.get('product')?.slice(0, 160) ?? '',
          reference_product: destination.searchParams.get('reference')?.slice(0, 240) ?? '',
          entry_source: destination.searchParams.get('source')?.slice(0, 160) || 'direct-visit',
        });
      }
    };
    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, []);

  return null;
}

export default function SearchMeasurement() {
  return <>
    {measurementId && <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />}
    <ConversionTracker />
  </>;
}
