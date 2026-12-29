import { ORGANIZATION_ID, WEBSITE_ID, SITE_URL } from './site-entity';

// Keep every page connected to the same public website and manufacturer entities.
// Preserve page-specific dates and existing entity identifiers.
export function serializeStructuredData(value: unknown): string {
  // Quote-only custom manufacturing is not a retail offer. Avoid claiming
  // Product rich-result eligibility with invented prices, ratings or reviews.
  const hasRichResultData = (item: Record<string, unknown>): boolean =>
    ['offers', 'review', 'aggregateRating'].some(key => item[key] != null) ||
    (Array.isArray(item.hasVariant) && item.hasVariant.some(variant =>
      variant && typeof variant === 'object' && hasRichResultData(variant as Record<string, unknown>)));
  const normalizeQuoteEntity = (node: unknown): unknown => {
    if (Array.isArray(node)) return node.map(normalizeQuoteEntity);
    if (!node || typeof node !== 'object') return node;
    const item = node as Record<string, unknown>;
    if (Array.isArray(item['@graph'])) return { ...item, '@graph': item['@graph'].map(normalizeQuoteEntity) };
    const url = item.url ?? item['@id'];
    if (!['Product', 'ProductGroup'].includes(String(item['@type'])) ||
        typeof url !== 'string' || !url.startsWith(SITE_URL + '/products/') ||
        !item.name || hasRichResultData(item)) return node;
    return {
      ...(item['@context'] ? { '@context': item['@context'] } : {}),
      '@type': 'Service',
      '@id': item['@id'] ?? url + '#product',
      name: item.name,
      description: item.description,
      url: item.url ?? url.split('#')[0],
      image: item.image,
      identifier: item.sku ?? item.productGroupID,
      category: item.category,
      serviceType: 'Custom sportswear OEM / ODM manufacturing',
      provider: { '@id': ORGANIZATION_ID },
      areaServed: 'Worldwide',
    };
  };
  const connect = (node: unknown): unknown => {
    if (Array.isArray(node)) return node.map(connect);
    if (!node || typeof node !== 'object') return node;
    const result: Record<string, unknown> = Object.fromEntries(
      Object.entries(node).map(([key, item]) => [key, connect(item)]),
    );
    const types = Array.isArray(result['@type']) ? result['@type'] : [result['@type']];
    const identity = result.url ?? result['@id'] ?? result.mainEntityOfPage;
    const external = typeof identity === 'string' && /^https?:/.test(identity) && new URL(identity).origin !== new URL(SITE_URL).origin;
    if (!external && types.some(type => ['WebPage', 'AboutPage', 'CollectionPage', 'FAQPage', 'Article'].includes(String(type)))) {
      result.inLanguage ??= 'en';
      result.isPartOf ??= { '@id': WEBSITE_ID };
      result.publisher ??= { '@id': ORGANIZATION_ID };
      if (typeof result.url === 'string') result['@id'] ??= `${result.url}#webpage`;
    }
    return result;
  };
  return JSON.stringify(connect(normalizeQuoteEntity(value))).replace(/</g, '\\u003c');
}
