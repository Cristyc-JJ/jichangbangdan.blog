import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AIRPORTS } from '../data/airports';
import { SITE_CONFIG } from '../data/site';

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export const GET: APIRoute = async () => {
  const base = SITE_CONFIG.url;
  const today = SITE_CONFIG.lastUpdated;

  const staticPages: SitemapEntry[] = [
    { loc: `${base}/`, lastmod: today, changefreq: 'daily', priority: '1.0' },
    { loc: `${base}/rankings/`, lastmod: today, changefreq: 'daily', priority: '0.95' },
    { loc: `${base}/rankings/all/`, lastmod: today, changefreq: 'weekly', priority: '0.90' },
    { loc: `${base}/airports/`, lastmod: today, changefreq: 'weekly', priority: '0.90' },
    { loc: `${base}/monthly-reports/`, lastmod: today, changefreq: 'monthly', priority: '0.85' },
    { loc: `${base}/risk-monitor/`, lastmod: today, changefreq: 'weekly', priority: '0.80' },
    { loc: `${base}/methodology/`, lastmod: today, changefreq: 'monthly', priority: '0.80' },
    { loc: `${base}/news/`, lastmod: today, changefreq: 'weekly', priority: '0.85' },
  ];

  const brandPages: SitemapEntry[] = AIRPORTS.map((brand) => ({
    loc: `${base}/airports/${brand.slug}/`,
    lastmod: brand.updatedAt || today,
    changefreq: 'weekly',
    priority: brand.rank <= 3 ? '0.90' : '0.85',
  }));

  const reports = await getCollection('reports', ({ data }) => data.status === 'published');
  const reportPages: SitemapEntry[] = reports.map((rep) => ({
    loc: `${base}/monthly-reports/${rep.id}/`,
    lastmod: rep.data.publishedAt || today,
    changefreq: 'monthly',
    priority: '0.80',
  }));

  const news = await getCollection('news', ({ data }) => !data.draft);
  const newsPages: SitemapEntry[] = news.map((post) => ({
    loc: `${base}/news/${post.id}/`,
    lastmod: post.data.updatedAt || post.data.publishedAt || today,
    changefreq: 'monthly',
    priority: '0.75',
  }));

  const allEntries = [...staticPages, ...brandPages, ...reportPages, ...newsPages];

  const urlsXml = allEntries
    .map(
      (item) => `  <url>
    <loc>${item.loc}</loc>
    <lastmod>${item.lastmod}</lastmod>
    <changefreq>${item.changefreq}</changefreq>
    <priority>${item.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
