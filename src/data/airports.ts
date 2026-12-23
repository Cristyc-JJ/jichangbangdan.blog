export type BrandStatus = 'normal' | 'observing' | 'risk' | 'pending' | 'insufficient';
export type VerificationStatus = 'verified' | 'partial' | 'pending' | 'unverified';
export type BrandTier = 'primary' | 'featured' | 'standard';

export interface AirportPlan {
  planName: string;
  billingCycle: string;
  price: string;
  monthlyPrice?: string;
  quarterlyPrice?: string;
  semiAnnualPrice?: string;
  annualPrice?: string;
  oneTimePrice?: string;
  traffic: string;
  trafficCycle: string;
  multiplier?: string;
  resetRule?: string;
  validity?: string;
  coupon?: string;
  conditions?: string;
}

export interface AirportIntroSections {
  positioning: string;
  pricingAndPlans: string;
  routesAndNodes: string;
  clientsAndDevices: string;
  serviceHighlights: string;
  suitableScenarios: string;
  beforeYouBuy: string;
}

export interface AirportFaqItem {
  question: string;
  answer: string;
}

export interface AirportRecord {
  id: string;
  slug: string;
  /** 固定顺位 1–12，严禁自动重排 */
  rank: number;
  tier: BrandTier;
  name: string;
  englishName: string;
  logo: string;
  tagline: string;
  description: string;
  introduction: AirportIntroSections;
  registrationUrl: string;
  registrationUrls?: string[];
  officialUrl: string;
  couponCode?: string;
  couponNote?: string;
  operatingSince?: string;
  status: BrandStatus;
  /** 本阶段不做虚构自动评分 */
  score: number | null;
  pricing: {
    monthlyMinCny: number | null;
    discountedMonthlyMinCny?: number | null;
    currency: 'CNY';
    displayText: string;
    planSummary: string;
  };
  plans: AirportPlan[];
  protocols: string[];
  routes: string[];
  lineTypes: string[];
  nodeCount?: string;
  regions: string[];
  clients: string[];
  platforms: string[];
  deviceLimit?: string;
  paymentMethods: string[];
  streaming: string[];
  aiCompatibility: string[];
  streamingNote?: string;
  servicePolicy?: string;
  refundPolicy?: string;
  trialPolicy?: string;
  subscriptionImport?: string;
  supportChannel?: string;
  planTypes: string[];
  tags: string[];
  boards: ('stability' | 'value' | 'popular' | 'new')[];
  reportUrl: string;
  source: string;
  updatedAt: string;
  verificationStatus: VerificationStatus;
  faq: AirportFaqItem[];
}

export const STATUS_LABELS: Record<BrandStatus, { label: string; tone: 'ok' | 'info' | 'warn' | 'muted' }> = {
  normal: { label: '正常收录', tone: 'ok' },
  observing: { label: '观察中', tone: 'info' },
  risk: { label: '风险提示', tone: 'warn' },
  pending: { label: '待核验', tone: 'muted' },
  insufficient: { label: '资料不足', tone: 'muted' },
};

/**
 * 12 家机场品牌统一数据库（严格固定顺位 01–12）
 * 排序规则：01 边缘节点（第一主推）、02 极连云（第二推荐）、03 光年梯（第三推荐），其余 9 家严格按指定顺序展示。
 * 所有注册链接统一使用 Phase 02 最新核验版本并完整保留邀请码。
 */
