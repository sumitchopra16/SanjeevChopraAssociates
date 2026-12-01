import type { Metadata } from 'next';
import { noIndex, siteDescription, siteName, siteTitle, siteUrl, structuredData } from '../lib/site';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s | ${siteName}` },
  description: siteDescription, applicationName: siteName,
  authors: [{ name: siteName, url: siteUrl }], creator: siteName, publisher: siteName,
  category: 'Legal services', alternates: { canonical: '/' },
  robots: { index: !noIndex, follow: true, googleBot: { index: !noIndex, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  openGraph: {
    type: 'website', locale: 'en_IN', siteName, title: siteTitle, description: siteDescription, url: '/',
    images: [{ url: '/images/social-preview-v2.png', width: 1200, height: 630, type: 'image/png', alt: `${siteName} — Every client. Every matter. Matters.` }],
  },
  twitter: { card: 'summary_large_image', title: siteTitle, description: siteDescription, images: ['/images/social-preview-v2.png'] },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en-IN"><body>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    {children}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
  </body></html>;
}
