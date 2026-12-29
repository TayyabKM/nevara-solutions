/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://www.nevarasolutions.com',
    generateRobotsTxt: true,
    changefreq: 'weekly',
    priority: 0.7,
    sitemapSize: 5000,
    exclude: ['/customer-list-check'],
  };
  