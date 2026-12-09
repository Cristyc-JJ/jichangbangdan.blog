export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface NavItem {
  label: string;
  href: string;
  badge?: string;
  children?: NavSubItem[];
}

export const SITE_CONFIG = {
  brandZh: '机场榜单',
  brandEn: 'JICHANG BANGDAN',
  domain: 'jichangbangdan.blog',
  url: 'https://jichangbangdan.blog',
  tagline: '专业机场推荐、排行榜与品牌资料门户',
  description:
    '机场榜单（JICHANG BANGDAN）汇集 12 家机场品牌推荐、机场排行榜、套餐价格对比、线路与客户端资料、月度报告与风险观察，帮助用户快速查询并对比机场服务。',
  // 开发阶段保持关闭索引，正式上线通过环境变量 PUBLIC_SITE_INDEXABLE=true 切换
  indexable: import.meta.env.PUBLIC_SITE_INDEXABLE === 'true',
  phase: 'Phase 02–03 · 12 家品牌与知识库已上线',
  lastUpdated: '2026-12-09',
  contactEmail: 'contact@jichangbangdan.blog',
  locale: 'zh_CN',
} as const;

export const PRIMARY_NAV: NavItem[] = [
  {
    label: '首页',
    href: '/',
  },
  {
    label: '机场排行',
    href: '/rankings/',
    children: [
      { label: '综合排行榜', href: '/rankings/', description: '12 家机场固定顺位排名与多维筛选' },
      { label: '全量榜单列表', href: '/rankings/all/', description: '完整 12 家机场列表与快速对比视图' },
      { label: '稳定性榜单', href: '/rankings/?board=stability', description: '全线 IPLC / IEPL 专线及双入口冗余品牌' },
      { label: '性价比榜单', href: '/rankings/?board=value', description: '月付 ¥15–¥18 低门槛与折扣方案对比' },
      { label: '热门机场榜', href: '/rankings/?board=popular', description: '重点主推与多端高流量热门品牌' },
      { label: '新入榜单', href: '/rankings/?board=new', description: '首批完成资料归档的品牌集合' },
    ],
  },
  {
    label: '月度报告',
    href: '/monthly-reports/',
    children: [
      { label: '最新月报', href: '/monthly-reports/#latest', description: '查看最新一期月度榜单总结' },
      { label: '历史报告', href: '/monthly-reports/#archive', description: '按年份与月份归档的历史报告' },
      { label: '排名变化', href: '/monthly-reports/#changes', description: '月度升降、新增与状态变更记录' },
    ],
  },
  {
    label: '机场资料库',
    href: '/airports/',
    children: [
      { label: '全部机场（12家）', href: '/airports/', description: '按品牌、线路与关键词浏览全部档案' },
      { label: '品牌目录', href: '/airports/#directory', description: '12 家机场完整参数与注册入口' },
      { label: '边缘节点档案', href: '/airports/edgenova/', description: '榜首主推全线 IPLC 专线品牌详情' },
    ],
  },
  {
    label: '风险观察',
    href: '/risk-monitor/',
    badge: '观察',
    children: [
      { label: '当前风险记录', href: '/risk-monitor/#records', description: '基于核验依据的状态与异常提示' },
      { label: '历史快照', href: '/risk-monitor/#snapshots', description: '可追溯的品牌状态与变更快照' },
      { label: '域名状态', href: '/risk-monitor/#domains', description: '官网可访问性与域名变更观察' },
      { label: '更新记录', href: '/risk-monitor/#updates', description: '资料复核与状态调整时间线' },
    ],
  },
  {
    label: '测评方法',
    href: '/methodology/',
    children: [
      { label: '排名规则', href: '/methodology/#rules', description: '榜单展示顺序、准入与披露边界' },
      { label: '评分说明', href: '/methodology/#scoring', description: '多维评估维度与实测区分原则' },
      { label: '数据来源', href: '/methodology/#sources', description: '公开资料整理与更新留痕机制' },
      { label: '测评标准', href: '/methodology/#standards', description: '价格、线路与风险的独立说明' },
    ],
  },
  {
    label: '资讯',
    href: '/news/',
  },
];

export const TOOLBOX_ITEMS = [
  {
    id: 'clients',
    title: '客户端资料',
    description: 'Clash Verge Rev、Mihomo、Shadowrocket、sing-box、v2rayN 等主流客户端导入说明。',
    href: '/news/#toolbox-clients',
    status: '资料整理中',
  },
  {
    id: 'ip-check',
    title: 'IP 检测',
    description: '节点出口 IP 归属地、ASN 与类型核验参考入口（工具模块建设中）。',
    href: '/news/#toolbox-ip',
    status: '建设中',
  },
  {
    id: 'dns-check',
    title: 'DNS 检测',
    description: 'DNS 解析路径与泄漏排查说明入口（工具模块建设中）。',
    href: '/news/#toolbox-dns',
    status: '建设中',
  },
  {
    id: 'streaming-check',
    title: '流媒体检测',
    description: 'Netflix、ChatGPT、Disney+ 等常见服务解锁说明与核验指南。',
    href: '/news/#toolbox-streaming',
    status: '建设中',
  },
] as const;

export const FOOTER_LINKS = {
  rankings: [
    { label: '综合排行榜', href: '/rankings/' },
    { label: '全量排行榜', href: '/rankings/all/' },
    { label: '稳定性榜单', href: '/rankings/?board=stability' },
    { label: '性价比榜单', href: '/rankings/?board=value' },
    { label: '热门机场榜', href: '/rankings/?board=popular' },
  ],
  database: [
    { label: '机场资料库（12家）', href: '/airports/' },
    { label: '边缘节点 EdgeNova', href: '/airports/edgenova/' },
    { label: '极连云', href: '/airports/jilianyun/' },
    { label: '光年梯', href: '/airports/guangnianti/' },
  ],
  methodology: [
    { label: '测评方法', href: '/methodology/' },
    { label: '月度报告', href: '/monthly-reports/' },
    { label: '风险观察', href: '/risk-monitor/' },
    { label: '资讯与指南', href: '/news/' },
  ],
};
