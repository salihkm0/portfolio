import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  // In a real production app, you would fetch all dynamic project slugs here
  // and map them into the sitemap array. For a single page portfolio, it's just the root.
  return [
    {
      url: 'https://muhammedsalih.com',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}
