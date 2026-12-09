# Phase 01 基础 SEO 与索引控制配置

## 1. 开发环境索引保护（已启用）

- `src/data/site.ts` 中 `SITE_CONFIG.indexable` 默认读取 `import.meta.env.PUBLIC_SITE_INDEXABLE === 'true'`，当前未设置时强制为 `false`。
- `src/layouts/MainLayout.astro` 在 `indexable === false` 时全站输出：
  ```html
  <meta name="robots" content="noindex,nofollow" />
  <meta name="googlebot" content="noindex,nofollow" />
  ```
- `public/robots.txt` 当前配置 `Disallow: /`。
- `astro.config.mjs` 仅在 `PUBLIC_SITE_INDEXABLE=true` 时启用 `@astrojs/sitemap` 生成生产站点地图。
- **生产切换方式（本阶段不开启）**：正式部署上线时将环境变量设为 `PUBLIC_SITE_INDEXABLE=true` 并更新 `public/robots.txt` 即可平滑切换。

## 2. 页面级 SEO 覆盖清单

每个页面均具备唯一 `Title`、唯一 `Meta Description`、唯一 `H1`、规范 `Canonical`、Open Graph 与面包屑导航：

| 路径 | 核心关键词方向 | 结构化数据 Schema |
| --- | --- | --- |
| `/` | 机场榜单、机场排行榜、机场推荐、机场排名、机场测评、机场价格对比 | `Organization`, `WebSite`, `ItemList` |
| `/rankings/` | 机场排行榜、机场推荐排行、稳定机场排行、性价比机场排行 | `Organization`, `WebSite`, `BreadcrumbList`, `ItemList` |
| `/rankings/all/` | 全量机场排行榜、机场品牌排名 | `Organization`, `WebSite`, `BreadcrumbList`, `ItemList` |
| `/airports/` | 机场资料库、机场品牌目录 | `Organization`, `WebSite`, `BreadcrumbList` |
| `/airports/[slug]/` | 机场品牌资料、套餐价格对比 | `Organization`, `WebSite`, `BreadcrumbList` |
| `/monthly-reports/` | 机场月度报告、机场排行榜变化 | `Organization`, `WebSite`, `BreadcrumbList` |
| `/risk-monitor/` | 机场风险观察、域名状态、异常核验 | `Organization`, `WebSite`, `BreadcrumbList` |
| `/methodology/` | 机场测评方法、排名规则、评分说明 | `Organization`, `WebSite`, `BreadcrumbList` |
| `/news/` & `/news/[slug]/` | 机场资讯、选购指南、客户端教程 | `Organization`, `WebSite`, `BreadcrumbList`, `Article` |

## 3. 结构化数据真实性约束

- 所有 `ItemList` 均按真实 `AIRPORTS` 数组生成，不虚构 `AggregateRating` 或虚假用户评论 Schema。
