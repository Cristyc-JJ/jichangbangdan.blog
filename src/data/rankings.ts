import { AIRPORTS, type AirportRecord } from './airports';

export interface MultiBoardSummary {
  id: 'stability' | 'value' | 'new' | 'risk';
  title: string;
  subtitle: string;
  href: string;
  tone: 'blue' | 'cyan' | 'slate' | 'amber';
  items: AirportRecord[];
  emptyMessage: string;
}

/** 严格按固定顺位 rank 1–12 返回，不自动重排 */
export function getFixedOrderRankings(limit?: number): AirportRecord[] {
  const ordered = [...AIRPORTS].sort((a, b) => a.rank - b.rank);
  return typeof limit === 'number' ? ordered.slice(0, limit) : ordered;
}

export function getMultiDimensionalBoards(): MultiBoardSummary[] {
  const ordered = getFixedOrderRankings();
  return [
    {
      id: 'stability',
      title: '长期稳定榜',
      subtitle: '全线 IPLC / IEPL 专线与多入口冗余架构品牌',
      href: '/rankings/?board=stability',
      tone: 'blue',
      items: ordered.filter((a) => a.boards.includes('stability')).slice(0, 5),
      emptyMessage: '稳定性榜单整理中。',
    },
    {
      id: 'value',
      title: '性价比榜',
      subtitle: '月付 ¥15–¥18 起或提供 7–8 折优惠码的品牌',
      href: '/rankings/?board=value',
      tone: 'cyan',
      items: ordered.filter((a) => a.boards.includes('value')).slice(0, 5),
      emptyMessage: '性价比榜单整理中。',
    },
    {
      id: 'new',
      title: '首批收录榜',
      subtitle: 'Phase 02 完成完整档案录入的品牌集合',
      href: '/rankings/?board=new',
      tone: 'slate',
      items: ordered.filter((a) => a.boards.includes('new')).slice(0, 5),
      emptyMessage: '新入榜品牌目录整理中。',
    },
    {
      id: 'risk',
      title: '风险观察',
      subtitle: '基于核验依据记录域名异常、停服或争议状态',
      href: '/risk-monitor/',
      tone: 'amber',
      items: ordered.filter((a) => a.status === 'risk' || a.status === 'observing').slice(0, 5),
      emptyMessage: '当前 12 家收录品牌注册入口均已核验可达，暂无异常风险记录。',
    },
  ];
}

export interface RiskSnapshotRecord {
  id: string;
  airportSlug: string | null;
  brandName: string;
  status: '待核验' | '观察中' | '资料不足' | '异常提示';
  websiteStatus: string;
  domainInfo: string;
  anomalyNote: string;
  evidenceSource: string;
  updatedAt: string;
}

/** 仅在有核验依据时录入异常记录，不虚构投诉数与风险分 */
export const RISK_RECORDS: RiskSnapshotRecord[] = [];

export const HOME_FAQ_ITEMS = [
  {
    category: '榜单说明',
    question: '机场榜单当前 12 家品牌的展示顺序说明是什么？',
    answer:
      '当前首页与排行榜严格按固定顺位展示 12 家收录品牌（01 边缘节点、02 极连云、03 光年梯及后续 9 家），便于用户统一查阅套餐、线路与注册入口。展示顺位不等于已完成独立性能实测，选购前建议先体验月付方案。',
  },
  {
    category: '机场选购',
    question: '选购机场时应该重点关注哪些核心参数？',
    answer:
      '建议优先核对四个维度：一是线路架构（如 IPLC、IEPL 专线或 BGP 中转）；二是套餐计费周期与月付门槛（优先从低门槛月付起步试测）；三是节点倍率（如 1x 统一倍率）与设备同时在线数；四是客户端兼容性（Clash Verge Rev、Mihomo、Shadowrocket、sing-box 等）。',
  },
  {
    category: '优惠与套餐',
    question: '站内标注的优惠码与折扣价格如何生效？',
    answer:
      '全部 12 家品牌均已在品牌档案页与排行榜列出公开优惠码（如边缘节点 xk808、极连云 JLY888、光年梯 GNT80 等）。优惠码存在时效性与适用档位限制，请以通过官方注册入口进入后的结算页实时金额为准。',
  },
  {
    category: 'AI 与流媒体',
    question: '品牌资料中提到的 ChatGPT / Netflix 支持是否等同于实测承诺？',
    answer:
      '不是。所有 AI 与流媒体支持信息均基于品牌公开资料整理，并明确区分于本站独立实测；此外使用 ChatGPT 等服务时通常建议避开香港节点，优先新加坡、日本或美国落地节点。',
  },
  {
    category: '风险与核验',
    question: '首次购买需要注意哪些退款与使用规则？',
    answer:
      '虚拟代理订阅商品普遍不提供无理由退款，且多数品牌无免费试用（如极连云、光年梯已明确标注不接受退款）。建议新用户优先选择单月入门套餐验证本地宽带兼容性后再考虑年付或大额流量包。',
  },
] as const;
