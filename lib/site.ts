const configuredUrl = new URL(process.env.SITE_URL || 'https://www.advocatesanjeevchopra.com');
if (!['http:', 'https:'].includes(configuredUrl.protocol)) throw new Error('SITE_URL must use HTTP or HTTPS');
export const siteUrl = configuredUrl.origin;
export const siteName = 'Sanjeev Chopra & Associates';
export const siteTitle = `${siteName} | Lawyers in Delhi`;
export const siteDescription = 'Sanjeev Chopra & Associates provides legal advice, transactional support and litigation services in Delhi and across India. Offices in Dwarka and Karkardooma.';
export const noIndex = process.env.SITE_NOINDEX === 'true' || process.env.VERCEL_ENV === 'preview' || /^demo\d*\./i.test(configuredUrl.hostname);
export const absoluteUrl = (path: string) => new URL(path, `${siteUrl}/`).href;
export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LegalService', '@id': absoluteUrl('/#firm'), name: siteName,
      url: absoluteUrl('/'), description: siteDescription, logo: absoluteUrl('/images/sc-monogram.svg'),
      telephone: '+91-9711142200', email: 'info@advocatesanjeevchopra.com',
      areaServed: { '@type': 'Country', name: 'India' },
      address: { '@type': 'PostalAddress', streetAddress: 'G-51/203, Sector-6 Pocket-1, Dwarka', addressLocality: 'New Delhi', addressRegion: 'Delhi', postalCode: '110075', addressCountry: 'IN' },
      hasMap: 'https://www.google.com/maps/search/?api=1&query=G-51%2F203+Sector+6+Pocket+1+Dwarka+New+Delhi+110075',
      contactPoint: { '@type': 'ContactPoint', telephone: '+91-9999858445', contactType: 'enquiries', email: 'info@advocatesanjeevchopra.com' },
      department: { '@id': absoluteUrl('/#east-delhi-office') },
      hasOfferCatalog: {
        '@type': 'OfferCatalog', name: 'Practice areas',
        itemListElement: ['Banking & Finance', 'Intellectual Property', 'Real Estate', 'Education', 'Aviation', 'Media', 'Insurance', 'Corporate & Commercial'].map(name => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, provider: { '@id': absoluteUrl('/#firm') } } })),
      },
    },
    {
      '@type': 'LegalService', '@id': absoluteUrl('/#east-delhi-office'), name: `${siteName} — East Delhi Office`, url: absoluteUrl('/#contact-us'),
      parentOrganization: { '@id': absoluteUrl('/#firm') }, telephone: '+91-9711142200',
      address: { '@type': 'PostalAddress', streetAddress: 'Chamber E-509, Karkardooma Courts Complex', addressLocality: 'Delhi', addressRegion: 'Delhi', postalCode: '110032', addressCountry: 'IN' },
    },
    { '@type': 'WebSite', '@id': absoluteUrl('/#website'), url: absoluteUrl('/'), name: siteName, publisher: { '@id': absoluteUrl('/#firm') }, inLanguage: 'en-IN' },
    { '@type': 'WebPage', '@id': absoluteUrl('/#webpage'), url: absoluteUrl('/'), name: siteTitle, description: siteDescription, isPartOf: { '@id': absoluteUrl('/#website') }, about: { '@id': absoluteUrl('/#firm') }, inLanguage: 'en-IN' },
  ],
};
