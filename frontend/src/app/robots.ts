import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/'], // Protect admin routes from being crawled
    },
    sitemap: 'https://muhammedsalih.com/sitemap.xml',
  }
}
