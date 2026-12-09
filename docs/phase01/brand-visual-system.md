# 机场榜单（JICHANG BANGDAN）品牌视觉规范

## 1. 设计原则

- **榜单优先**：首屏下方直接进入数据概览与综合排行榜，减少装饰性营销块面。
- **清晰克制**：白底主画布 + 浅灰内容分区 + 细边框 + 适度圆角（6px / 10px），不使用大面积动态背景或复杂粒子特效。
- **高可读性**：价格、日期、排名与统计指标统一启用 `font-variant-numeric: tabular-nums`。

## 2. 品牌标识（Logo）

- **文件位置**：`public/logos/brand-mark.svg`、`public/favicon.svg`
- **视觉构成**：深蓝至青蓝渐变圆角方章内嵌稳重「榜」字，底部配双段榜单进度条符号，象征结构化排名与透明核验。
- **组合规范**：桌面端左图右文（中文主标 `机场榜单` + 英文副标 `JICHANG BANGDAN`）。

## 3. 色彩系统

| 用途 | 变量名 | 色值 | 说明 |
| --- | --- | --- | --- |
| 品牌主色 | `--brand-primary` | `#0F4C81` | 主按钮、重点标题、选中态 |
| 主色悬停 | `--brand-primary-hover` | `#0C3D68` | 主按钮悬停反馈 |
| 青蓝强调 | `--brand-accent` | `#0284C7` | 英文眉标、聚焦边框、筛选激活 |
| 浅蓝底色 | `--brand-accent-soft` | `#E0F2FE` | 导航当前项、品牌标签底色 |
| 页面画布 | `--bg-page` | `#FFFFFF` | 主背景 |
| 浅灰分区 | `--bg-subtle` | `#F8FAFC` | 交替分区、表头与空状态底色 |
| 正文主字 | `--text-primary` | `#0F172A` | 标题与表格核心字段 |
| 正文次字 | `--text-secondary` | `#334155` | 说明文字与导航项 |
| 辅助灰字 | `--text-muted` | `#64748B` | 日期、注释、面包屑 |
| 细边框 | `--border-subtle` | `#E2E8F0` | 卡片、表格、导航分割线 |

## 4. 排版与间距

- **无衬线字体栈**：`-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', 'Inter', system-ui, sans-serif`
- **最大内容宽**：`1240px`，桌面端左右留白 `20px`，移动端 `14px`。
- **顶部导航高度**：`60px`，下拉菜单浮层位于 `z-index: 80`，默认隐藏不遮挡 Hero。
- **数据表格**：桌面端保持清晰列宽与悬停高亮；移动端通过 `.table-wrap` 提供平滑横向滚动，避免文字挤压变形。
