/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://janbo.io',
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
    ],
  },
  trailingSlash: true,
  changefreq: 'weekly',
  priority: 0.7,
};
