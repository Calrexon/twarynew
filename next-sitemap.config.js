/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://twaryapix.vercel.app',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
  },
  changefreq: 'daily',
  priority: 0.7,
  sitemapSize: 5000,
  exclude: ['/404', '/500', '/api/*'],
  
  // List semua root endpoints yang kamu punya
  additionalPaths: async (config) => {
    const endpoints = [
      { loc: '/', priority: 1.0, changefreq: 'daily' },
      
      // Jokes & Gombal
      { loc: '/api/jokes', priority: 0.9, changefreq: 'daily' },
      { loc: '/api/gombal', priority: 0.9, changefreq: 'daily' },
      { loc: '/api/pickup', priority: 0.9, changefreq: 'daily' },
      
      // Bible
      { loc: '/api/bible', priority: 0.8, changefreq: 'weekly' },
      { loc: '/api/bible/random', priority: 0.8, changefreq: 'weekly' },
      
      // Image APIs
      { loc: '/api/image/slap', priority: 0.9, changefreq: 'daily' },
      { loc: '/api/image/hug', priority: 0.9, changefreq: 'daily' },
      { loc: '/api/image/kiss', priority: 0.9, changefreq: 'daily' },
      { loc: '/api/image/cry', priority: 0.9, changefreq: 'daily' },
      
      // Docs page (kalau ada)
      { loc: '/docs', priority: 0.9, changefreq: 'weekly' },
      { loc: '/docs/jokes', priority: 0.8, changefreq: 'weekly' },
      { loc: '/docs/bible', priority: 0.8, changefreq: 'weekly' },
      { loc: '/docs/images', priority: 0.8, changefreq: 'weekly' },
    ]

    return endpoints.map((endpoint) => ({
      loc: endpoint.loc,
      changefreq: endpoint.changefreq,
      priority: endpoint.priority,
      lastmod: new Date().toISOString(),
    }))
  },
}