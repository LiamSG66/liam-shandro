/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://liamshandro.com',
  generateRobotsTxt: true,
  priority: 0.7,
  changefreq: 'weekly',
  exclude: [],
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
    ],
    additionalSitemaps: [
      'https://liamshandro.com/sitemap.xml',
    ],
  },
};