export const AIRPORTS: AirportRecord[] = [
  {
    id: 'jc-01',
    slug: 'edgenova',
    rank: 1,
    tier: 'primary',
    name: '边缘节点',
    englishName: 'EdgeNova',
    logo: '/images/airports/edgenova/logo.webp',
    tagline: '全线 IPLC 专线 · 200+ 节点 · 全节点 1x 倍率不限设备',
    description:
      '全线 IPLC 专线架构，覆盖 200+ 全球节点，全节点统一 1x 倍率且不限同时在线设备数，兼顾月付标准版、限时年付与不限时流量包。',
    introduction: {
      positioning:
        '边缘节点（EdgeNova）定位为全线 IPLC 专线型机场服务，重点面向对晚高峰连接质量、多终端并行以及海外 AI 与 4K 流媒体有持续需求的用户群体。',
      pricingAndPlans:
        '套餐结构覆盖月付、限时年付与不限时一次性流量包三种形态：主力「极界·标准套餐」为 120GB/月、月付 ¥22（使用优惠码 xk808 折后约 ¥17.6/月）；此外还提供限时年付档位及永久不限时流量包，适合按实际用量灵活选择。',
      routesAndNodes:
        '公开资料显示其全线采用 IPLC 专线架构，协议覆盖 V2Ray、Trojan 与 Shadowsocks，节点规模达 200+ 个，覆盖香港、日本、新加坡、美国等主流地区，全节点维持 1x 计费倍率。',
      clientsAndDevices:
        '兼容 Clash Verge Rev、Mihomo、FlClash、Shadowrocket 与 v2rayN，支持 Windows、macOS、iOS 与 Android 多平台，采用通用订阅链接导入，且不限制个人合理使用下的同时在线设备数量。',
      serviceHighlights:
        '核心亮点在于全节点统一 1x 倍率与不限设备数的组合，避免了高倍率节点暗中消耗流量的问题，并通过官网工单系统提供售后支持。',
      suitableScenarios:
        '适合需要长期主力线路的远程办公人员、开发者、多设备家庭用户，以及希望同时覆盖 ChatGPT（建议优先非香港节点）与 Netflix/Disney+ 的进阶用户。',
      beforeYouBuy:
        '暂不提供免费试用，且虚拟订阅服务无公开无理由退款承诺；优惠码 xk808 具有时效性，建议新用户先从单月「极界·标准套餐」入手确认本地网络适配情况后再考虑长周期方案。',
    },
    registrationUrl: 'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
    registrationUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    officialUrl: 'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
    couponCode: 'xk808',
    couponNote: '8 折优惠码（适用月付标准套餐等档位，以结算页实时生效为准）',
    status: 'normal',
    score: null,
    pricing: {
      monthlyMinCny: 22,
      discountedMonthlyMinCny: 17.6,
      currency: 'CNY',
      displayText: '¥22/月起（折后约 ¥17.6）',
      planSummary: '月付 120GB · 限时年付 · 不限时流量包',
    },
    plans: [
      {
        planName: '极界·标准套餐',
        billingCycle: '月付',
        price: '¥22/月',
        monthlyPrice: '¥22',
        traffic: '120 GB',
        trafficCycle: '每月',
        multiplier: '1x（全节点统一）',
        resetRule: '按月重置',
        coupon: 'xk808（8折后约 ¥17.6/月）',
        conditions: '高峰不降速，不限同时在线设备数',
      },
      {
        planName: '限时年付套餐',
        billingCycle: '年付',
        price: '¥89–¥98/年',
        annualPrice: '¥89–¥98',
        traffic: '以官网实时档位为准（公开档位含 45GB/月）',
        trafficCycle: '按月重置',
        multiplier: '1x',
        resetRule: '按月重置（公开资料提及支持 ¥10 手动重置）',
        conditions: '限时年付档位，具体配额与实时定价以结算页为准',
      },
      {
        planName: '不限时流量套餐',
        billingCycle: '一次性',
        price: '¥100/100GB · ¥168/200GB',
        oneTimePrice: '¥100 起',
        traffic: '100 GB / 200 GB',
        trafficCycle: '不限时',
        multiplier: '1x',
        resetRule: '一次性购买，不按月自动清零',
        validity: '用完为止',
        conditions: '适合低频备用或多线路互补，具体上架档位以官网为准',
      },
    ],
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    routes: ['全线 IPLC 专线'],
    lineTypes: ['IPLC'],
    nodeCount: '200+',
    regions: ['香港', '日本', '新加坡', '美国', '亚太主流', '欧美主流'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '不限同时在线设备数（仅限个人合理使用）',
    paymentMethods: [],
    streaming: ['Netflix', 'Disney+'],
    aiCompatibility: ['ChatGPT'],
    streamingNote: '基于品牌公开资料整理（非本站独立实测）；使用 ChatGPT 建议优先新加坡、日本或美国落地节点，避开香港节点。',
    servicePolicy: '个人多终端不限在线数，严禁公开分享订阅或恶意转售。',
    refundPolicy: '无公开无理由退款承诺，建议先选单月套餐验证。',
    trialPolicy: '无免费试用。',
    subscriptionImport: '支持通用订阅链接一键复制导入主流客户端（建议开启规则模式）。',
    supportChannel: '官网工单客服',
    planTypes: ['月付', '年付', '一次性套餐'],
    tags: ['全线 IPLC', '200+ 节点', '全节点 1x', '不限设备', '8折码 xk808'],
    boards: ['stability', 'value', 'popular', 'new'],
    reportUrl: '/airports/edgenova/',
    source: '品牌官方注册入口与公开资料整理（fanqiangjichang.cc / jichangssr.vip）',
    updatedAt: '2026-12-09',
    verificationStatus: 'verified',
    faq: [
      {
        question: '边缘节点 EdgeNova 的优惠码 xk808 如何使用？',
        answer: '通过本页官方注册入口完成注册后，在购买套餐结算页面输入 xk808 即可核验实时 8 折优惠（以结算页显示为准）。',
      },
      {
        question: '边缘节点是否限制同时在线设备数量？',
        answer: '公开资料显示其不限制个人合理使用范围内的同时在线设备数量，但禁止公开分享订阅链接或转售。',
      },
      {
        question: '边缘节点有不限时流量包吗？',
        answer: '有，公开资料包含 100GB 与 200GB 不限时一次性流量包，具体实时上架档位与价格以官网后台为准。',
      },
    ],
  },
  {
    id: 'jc-02',
    slug: 'jilianyun',
    rank: 2,
    tier: 'featured',
    name: '极连云',
    englishName: 'JiLianYun',
    logo: '/images/airports/jilianyun/logo.webp',
    tagline: '全 IPLC 专线 + 多站 BGP · 最高 2.5Gbps · 100GB–1TB 全档位',
    description:
      '全 IPLC 专线搭配多站 BGP 中转架构，覆盖 150+ 节点，提供 ¥18/月起 100GB 至 1TB 阶梯月付/年付套餐及 600GB 不限时大包。',
    introduction: {
      positioning:
        '极连云（JiLianYun）主打「全 IPLC 专线 + 多站 BGP 中转」双架构组合，定位于覆盖轻度日常到重度大流量需求的全档位主力机场。',
      pricingAndPlans:
        '套餐阶梯非常完整：月付从 ¥18（100GB/月）起步，向上覆盖 ¥32（200GB）、¥61（500GB）与 ¥122（1TB），全部配套对应年付价；另设 ¥96/年限时体验档（60GB/月）及 ¥399 一次性 600GB 不限时大包。',
      routesAndNodes:
        '采用全 IPLC 专线（公开标注最高 2.5Gbps 带宽）结合多站 BGP 中转，支持 V2Ray、Trojan、Shadowsocks 协议，节点数约 150+，全节点 1x 倍率且标注晚高峰不限速。',
      clientsAndDevices:
        '兼容 Clash Verge Rev、Mihomo、Shadowrocket、Stash 与 v2rayN，覆盖 Windows、macOS、iOS 与 Android，支持通用订阅，不限制同时使用客户端数量。',
      serviceHighlights:
        '提供专享优惠码 JLY888，并针对 1 年（8 折）、2 年（7 折）、3 年（6 折）设置多周期阶梯折扣，适合确定长期续费的大流量用户控制单位流量成本。',
      suitableScenarios:
        '适合每月流量消耗在 100GB 至 1TB 的高强度影音、下载、跨区协同用户，以及希望囤积 600GB 不限时流量包的低频长期用户。',
      beforeYouBuy:
        '品牌明确标注不接受退款服务且无免费试用；同时公开资料特别提醒福建、新疆地区用户在下单前需谨慎评估，建议所有新用户先从 ¥18 基础月付起步测试。',
    },
    registrationUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    officialUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    couponCode: 'JLY888',
    couponNote: '专享优惠码；另支持 1 年 8 折、2 年 7 折、3 年 6 折阶梯优惠',
    status: 'normal',
    score: null,
    pricing: {
      monthlyMinCny: 18,
      currency: 'CNY',
      displayText: '¥18/月起 · ¥96/年体验',
      planSummary: '100GB–1TB 月/年付 · 600GB 不限时',
    },
    plans: [
      {
        planName: '极连云·基础套餐',
        billingCycle: '月付 / 年付',
        price: '¥18/月 · ¥172.8/年',
        monthlyPrice: '¥18',
        annualPrice: '¥172.8',
        traffic: '100 GB',
        trafficCycle: '每月',
        multiplier: '1x（晚高峰不限速）',
        resetRule: '按月重置',
        coupon: 'JLY888',
      },
      {
        planName: '极连云·进阶套餐',
        billingCycle: '月付 / 年付',
        price: '¥32/月 · ¥307.2/年',
        monthlyPrice: '¥32',
        annualPrice: '¥307.2',
        traffic: '200 GB',
        trafficCycle: '每月',
        multiplier: '1x',
        resetRule: '按月重置',
      },
      {
        planName: '极连云·旗舰套餐',
        billingCycle: '月付 / 年付',
        price: '¥61/月 · ¥585.6/年',
        monthlyPrice: '¥61',
        annualPrice: '¥585.6',
        traffic: '500 GB',
        trafficCycle: '每月',
        multiplier: '1x',
        resetRule: '按月重置',
      },
      {
        planName: '极连云·尊享套餐',
        billingCycle: '月付 / 年付',
        price: '¥122/月 · ¥1171.2/年',
        monthlyPrice: '¥122',
        annualPrice: '¥1171.2',
        traffic: '1.0 TB',
        trafficCycle: '每月',
        multiplier: '1x',
        resetRule: '按月重置',
      },
      {
        planName: '限时年付套餐体验',
        billingCycle: '年付',
        price: '¥96/年',
        annualPrice: '¥96',
        traffic: '60 GB',
        trafficCycle: '每月',
        multiplier: '1x',
        resetRule: '按月重置',
      },
      {
        planName: '极连云·不限时套餐',
        billingCycle: '一次性',
        price: '¥399',
        oneTimePrice: '¥399',
        traffic: '600 GB',
        trafficCycle: '不限时',
        multiplier: '1x',
        resetRule: '一次性大额按量包，不自动重置',
        validity: '用完为止',
      },
    ],
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    routes: ['全 IPLC 专线（最高 2.5Gbps）', '多站 BGP 中转'],
    lineTypes: ['IPLC', 'BGP', '中转'],
    nodeCount: '150+',
    regions: ['亚太主流', '欧美主流'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'Stash', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '不限同时使用客户端数量',
    paymentMethods: [],
    streaming: ['Netflix', 'Disney+', 'TikTok'],
    aiCompatibility: ['ChatGPT'],
    streamingNote: '基于品牌公开资料（原生 IP 解锁主流流媒体与 ChatGPT/TikTok），非本站独立实测结果。',
    refundPolicy: '明确不接受退款服务；福建、新疆地区用户下单前建议谨慎评估。',
    trialPolicy: '无免费试用，建议先购 ¥18 基础月付验证。',
    subscriptionImport: '支持通用订阅链接导入主流客户端。',
    supportChannel: '官网工单客服',
    planTypes: ['月付', '年付', '一次性套餐'],
    tags: ['全 IPLC + BGP', '最高 2.5Gbps', '1TB 大流量', '600GB 不限时', '优惠码 JLY888'],
    boards: ['stability', 'value', 'popular', 'new'],
    reportUrl: '/airports/jilianyun/',
    source: '品牌官方注册入口与公开资料整理（fanqiangjichang.cc / jichangssr.vip）',
    updatedAt: '2026-12-09',
    verificationStatus: 'verified',
    faq: [
      {
        question: '极连云支持退款吗？',
        answer: '公开资料明确标注极连云不接受退款服务，首次使用建议先选择 ¥18 基础月付测试本地线路情况。',
      },
      {
        question: '极连云有哪些长周期优惠？',
        answer: '除优惠码 JLY888 外，公开资料提及 1 年付 8 折、2 年付 7 折、3 年付 6 折的阶梯折扣（以结算页为准）。',
      },
    ],
  },
  {
    id: 'jc-03',
    slug: 'guangnianti',
    rank: 3,
    tier: 'featured',
    name: '光年梯',
    englishName: 'Lightyear',
    logo: '/images/airports/guangnianti/logo.webp',
    tagline: '全程 IPLC 物理专线 · VLESS/Hysteria2 前沿协议 · 可选独享专线',
    description:
      '全程 IPLC 物理专线架构（最高 2.5Gbps），支持 VLESS、Trojan 与 Hysteria2 协议，全节点 1x 倍率不限设备，兼顾入门 ¥18/月与独享私人专线。',
    introduction: {
      positioning:
        '光年梯（Lightyear）聚焦全程 IPLC 物理专线与现代传输协议栈，同时强调无日志隐私策略与 AES-256 加密，兼顾个人日常与高端独享专线需求。',
      pricingAndPlans:
        '常规套餐包含入门版 ¥18/月（110GB）、晋级版 ¥34/月（220GB）、专业版 ¥68/月（450GB）与至尊版 ¥130/月（900GB），均配对应年付价；另设 ¥89/年限时年付（50GB/月，每 30 天按购买日重置）及 ¥680/月独享私人专线（500GB/月）。',
      routesAndNodes:
        '采用全程 IPLC 物理专线（公开标注最高 2.5Gbps），协议支持 VLESS、Trojan 与 Hysteria2，覆盖 120+ 全球主流节点，全节点 1x 倍率。',
      clientsAndDevices:
        '除 Clash Verge Rev、Mihomo、FlClash、Shadowrocket 外，还良好适配 sing-box 与 Hiddify 等新一代内核客户端，支持 Win/Mac/iOS/Android 且不限同时在线客户端数量。',
      serviceHighlights:
        '提供 8 折优惠码 GNT80（公开资料提及可叠加 1/2/3 年长周期阶梯折扣），并罕见地在同一体系内提供面向企业或重度用户的独享私人专线节点档位。',
      suitableScenarios:
        '适合偏好 VLESS / Hysteria2 现代协议的技术用户、注重无日志隐私策略的用户，以及有 450GB–900GB 高流量或独享专线需求的团队。',
      beforeYouBuy:
        '品牌明确标注不提供退款服务且无免费试用；购买年付或高阶档位前建议先体验 ¥18 入门版月付，并确保所用客户端支持 VLESS / Hysteria2 协议。',
    },
    registrationUrl: 'https://gnt001.gntvipaff.cc/#/?code==5bgItxnH',
    officialUrl: 'https://gnt001.gntvipaff.cc/#/?code==5bgItxnH',
    couponCode: 'GNT80',
    couponNote: '8 折优惠码（公开资料提及可与 1/2/3 年长周期折扣叠加，以结算页为准）',
    status: 'normal',
    score: null,
    pricing: {
      monthlyMinCny: 18,
      discountedMonthlyMinCny: 14.4,
      currency: 'CNY',
      displayText: '¥18/月起 · ¥89/年限时',
      planSummary: '110GB–900GB 月/年付 · 可选独享专线',
    },
    plans: [
      {
        planName: '光年梯 入门版',
        billingCycle: '月付 / 年付',
        price: '¥18/月 · ¥172.8/年',
        monthlyPrice: '¥18',
        annualPrice: '¥172.8',
        traffic: '110 GB',
        trafficCycle: '每月',
        multiplier: '1x（晚高峰不限速）',
        resetRule: '按月重置',
        coupon: 'GNT80（8折）',
      },
      {
        planName: '光年梯 晋级版',
        billingCycle: '月付 / 年付',
        price: '¥34/月 · ¥326.4/年',
        monthlyPrice: '¥34',
        annualPrice: '¥326.4',
        traffic: '220 GB',
        trafficCycle: '每月',
        multiplier: '1x',
        resetRule: '按月重置',
      },
      {
        planName: '光年梯 专业版',
        billingCycle: '月付 / 年付',
        price: '¥68/月 · ¥652.8/年',
        monthlyPrice: '¥68',
        annualPrice: '¥652.8',
        traffic: '450 GB',
        trafficCycle: '每月',
        multiplier: '1x',
        resetRule: '按月重置',
      },
      {
        planName: '光年梯 至尊版',
        billingCycle: '月付 / 年付',
        price: '¥130/月 · ¥1248/年',
        monthlyPrice: '¥130',
        annualPrice: '¥1248',
        traffic: '900 GB',
        trafficCycle: '每月',
        multiplier: '1x',
        resetRule: '按月重置',
      },
      {
        planName: '年付限时套餐',
        billingCycle: '年付',
        price: '¥89/年',
        annualPrice: '¥89',
        traffic: '50 GB',
        trafficCycle: '每月',
        multiplier: '1x',
        resetRule: '每 30 天按购买日重置',
      },
      {
        planName: '独享私人专线节点',
        billingCycle: '月付',
        price: '¥680/月',
        monthlyPrice: '¥680',
        traffic: '500 GB',
        trafficCycle: '每月（独享带宽）',
        multiplier: '1x',
      },
    ],
    protocols: ['VLESS', 'Trojan', 'Hysteria2'],
    routes: ['全程 IPLC 物理专线（最高 2.5Gbps）', '可选独享私人专线'],
    lineTypes: ['IPLC'],
    nodeCount: '120+',
    regions: ['亚太主流', '欧美主流'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'sing-box', 'Hiddify'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '不限同时在线客户端数量',
    paymentMethods: [],
    streaming: ['Netflix', 'Disney+', 'TikTok'],
    aiCompatibility: ['ChatGPT'],
    streamingNote: '基于品牌公开资料（原生 IP 解锁主流 4K 流媒体与 ChatGPT/TikTok），非本站独立实测结果。',
    servicePolicy: '强调无日志隐私政策与 AES-256 加密传输。',
    refundPolicy: '明确标注不提供退款服务。',
    trialPolicy: '无免费试用，建议先选入门版月付。',
    subscriptionImport: '支持 Mihomo / sing-box / Shadowrocket 通用订阅导入。',
    supportChannel: '官网工单系统',
    planTypes: ['月付', '年付'],
    tags: ['IPLC 物理专线', 'VLESS / Hysteria2', '独享专线可选', '8折码 GNT80'],
    boards: ['stability', 'value', 'popular', 'new'],
    reportUrl: '/airports/guangnianti/',
    source: '品牌官方注册入口与公开资料整理（fanqiangjichang.cc / jichangssr.vip）',
    updatedAt: '2026-12-09',
    verificationStatus: 'verified',
    faq: [
      {
        question: '光年梯支持 Hysteria2 和 VLESS 吗？',
        answer: '支持，公开资料明确标注支持 VLESS、Trojan 与 Hysteria2，推荐使用 Clash Verge Rev、Mihomo、sing-box 或 Shadowrocket 导入。',
      },
      {
        question: '光年梯年付限时套餐的流量如何重置？',
        answer: '¥89/年限时套餐每月提供 50GB 流量，按购买日每 30 天重置一次。',
      },
    ],
  },
  {
    id: 'jc-04',
    slug: 'sujie',
    rank: 4,
    tier: 'standard',
    name: '速界',
    englishName: 'SpeedWorld',
    logo: '/images/airports/sujie/logo.webp',
    tagline: 'IEPL 企业级专线 · 跨服游戏与主机优化 · 四周期全披露',
    description:
      'IEPL 企业级专线架构，覆盖 160+ 亚太与欧美节点，针对低丢包跨服游戏及 PS/Xbox 主机多端优化，完整公开月/季/半年/年付阶梯价格。',
    introduction: {
      positioning:
        '速界（SpeedWorld）以 IEPL 企业级专线为核心，侧重低丢包跨服游戏联机、主机加速以及 4K/8K 高码率流媒体播放场景。',
      pricingAndPlans:
        '是 12 家品牌中极少数完整披露月付、季付、半年付与年付全周期报价的服务：极速版 150GB/月（月付 ¥25 / 季付 ¥71 / 半年付 ¥135 / 年付 ¥255），向上延伸至超速版 300GB、光速版 600GB 与跃迁版 1200GB。',
      routesAndNodes:
        '采用 IEPL 企业级专线，协议支持 V2Ray 与 Trojan，公开节点规模 160+，覆盖亚太与欧美主流地区，具体节点倍率以官网实时标注为准。',
      clientsAndDevices:
        '兼容 Clash Verge Rev、Mihomo、FlClash、Shadowrocket 与 v2rayN，除 Win/Mac/iOS/Android 外还支持路由器及 PS/Xbox 主机场景，不限同时在线设备数。',
      serviceHighlights:
        '多周期价格透明度高，月付到年付均有清晰折算梯度，并配套专享优惠码 sujie888，方便不同周期预算的用户提前核算成本。',
      suitableScenarios:
        '适合有跨服主机/PC 游戏加速需求、4K/8K 影音观看习惯或每月需要 150GB–1200GB 较大流量的进阶与家庭用户。',
      beforeYouBuy:
        '无免费试用及公开无理由退款条款；优惠码 sujie888 的具体折扣比例以结算页为准，首次使用建议先选月付极速版（¥25）验证游戏延迟与丢包表现。',
    },
    registrationUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    officialUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    couponCode: 'sujie888',
    couponNote: '专享优惠码（具体折扣比例以结算页实时显示为准）',
    status: 'normal',
    score: null,
    pricing: {
      monthlyMinCny: 25,
      currency: 'CNY',
      displayText: '¥25/月起（150GB）',
      planSummary: '150GB–1200GB · 月/季/半年/年付齐全',
    },
    plans: [
      {
        planName: '极速版',
        billingCycle: '月 / 季 / 半年 / 年付',
        price: '¥25/月 · ¥71/季 · ¥135/半年 · ¥255/年',
        monthlyPrice: '¥25',
        quarterlyPrice: '¥71',
        semiAnnualPrice: '¥135',
        annualPrice: '¥255',
        traffic: '150 GB',
        trafficCycle: '每月',
        multiplier: '以官网实时节点标注为准',
        coupon: 'sujie888',
      },
      {
        planName: '超速版',
        billingCycle: '月 / 季 / 半年 / 年付',
        price: '¥50/月 · ¥142/季 · ¥270/半年 · ¥510/年',
        monthlyPrice: '¥50',
        quarterlyPrice: '¥142',
        semiAnnualPrice: '¥270',
        annualPrice: '¥510',
        traffic: '300 GB',
        trafficCycle: '每月',
      },
      {
        planName: '光速版',
        billingCycle: '月 / 季 / 半年 / 年付',
        price: '¥100/月 · ¥285/季 · ¥540/半年 · ¥1020/年',
        monthlyPrice: '¥100',
        quarterlyPrice: '¥285',
        semiAnnualPrice: '¥540',
        annualPrice: '¥1020',
        traffic: '600 GB',
        trafficCycle: '每月',
      },
      {
        planName: '跃迁版',
        billingCycle: '月 / 季 / 年付',
        price: '¥200/月 · ¥570/季 · ¥2040/年',
        monthlyPrice: '¥200',
        quarterlyPrice: '¥570',
        annualPrice: '¥2040',
        traffic: '1200 GB',
        trafficCycle: '每月',
      },
    ],
    protocols: ['V2Ray', 'Trojan'],
    routes: ['IEPL 企业级专线'],
    lineTypes: ['IEPL'],
    nodeCount: '160+',
    regions: ['亚太主流', '欧美主流'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android', '路由器 / PS / Xbox'],
    deviceLimit: '不限同时在线设备数（含 PS/Xbox）',
    paymentMethods: [],
    streaming: ['Netflix', 'Disney+'],
    aiCompatibility: ['ChatGPT', 'Claude'],
    streamingNote: '基于品牌公开资料（支持主流地区访问 ChatGPT/Claude 及 4K/8K 流媒体），非本站独立实测。',
    refundPolicy: '无公开无理由退款条款，建议先购月付极速版试测。',
    trialPolicy: '无免费试用。',
    subscriptionImport: '支持通用订阅导入，支持路由器与主机代理配置。',
    supportChannel: '官网工单系统',
    planTypes: ['月付', '季付', '半年付', '年付'],
    tags: ['IEPL 专线', '160+ 节点', '主机/游戏优化', '全周期报价'],
    boards: ['stability', 'popular', 'new'],
    reportUrl: '/airports/sujie/',
    source: '品牌官方注册入口与公开资料整理（fanqiangjichang.cc / jichangssr.vip）',
    updatedAt: '2026-12-09',
    verificationStatus: 'verified',
    faq: [
      {
        question: '速界支持季付和半年付吗？',
        answer: '支持，极速版、超速版、光速版均公开了月付、季付、半年付与年付四档价格。',
      },
      {
        question: '速界可以在 PS/Xbox 游戏主机上使用吗？',
        answer: '公开资料显示支持路由器与主机代理场景，且不限制同时在线设备数。',
      },
    ],
  },
  {
    id: 'jc-05',
    slug: 'kuaili',
    rank: 5,
    tier: 'standard',
    name: '快狸',
    englishName: 'KuaiLi',
    logo: '/images/airports/kuaili/logo.webp',
    tagline: '¥15/月低门槛 · BGP 三网优化 + 专线备份 · 新手一键订阅',
    description:
      '主打新手友好与高性价比，采用 BGP 三网优化中转搭配专线备份，提供 ¥15/月 50GB 小包至 500GB 多档月付套餐，不限在线设备数。',
    introduction: {
      positioning:
        '快狸（KuaiLi）面向首次接触订阅代理的新手与预算敏感型用户，以低月付门槛、简洁注册流程和一键订阅体验为核心特色。',
      pricingAndPlans:
        '月付起步档「月猩小包」仅需 ¥15/月（50GB），进阶档位依次为小狸基础版 ¥22/月（100GB）、灵狸标准版 ¥35/月（250GB）与夜狸强化版 ¥95/月（500GB），公开资料亦提及支持不限时流量包（具体以官网上架为准）。',
      routesAndNodes:
        '采用 BGP 三网优化中转结合专线备份方案，支持 V2Ray 与 Shadowsocks 协议，节点数约 140+，覆盖美国、日本、新加坡等主流地区。',
      clientsAndDevices:
        '兼容 Clash Verge Rev、Mihomo、FlClash、Shadowrocket 与 v2rayN，全平台覆盖，主打一键订阅导入，且不限制同时在线设备数。',
      serviceHighlights:
        '拥有清晰的 50GB–500GB 月付梯度与专享优惠码 kl888，适合从低成本小包开始试错并按需升级。',
      suitableScenarios:
        '适合刚入门的个人用户、轻中度日常网页浏览与 ChatGPT/Claude 日常查询用户，以及需要低成本备用订阅的多线用户。',
      beforeYouBuy:
        '无免费试用及公开无理由退款承诺；BGP 中转与专线备份的实际节点倍率以官网实时标注为准，建议先买 ¥15 月猩小包体验。',
    },
    registrationUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    officialUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    couponCode: 'kl888',
    couponNote: '专享优惠码（具体折扣以官网结算页为准）',
    status: 'normal',
    score: null,
    pricing: {
      monthlyMinCny: 15,
      currency: 'CNY',
      displayText: '¥15/月起（50GB）',
      planSummary: '50GB–500GB 四档月付 · 优惠码 kl888',
    },
    plans: [
      {
        planName: '月猩小包',
        billingCycle: '月付',
        price: '¥15/月',
        monthlyPrice: '¥15',
        traffic: '50 GB',
        trafficCycle: '每月',
        multiplier: '以官网实时标注为准',
        coupon: 'kl888',
      },
      {
        planName: '小狸基础版',
        billingCycle: '月付',
        price: '¥22/月',
        monthlyPrice: '¥22',
        traffic: '100 GB',
        trafficCycle: '每月',
      },
      {
        planName: '灵狸标准版',
        billingCycle: '月付',
        price: '¥35/月',
        monthlyPrice: '¥35',
        traffic: '250 GB',
        trafficCycle: '每月',
      },
      {
        planName: '夜狸强化版',
        billingCycle: '月付',
        price: '¥95/月',
        monthlyPrice: '¥95',
        traffic: '500 GB',
        trafficCycle: '每月',
      },
    ],
    protocols: ['V2Ray', 'Shadowsocks'],
    routes: ['BGP 三网优化中转', '专线备份'],
    lineTypes: ['BGP', '中转'],
    nodeCount: '140+',
    regions: ['日本', '新加坡', '美国', '亚太主流'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '不限同时在线设备数',
    paymentMethods: [],
    streaming: ['Netflix', 'Disney+'],
    aiCompatibility: ['ChatGPT', 'Claude'],
    streamingNote: '基于品牌公开资料（支持美/日/新节点访问 ChatGPT、Claude 及主流流媒体），非本站独立实测。',
    refundPolicy: '无公开无理由退款承诺，建议先选 ¥15 月猩小包测试。',
    trialPolicy: '无免费试用。',
    subscriptionImport: '支持一键订阅与通用订阅链接导入。',
    supportChannel: '官网工单系统',
    planTypes: ['月付', '一次性套餐'],
    tags: ['¥15 低门槛', 'BGP + 专线备份', '新手一键订阅', '不限设备'],
    boards: ['value', 'popular', 'new'],
    reportUrl: '/airports/kuaili/',
    source: '品牌官方注册入口与公开资料整理（fanqiangjichang.cc / jichangssr.vip）',
    updatedAt: '2026-12-09',
    verificationStatus: 'verified',
    faq: [
      {
        question: '快狸最低月付套餐是多少？',
        answer: '起步档「月猩小包」为 ¥15/月，包含 50GB 月流量，适合首次测试。',
      },
    ],
  },
  {
    id: 'jc-06',
    slug: 'kexinyun',
    rank: 6,
    tier: 'standard',
    name: '可信云',
    englishName: 'Kosing Cloud',
    logo: '/images/airports/kexinyun/logo.webp',
    tagline: '隐私优先 · IEPL 专线 · VLESS/Trojan · 支持匿名支付',
    description:
      '注重隐私与加密传输的 IEPL 专线服务，支持 VLESS/Trojan 现代协议与匿名支付，提供 ¥15/月小流量包、¥96/年付及 150GB–600GB 常规档。',
    introduction: {
      positioning:
        '可信云（Kosing Cloud）定位为隐私优先型 IEPL 专线机场，重点突出无日志策略、强加密协议栈以及匿名支付支持。',
      pricingAndPlans:
        '提供 ¥15/月（60GB/月，对应年付 ¥96）的轻量小流量包，以及基础版 ¥25/月（150GB）、标准版 ¥50/月（300GB）与专业版 ¥100/月（600GB），配合 8 折优惠码 kxy80 进一步降低成本。',
      routesAndNodes:
        '采用 IEPL 专线架构，协议支持 VLESS 与 Trojan，公开节点数约 110+，覆盖美国、日本、新加坡等主流地区。',
      clientsAndDevices:
        '兼容 Clash Verge Rev、Mihomo、Shadowrocket、v2rayN 及 sing-box 等支持现代协议的客户端，覆盖 Windows、macOS、iOS 与 Android。',
      serviceHighlights:
        '在同价位 IEPL 品牌中罕见明确提及匿名支付与无日志策略，兼顾低门槛年付（¥96/年）与中高流量月付档位。',
      suitableScenarios:
        '适合看重隐私保护、偏好 VLESS/Trojan 现代协议以及需要 ¥15 月付或 ¥96 年付高性价比专线方案的个人用户。',
      beforeYouBuy:
        '无免费试用及公开无理由退款条款；使用优惠码 kxy80 时请留意适用套餐范围，同时在线设备数以官网实时条款为准。',
    },
    registrationUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    officialUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    couponCode: 'kxy80',
    couponNote: '8 折优惠码（下单前请核对适用套餐档位）',
    status: 'normal',
    score: null,
    pricing: {
      monthlyMinCny: 15,
      discountedMonthlyMinCny: 12,
      currency: 'CNY',
      displayText: '¥15/月起 · ¥96/年',
      planSummary: '60GB–600GB 月付 · ¥96 年付小包',
    },
    plans: [
      {
        planName: '月付小流量包',
        billingCycle: '月付 / 年付',
        price: '¥15/月 · ¥96/年',
        monthlyPrice: '¥15',
        annualPrice: '¥96',
        traffic: '60 GB',
        trafficCycle: '每月',
        multiplier: '以官网实时标注为准',
        coupon: 'kxy80（8折）',
      },
      {
        planName: '基础版',
        billingCycle: '月付',
        price: '¥25/月',
        monthlyPrice: '¥25',
        traffic: '150 GB',
        trafficCycle: '每月',
      },
      {
        planName: '标准版',
        billingCycle: '月付',
        price: '¥50/月',
        monthlyPrice: '¥50',
        traffic: '300 GB',
        trafficCycle: '每月',
      },
      {
        planName: '专业版',
        billingCycle: '月付',
        price: '¥100/月',
        monthlyPrice: '¥100',
        traffic: '600 GB',
        trafficCycle: '每月',
      },
    ],
    protocols: ['VLESS', 'Trojan'],
    routes: ['IEPL 专线'],
    lineTypes: ['IEPL'],
    nodeCount: '110+',
    regions: ['日本', '新加坡', '美国', '亚太主流'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'sing-box'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台支持（具体并发数以官网条款为准）',
    paymentMethods: ['匿名支付'],
    streaming: ['Netflix', 'Disney+'],
    aiCompatibility: ['ChatGPT'],
    streamingNote: '基于品牌公开资料（常见美/日/新节点支持 AI 与主流流媒体），非本站独立实测。',
    servicePolicy: '强调无日志政策与强加密传输，支持匿名支付方式。',
    refundPolicy: '无公开无理由退款条款。',
    trialPolicy: '无免费试用。',
    subscriptionImport: '支持 Mihomo / sing-box / Shadowrocket 通用订阅导入。',
    supportChannel: '官网工单系统',
    planTypes: ['月付', '年付'],
    tags: ['IEPL 专线', 'VLESS / Trojan', '匿名支付', '8折码 kxy80'],
    boards: ['value', 'new'],
    reportUrl: '/airports/kexinyun/',
    source: '品牌官方注册入口与公开资料整理（fanqiangjichang.cc / jichangssr.vip）',
    updatedAt: '2026-12-09',
    verificationStatus: 'verified',
    faq: [
      {
        question: '可信云支持哪些现代协议？',
        answer: '公开资料标注支持 VLESS 与 Trojan 协议，推荐使用 Clash Verge Rev、Mihomo、sing-box 或 Shadowrocket。',
      },
    ],
  },
  {
    id: 'jc-07',
    slug: 'yunjiexian',
    rank: 7,
    tier: 'standard',
    name: '云界线',
    englishName: 'YunJieXian',
    logo: '/images/airports/yunjiexian/logo.webp',
    tagline: 'IEPL 基础专线 · 7 折后约 ¥15.4/月起 · 轻量日常与备用之选',
    description:
      '主打 IEPL 基础专线与亲民月付门槛，原价 ¥22/月使用 7 折优惠码 yjx888 后约 ¥15.4/月起，覆盖 120+ 节点，适合轻量日常与备用线路。',
    introduction: {
      positioning:
        '云界线（YunJieXian）定位于实用型 IEPL 基础专线机场，强调较低的月付入门成本与稳健的基础连通体验，适合轻量主力或第二条备用线。',
      pricingAndPlans:
        '公开主推 IEPL 基础方案原价 ¥22/月，配合 7 折优惠码 yjx888 折后约 ¥15.4/月起；具体流量配额与更多周期档位以登录官网后台后实时显示为准。',
      routesAndNodes:
        '采用 IEPL 基础专线架构，协议支持 Shadowsocks 与 Trojan，公开节点规模 120+，涵盖美国、日本、新加坡等常用节点地区。',
      clientsAndDevices:
        '兼容 Clash Verge Rev、Mihomo、FlClash、Shadowrocket 与 v2rayN，支持桌面与移动端全平台通用订阅导入。',
      serviceHighlights:
        '结合 7 折优惠后在 IEPL 专线阵营中具备较高的价格亲和力，官方注册入口已实测支持线路自动检测与邀请码自动预填。',
      suitableScenarios:
        '适合预算控制在 ¥15 左右、需要 IEPL 基础专线用于日常资料检索、AI 工具查询或作为主力机场备用订阅的用户。',
      beforeYouBuy:
        '无免费试用及公开无理由退款承诺；因具体流量档位需登录后台查看，建议注册后核对当前套餐流量与倍率再下单月付。',
    },
    registrationUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    officialUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    couponCode: 'yjx888',
    couponNote: '7 折优惠码（原价 ¥22/月折后约 ¥15.4/月起，以结算页为准）',
    status: 'normal',
    score: null,
    pricing: {
      monthlyMinCny: 22,
      discountedMonthlyMinCny: 15.4,
      currency: 'CNY',
      displayText: '¥22/月（7折约 ¥15.4）',
      planSummary: 'IEPL 基础方案 · 7折码 yjx888',
    },
    plans: [
      {
        planName: 'IEPL 基础方案',
        billingCycle: '月付',
        price: '¥22/月（7折后约 ¥15.4/月）',
        monthlyPrice: '¥22',
        traffic: '以官网实时档位为准',
        trafficCycle: '每月',
        multiplier: '以官网实时标注为准',
        coupon: 'yjx888（7折）',
      },
    ],
    protocols: ['Shadowsocks', 'Trojan'],
    routes: ['IEPL 基础专线'],
    lineTypes: ['IEPL'],
    nodeCount: '120+',
    regions: ['日本', '新加坡', '美国', '亚太主流'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台支持（并发限制以官网条款为准）',
    paymentMethods: [],
    streaming: ['Netflix', 'Disney+'],
    aiCompatibility: ['ChatGPT'],
    streamingNote: '基于品牌公开资料（美/日/新节点支持基础 AI 与流媒体），非本站独立实测。',
    refundPolicy: '无公开无理由退款承诺，建议先月付验证。',
    trialPolicy: '无免费试用。',
    subscriptionImport: '支持通用订阅链接导入主流客户端。',
    supportChannel: '官网工单客服',
    planTypes: ['月付'],
    tags: ['IEPL 基础专线', '120+ 节点', '7折码 yjx888', '备用线优选'],
    boards: ['value', 'new'],
    reportUrl: '/airports/yunjiexian/',
    source: '品牌官方注册入口与公开资料整理（fanqiangjichang.cc / jichangssr.vip）',
    updatedAt: '2026-12-09',
    verificationStatus: 'verified',
    faq: [
      {
        question: '云界线的优惠码是什么？',
        answer: '公开优惠码为 yjx888（7 折），原价 ¥22/月的基础方案折后约 ¥15.4/月起，以结算页为准。',
      },
    ],
  },
  {
    id: 'jc-08',
    slug: 'dalaoyun',
    rank: 8,
    tier: 'standard',
    name: '大佬云',
    englishName: 'DaLaoYun',
    logo: '/images/airports/dalaoyun/logo.webp',
    tagline: '多线 IEPL + 多地 BGP · 180+ 节点 · 家庭多端共享',
    description:
      '多线 IEPL 专线与多地 BGP 混合架构，覆盖 180+ 全球主流节点，支持家庭多终端同时在线，原价 ¥23/月配 7 折码 dly88 约 ¥16.1/月起。',
    introduction: {
      positioning:
        '大佬云（DaLaoYun）定位为多终端家庭共享与多线冗余型专线服务，以较大的节点规模（180+）和多线 IEPL + BGP 混合接入见长。',
      pricingAndPlans:
        '公开起步档为多线 IEPL 方案，原价 ¥23/月，使用 7 折优惠码 dly88 后折后约 ¥16.1/月起；更多流量与周期档位需登录后在套餐页查看。',
      routesAndNodes:
        '采用多线 IEPL 专线叠加多地 BGP 节点架构，协议支持 Shadowsocks 与 Trojan，节点总数达 180+，在 12 家品牌中节点覆盖规模位居前列。',
      clientsAndDevices:
        '兼容 Clash Verge Rev、Mihomo、Shadowrocket 与 v2rayN，全平台支持，公开资料重点标注适合家庭多终端同时在线共享使用。',
      serviceHighlights:
        '180+ 节点池在多设备并发时具备更好的分流余地，7 折后 ¥16.1/月起的定价也适合多人平摊或家庭多端使用。',
      suitableScenarios:
        '适合电脑、手机、平板及电视盒子同时在线的家庭用户，以及希望在 180+ 节点中灵活切换地区进行 4K 流媒体与 AI 访问的用户。',
      beforeYouBuy:
        '公开资料提醒网络上存在同名高仿钓鱼站点，请务必通过本站核验后的官方注册入口访问；无免费试用及公开退款承诺，建议先选月付。',
    },
    registrationUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    officialUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    couponCode: 'dly88',
    couponNote: '7 折优惠码（原价 ¥23/月折后约 ¥16.1/月起，存在时效性）',
    status: 'normal',
    score: null,
    pricing: {
      monthlyMinCny: 23,
      discountedMonthlyMinCny: 16.1,
      currency: 'CNY',
      displayText: '¥23/月（7折约 ¥16.1）',
      planSummary: '多线 IEPL 起步档 · 7折码 dly88',
    },
    plans: [
      {
        planName: '多线 IEPL 起步档',
        billingCycle: '月付',
        price: '¥23/月（7折后约 ¥16.1/月）',
        monthlyPrice: '¥23',
        traffic: '以官网实时档位为准',
        trafficCycle: '每月',
        multiplier: '以官网实时标注为准',
        coupon: 'dly88（7折）',
      },
    ],
    protocols: ['Shadowsocks', 'Trojan'],
    routes: ['多线 IEPL 专线', '多地 BGP'],
    lineTypes: ['IEPL', 'BGP'],
    nodeCount: '180+',
    regions: ['亚太主流', '欧美主流'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '支持家庭多终端同时在线使用',
    paymentMethods: [],
    streaming: ['Netflix', 'Disney+'],
    aiCompatibility: ['ChatGPT'],
    streamingNote: '基于品牌公开资料（支持主流 4K 流媒体与 AI 多端并发），非本站独立实测。',
    refundPolicy: '无公开无理由退款承诺，建议先月付验证。',
    trialPolicy: '无免费试用。',
    subscriptionImport: '支持通用订阅链接导入主流客户端。',
    supportChannel: '官网工单客服',
    planTypes: ['月付'],
    tags: ['多线 IEPL + BGP', '180+ 节点', '家庭多端共享', '7折码 dly88'],
    boards: ['stability', 'popular', 'new'],
    reportUrl: '/airports/dalaoyun/',
    source: '品牌官方注册入口与公开资料整理（fanqiangjichang.cc / jichangssr.vip）',
    updatedAt: '2026-12-09',
    verificationStatus: 'verified',
    faq: [
      {
        question: '大佬云如何避免误入高仿站点？',
        answer: '请直接通过本页核验后的官方注册入口访问，并留意自动填入的邀请码信息。',
      },
    ],
  },
  {
    id: 'jc-09',
    slug: 'huanqiuti',
    rank: 9,
    tier: 'standard',
    name: '环球梯',
    englishName: 'HuanQiuTi',
    logo: '/images/airports/huanqiuti/logo.webp',
    tagline: 'BGP 中转 + IEPL 专线 · 上手简单 · 7 折约 ¥15.4/月起',
    description:
      'BGP 中转搭配 IEPL 专线混合架构，覆盖 100+ 主流热门地区节点，配置门槛低，原价 ¥22/月配 7 折码 HQ66 约 ¥15.4/月起。',
    introduction: {
      positioning:
        '环球梯（HuanQiuTi）定位为易上手、低门槛的日常轻办公与网页浏览型机场，通过主流热门节点覆盖降低新手选节点复杂度。',
      pricingAndPlans:
        '公开入门档原价 ¥22/月，配合 7 折优惠码 HQ66 折后约 ¥15.4/月起；完整流量档位与续费周期以登录后台套餐页为准。',
      routesAndNodes:
        '采用 BGP 中转与 IEPL 专线混合架构，支持 Shadowsocks 与 Trojan 协议，节点数约 100+，聚焦亚太与欧美等主流热门地区（冷门小众国家覆盖较少）。',
      clientsAndDevices:
        '兼容 Clash Verge Rev、Mihomo、Shadowrocket 与 v2rayN，全平台通用订阅支持；官网认证页提供帮助文档与服务状态入口。',
      serviceHighlights:
        '节点分类清爽、入门成本低，配合 7 折码 HQ66 适合追求简单配置与日常稳定查阅资料的用户。',
      suitableScenarios:
        '适合轻度跨境办公、学术检索、日常高清视频播放及基础 AI 问答用户，无需频繁切换冷门国家节点。',
      beforeYouBuy:
        '如果你有冷门小众国家 IP 的特定需求，建议提前确认节点清单；无免费试用及公开退款承诺，首次建议月付体验。',
    },
    registrationUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    officialUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    couponCode: 'HQ66',
    couponNote: '7 折优惠码（原价 ¥22/月折后约 ¥15.4/月起，以结算页为准）',
    status: 'normal',
    score: null,
    pricing: {
      monthlyMinCny: 22,
      discountedMonthlyMinCny: 15.4,
      currency: 'CNY',
      displayText: '¥22/月（7折约 ¥15.4）',
      planSummary: 'BGP+IEPL 入门档 · 7折码 HQ66',
    },
    plans: [
      {
        planName: 'BGP+IEPL 入门档',
        billingCycle: '月付',
        price: '¥22/月（7折后约 ¥15.4/月）',
        monthlyPrice: '¥22',
        traffic: '以官网实时档位为准',
        trafficCycle: '每月',
        multiplier: '以官网实时标注为准',
        coupon: 'HQ66（7折）',
      },
    ],
    protocols: ['Shadowsocks', 'Trojan'],
    routes: ['BGP 中转', 'IEPL 专线'],
    lineTypes: ['BGP', 'IEPL', '中转'],
    nodeCount: '100+',
    regions: ['亚太主流', '欧美主流'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    paymentMethods: [],
    streaming: ['Netflix'],
    aiCompatibility: ['ChatGPT'],
    streamingNote: '基于品牌公开资料（支持轻办公、AI 查询与日常高清视频），非本站独立实测。',
    refundPolicy: '无公开无理由退款承诺，建议先月付验证。',
    trialPolicy: '无免费试用。',
    subscriptionImport: '支持通用订阅链接导入主流客户端。',
    supportChannel: '官网工单客服 / 帮助文档',
    planTypes: ['月付'],
    tags: ['BGP + IEPL', '100+ 热门节点', '新手友好', '7折码 HQ66'],
    boards: ['value', 'new'],
    reportUrl: '/airports/huanqiuti/',
    source: '品牌官方注册入口与公开资料整理（fanqiangjichang.cc / jichangssr.vip）',
    updatedAt: '2026-12-09',
    verificationStatus: 'verified',
    faq: [
      {
        question: '环球梯适合新手使用吗？',
        answer: '定位偏向新手与轻办公场景，热门节点集中、通用订阅配置简单，配合优惠码 HQ66 折后约 ¥15.4/月起。',
      },
    ],
  },
  {
    id: 'jc-10',
    slug: 'shandianshu',
    rank: 10,
    tier: 'standard',
    name: '闪电鼠',
    englishName: 'ShanDianShu',
    logo: '/images/airports/shandianshu/logo.webp',
    tagline: 'IEPL 双入口冗余专线 · 110+ 节点 · 7 折约 ¥15.4/月起',
    description:
      '采用 IEPL 双入口冗余架构降低单入口波动风险，覆盖 110+ 热门地区节点，原价 ¥22/月配 7 折码 sd88 约 ¥15.4/月起。',
    introduction: {
      positioning:
        '闪电鼠（ShanDianShu）主打「IEPL 双入口冗余」设计思路，旨在当单一入口机房出现波动时仍保持可用切换路径，面向注重日常连续性的办公与影音用户。',
      pricingAndPlans:
        '公开主线方案原价 ¥22/月，使用 7 折优惠码 sd88 后折后约 ¥15.4/月起，具体流量配额与长周期方案可在注册登录后于后台查看。',
      routesAndNodes:
        '采用 IEPL 双入口专线架构，支持 Shadowsocks 与 Trojan 协议，节点数约 110+，覆盖亚太与欧美等主流热门地区。',
      clientsAndDevices:
        '兼容 Clash Verge Rev、Mihomo、FlClash、Shadowrocket 与 v2rayN，支持全平台通用订阅，官网认证页附带使用教程入口。',
      serviceHighlights:
        '双入口冗余在晚高峰和运营商局部波动时具备更高的容错空间，结合 7 折码 sd88 兼顾了专线冗余与入门价格。',
      suitableScenarios:
        '适合需要稳定办公连接、日常 4K 高清流媒体播放及 AI 工具访问，且希望降低单点入口故障影响的用户。',
      beforeYouBuy:
        '无免费试用及公开无理由退款承诺，具体流量包与并发设备限制以官网实时套餐说明为准，建议先选月付实测本地三网表现。',
    },
    registrationUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    officialUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    couponCode: 'sd88',
    couponNote: '7 折优惠码（原价 ¥22/月折后约 ¥15.4/月起，以结算页为准）',
    status: 'normal',
    score: null,
    pricing: {
      monthlyMinCny: 22,
      discountedMonthlyMinCny: 15.4,
      currency: 'CNY',
      displayText: '¥22/月（7折约 ¥15.4）',
      planSummary: 'IEPL 双入口主线档 · 7折码 sd88',
    },
    plans: [
      {
        planName: 'IEPL 双入口主线档',
        billingCycle: '月付',
        price: '¥22/月（7折后约 ¥15.4/月）',
        monthlyPrice: '¥22',
        traffic: '以官网实时档位为准',
        trafficCycle: '每月',
        multiplier: '以官网实时标注为准',
        coupon: 'sd88（7折）',
      },
    ],
    protocols: ['Shadowsocks', 'Trojan'],
    routes: ['IEPL 双入口冗余专线'],
    lineTypes: ['IEPL'],
    nodeCount: '110+',
    regions: ['亚太主流', '欧美主流'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    paymentMethods: [],
    streaming: ['Netflix', 'Disney+'],
    aiCompatibility: ['ChatGPT'],
    streamingNote: '基于品牌公开资料（支持办公、AI 工具及 4K 高清流媒体），非本站独立实测。',
    refundPolicy: '无公开无理由退款承诺，建议先月付验证。',
    trialPolicy: '无免费试用。',
    subscriptionImport: '支持通用订阅链接导入主流客户端。',
    supportChannel: '官网工单客服',
    planTypes: ['月付'],
    tags: ['IEPL 双入口冗余', '110+ 节点', '4K 影音办公', '7折码 sd88'],
    boards: ['stability', 'value', 'new'],
    reportUrl: '/airports/shandianshu/',
    source: '品牌官方注册入口与公开资料整理（fanqiangjichang.cc / jichangssr.vip）',
    updatedAt: '2026-12-09',
    verificationStatus: 'verified',
    faq: [
      {
        question: '什么是闪电鼠的双入口冗余架构？',
        answer: '指节点接入端配置多路入口转发，在单一入口出现网络拥堵或波动时提供备用切换路径。',
      },
    ],
  },
  {
    id: 'jc-11',
    slug: 'liulianyun',
    rank: 11,
    tier: 'standard',
    name: '榴莲云',
    englishName: 'LiuLianYun',
    logo: '/images/airports/liulianyun/logo.webp',
    tagline: 'IPLC / IEPL 组合专线 · 节点分布均衡 · 7 折约 ¥16.8/月起',
    description:
      'IPLC 与 IEPL 组合专线架构，120+ 节点地区分布均衡，兼顾高清流媒体与日常浏览，原价 ¥24/月配 7 折码 ll88 约 ¥16.8/月起。',
    introduction: {
      positioning:
        '榴莲云（LiuLianYun）采用 IPLC 与 IEPL 组合专线策略，强调各主流地区的节点分布均衡性，面向日常高清流媒体与多地区访问需求。',
      pricingAndPlans:
        '公开主推 IPLC/IEPL 组合档原价 ¥24/月，使用 7 折优惠码 ll88 后折后约 ¥16.8/月起；具体流量档位与续费周期以官网后台为准。',
      routesAndNodes:
        '采用 IPLC / IEPL 组合专线，协议支持 Shadowsocks 与 Trojan，公开节点规模约 120+，涵盖美国、日本、新加坡等均衡分布的主流地区。',
      clientsAndDevices:
        '兼容 Clash Verge Rev、Mihomo、FlClash、Shadowrocket 与 v2rayN，全平台客户端支持通用订阅导入。',
      serviceHighlights:
        '在单一价格档位内融合 IPLC 与 IEPL 两种专线形态，方便用户根据不同目标站点的路由偏好灵活切换落地节点。',
      suitableScenarios:
        '适合需要多地区均衡覆盖的高清流媒体观看用户、日常海外资讯浏览用户以及常规 AI 工具使用者。',
      beforeYouBuy:
        '其原始注册入口为 HTTP 链接（实测会自动升级跳转至 HTTPS 注册页并保留邀请码），出于账号安全规范仍建议使用独立随机密码；无免费试用及公开退款承诺。',
    },
    registrationUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    officialUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    couponCode: 'll88',
    couponNote: '7 折优惠码（原价 ¥24/月折后约 ¥16.8/月起，以结算页为准）',
    status: 'normal',
    score: null,
    pricing: {
      monthlyMinCny: 24,
      discountedMonthlyMinCny: 16.8,
      currency: 'CNY',
      displayText: '¥24/月（7折约 ¥16.8）',
      planSummary: 'IPLC/IEPL 组合档 · 7折码 ll88',
    },
    plans: [
      {
        planName: 'IPLC/IEPL 组合档',
        billingCycle: '月付',
        price: '¥24/月（7折后约 ¥16.8/月）',
        monthlyPrice: '¥24',
        traffic: '以官网实时档位为准',
        trafficCycle: '每月',
        multiplier: '以官网实时标注为准',
        coupon: 'll88（7折）',
      },
    ],
    protocols: ['Shadowsocks', 'Trojan'],
    routes: ['IPLC / IEPL 组合专线'],
    lineTypes: ['IPLC', 'IEPL'],
    nodeCount: '120+',
    regions: ['日本', '新加坡', '美国', '亚太主流'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '全平台客户端支持（并发数以官网为准）',
    paymentMethods: [],
    streaming: ['Netflix', 'Disney+'],
    aiCompatibility: ['ChatGPT'],
    streamingNote: '基于品牌公开资料（地区分布均衡，适合高清流媒体与 AI 工具），非本站独立实测。',
    refundPolicy: '无公开无理由退款承诺，建议先月付验证。',
    trialPolicy: '无免费试用。',
    subscriptionImport: '支持通用订阅链接导入主流客户端。',
    supportChannel: '官网工单客服',
    planTypes: ['月付'],
    tags: ['IPLC / IEPL 组合', '120+ 均衡节点', '7折码 ll88'],
    boards: ['stability', 'new'],
    reportUrl: '/airports/liulianyun/',
    source: '品牌官方注册入口与公开资料整理（fanqiangjichang.cc / jichangssr.vip）',
    updatedAt: '2026-12-09',
    verificationStatus: 'verified',
    faq: [
      {
        question: '榴莲云的注册链接为什么是 http 开头？',
        answer: '该链接保留了官方最新分配地址，实测访问会自动跳转至 HTTPS 目标面板并完整保留邀请码 cFwn3C3v，注册时建议始终使用独立密码。',
      },
    ],
  },
  {
    id: 'jc-12',
    slug: 'shenxing',
    rank: 12,
    tier: 'standard',
    name: '神行加速',
    englishName: 'ShenXing',
    logo: '/images/airports/shenxing/logo.webp',
    tagline: 'IEPL 智能选路 · 移动 4G/5G 与 Wi-Fi 切换优化 · 7 折约 ¥16.1/月起',
    description:
      'IEPL 智能选路专线架构，针对手机 4G/5G 蜂窝网络与 Wi-Fi 频繁切换场景重点优化，覆盖 100+ 主流节点，7 折码 sx0077 后约 ¥16.1/月起。',
    introduction: {
      positioning:
        '神行加速（ShenXing）差异化聚焦移动办公与随身设备场景，主打 IEPL 智能选路以改善蜂窝 4G/5G 与 Wi-Fi 切换时的断连卡顿体验。',
      pricingAndPlans:
        '公开主推 IEPL 智能选路档原价 ¥23/月，使用 7 折优惠码 sx0077 后折后约 ¥16.1/月起；详细流量档位与续费周期可登录后在后台套餐页确认。',
      routesAndNodes:
        '采用 IEPL 智能选路专线，协议支持 Shadowsocks 与 Trojan，节点数约 100+，覆盖亚太与欧美主流热门地区（冷门小众地区覆盖有限）。',
      clientsAndDevices:
        '兼容 Clash Verge Rev、Mihomo、FlClash、Shadowrocket 与 v2rayN，全面适配手机、平板与桌面设备；官网入口还配备实时在线聊天与帮助文档。',
      serviceHighlights:
        '针对通勤、出差等网络环境频繁切换场景进行选路优化，同时在官方认证页提供服务状态、帮助文档与在线聊天支持。',
      suitableScenarios:
        '适合经常在手机、平板与笔记本间移动办公、通勤刷流媒体视频或移动端使用 AI 应用的用户。',
      beforeYouBuy:
        '冷门地区覆盖相对有限，如有特定冷门国家需求请先核对节点列表；无免费试用及公开退款承诺，建议先选月付测试移动端切换体验。',
    },
    registrationUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    officialUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    couponCode: 'sx0077',
    couponNote: '7 折优惠码（原价 ¥23/月折后约 ¥16.1/月起，以结算页为准）',
    status: 'normal',
    score: null,
    pricing: {
      monthlyMinCny: 23,
      discountedMonthlyMinCny: 16.1,
      currency: 'CNY',
      displayText: '¥23/月（7折约 ¥16.1）',
      planSummary: 'IEPL 智能选路档 · 7折码 sx0077',
    },
    plans: [
      {
        planName: 'IEPL 智能选路档',
        billingCycle: '月付',
        price: '¥23/月（7折后约 ¥16.1/月）',
        monthlyPrice: '¥23',
        traffic: '以官网实时档位为准',
        trafficCycle: '每月',
        multiplier: '以官网实时标注为准',
        coupon: 'sx0077（7折）',
      },
    ],
    protocols: ['Shadowsocks', 'Trojan'],
    routes: ['IEPL 智能选路专线'],
    lineTypes: ['IEPL'],
    nodeCount: '100+',
    regions: ['亚太主流', '欧美主流'],
    clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
    platforms: ['Windows', 'macOS', 'iOS', 'Android'],
    deviceLimit: '手机、平板与桌面全平台支持（并发数以官网为准）',
    paymentMethods: [],
    streaming: ['Netflix'],
    aiCompatibility: ['ChatGPT'],
    streamingNote: '基于品牌公开资料（支持移动端 AI 应用与高清流媒体播放），非本站独立实测。',
    refundPolicy: '无公开无理由退款承诺，建议先月付验证。',
    trialPolicy: '无免费试用。',
    subscriptionImport: '支持通用订阅链接导入主流移动端与桌面客户端。',
    supportChannel: '官网工单客服 / 在线聊天',
    planTypes: ['月付'],
    tags: ['IEPL 智能选路', '移动端切换优化', '100+ 节点', '7折码 sx0077'],
    boards: ['value', 'new'],
    reportUrl: '/airports/shenxing/',
    source: '品牌官方注册入口与公开资料整理（fanqiangjichang.cc / jichangssr.vip）',
    updatedAt: '2026-12-09',
    verificationStatus: 'verified',
    faq: [
      {
        question: '神行加速的核心优势场景是什么？',
        answer: '主要针对手机 4G/5G 蜂窝网络与 Wi-Fi 频繁切换场景做 IEPL 智能选路优化，适合移动办公与随身设备用户。',
      },
    ],
  },
];

export function getAirportBySlug(slug: string): AirportRecord | undefined {
  return AIRPORTS.find((item) => item.slug === slug);
}

export function getPublishedStats() {
  const totalAirports = AIRPORTS.length;
  const completedProfiles = AIRPORTS.filter((a) => a.verificationStatus === 'verified').length;
  return {
    totalAirports,
    completedProfiles,
  };
}
