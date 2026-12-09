# Phase 01 项目结构报告

- **品牌名称**：机场榜单（JICHANG BANGDAN）
- **正式域名**：`jichangbangdan.blog`
- **技术栈**：Astro 5 + TypeScript + Content Collections + 轻量原生 CSS
- **当前阶段**：Phase 01（基础架构、导航、首页、排行榜、品牌详情模板与栏目框架，暂不导入完整品牌数据）

## 目录结构

```text
jichangbangdan.blog/
├── astro.config.mjs                 # Astro 配置（含 PUBLIC_SITE_INDEXABLE 索引与 sitemap 切换开关）
├── package.json                     # 依赖与构建脚本
├── tsconfig.json                    # TypeScript 严格模式配置
├── .env.example                     # 环境变量模板（PUBLIC_SITE_INDEXABLE=false）
├── public/
│   ├── favicon.svg                  # 原创「榜」字站点图标
│   ├── robots.txt                   # Phase 01 开发环境 Disallow: /
│   └── logos/
│       └── brand-mark.svg           # 原创「榜」字品牌标识
├── docs/
│   ├── phase01/
│   │   ├── project-structure.md     # 项目结构报告
│   │   ├── gaterank-research.md     # GateRank 参考研究报告
│   │   └── brand-visual-system.md   # 品牌视觉规范
│   └── seo/
│       └── phase01-seo-config.md    # Phase 01 基础 SEO 与索引控制说明
└── src/
    ├── content.config.ts            # Astro Content Collections（news、reports）
    ├── styles/
    │   └── global.css               # 全局设计变量、表格、卡片、按钮与响应式规则
    ├── data/
    │   ├── site.ts                  # 站点配置、一级/二级导航、工具箱、页脚链接
    │   ├── filters.ts               # 排行榜筛选维度、排序项与榜单分类 Tab
    │   ├── airports.ts              # AirportRecord 数据结构与真实品牌集合（Phase 01 为空数组）
    │   └── rankings.ts              # 多维榜单聚合函数、风险观察数据结构与 FAQ
    ├── layouts/
    │   ├── MainLayout.astro         # 全站主布局（SEO Meta、Canonical、OG、JSON-LD、noindex）
    │   ├── RankingLayout.astro      # 榜单与栏目页统一布局（面包屑 + 顶部横幅）
    │   ├── AirportLayout.astro      # 品牌详情页布局
    │   └── ArticleLayout.astro      # 资讯与报告正文页布局（含 Article Schema）
    ├── components/
    │   ├── Header.astro             # 顶部固定导航、下拉菜单、搜索与移动端抽屉菜单
    │   ├── Footer.astro             # 完整页脚导航、独立性免责声明与版权信息
    │   ├── AirportLogo.astro        # 品牌 Logo 展示与首字回退组件
    │   ├── SearchBox.astro          # 可复用检索框组件
    │   ├── StatsOverview.astro      # 四指标数据概览卡片组件
    │   ├── RankingTable.astro       # 排行榜表格与真实空状态组件
    │   ├── RankingRow.astro         # 排行榜行组件（支持 compact / full 两种模式）
    │   ├── AirportCard.astro        # 品牌资料库卡片组件
    │   ├── FilterPanel.astro        # 多维筛选面板（支付、客户端、地区、线路、流媒体、套餐）
    │   ├── MonthlyReportList.astro  # 按年份月份归档的月报列表组件
    │   └── FAQ.astro                # 支持分类筛选的手风琴 FAQ 组件
    ├── content/
    │   ├── news/                    # 站务公告与基础选购指南 Markdown 文章
    │   └── reports/                 # 月度报告归档目录（Phase 01 保持空，不伪造历史月报）
    └── pages/
        ├── index.astro              # 首页（榜单优先门户结构）
        ├── rankings/
        │   ├── index.astro          # 机场排行榜核心页（含实时筛选、搜索、排序、分页）
        │   └── all.astro            # 全量机场排行榜列表页
        ├── airports/
        │   ├── index.astro          # 机场品牌资料库页
        │   └── [slug].astro         # 可复用品牌详情模板（含 template-preview 预览页）
        ├── monthly-reports/
        │   ├── index.astro          # 月度报告归档页
        │   └── [slug].astro         # 单期月度报告详情页模板
        ├── risk-monitor/
        │   └── index.astro          # 风险观察与核验原则页
        ├── methodology/
        │   └── index.astro          # 测评方法与透明原则页
        └── news/
            ├── index.astro          # 资讯列表与工具箱规划页
            └── [slug].astro         # 资讯文章详情页
```

## 数据真实性约束落实

- `AIRPORTS` 数组在 Phase 01 保持 `[]`，页面不出现任何虚构机场名称、评分、测速数量或监测家数。
- `AirportRecord.score` 允许为 `null`，不设默认 `100` 或随机分。
- `/airports/template-preview/` 仅作可复用详情页结构预览，明确标注“模板结构预览（待导入真实数据）”，不计入收录统计。
