import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_CONFIG } from '../data/site';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async () => {
  const posts = (await getCollection('news', ({ data }) => !data.draft)).sort((a, b) =>
    b.data.publishedAt.localeCompare(a.data.publishedAt)
  );

  const itemsXml = posts
    .map((post) => {
      const link = `${SITE_CONFIG.url}/news/${post.id}/`;
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <description>${escapeXml(post.data.description)}</description>
      <category>${escapeXml(post.data.category)}</category>
      <pubDate>${new Date(post.data.publishedAt).toUTCString()}</pubDate>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(`${SITE_CONFIG.brandZh}（${SITE_CONFIG.brandEn}）资讯与选购指南`)}</title>
    <link>${SITE_CONFIG.url}/news/</link>
    <description>${escapeXml(SITE_CONFIG.description)}</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date(SITE_CONFIG.lastUpdated).toUTCString()}</lastBuildDate>
${itemsXml}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
