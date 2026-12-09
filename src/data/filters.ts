export interface FilterGroup {
  key: 'clients' | 'regions' | 'lineTypes' | 'streaming' | 'planTypes' | 'protocols';
  label: string;
  options: readonly string[];
}

export const FILTER_GROUPS: readonly FilterGroup[] = [
  {
    key: 'lineTypes',
    label: '线路类型',
    options: ['IPLC', 'IEPL', 'BGP', '中转'],
  },
  {
    key: 'protocols',
    label: '协议类型',
    options: ['Shadowsocks', 'Trojan', 'V2Ray', 'VLESS', 'Hysteria2'],
  },
  {
    key: 'clients',
    label: '客户端',
    options: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN', 'Stash', 'sing-box', 'Hiddify'],
  },
  {
    key: 'regions',
    label: '节点地区',
    options: ['香港', '日本', '新加坡', '美国', '亚太主流', '欧美主流'],
  },
  {
    key: 'streaming',
    label: '流媒体与AI',
    options: ['ChatGPT', 'Claude', 'Netflix', 'Disney+', 'TikTok'],
  },
  {
    key: 'planTypes',
    label: '套餐类型',
    options: ['月付', '季付', '半年付', '年付', '一次性套餐'],
  },
] as const;

export const BOARD_TABS = [
  { id: 'all', label: '综合排行榜（全部12家）', description: '按固定推荐顺位展示全部 12 家机场品牌' },
  { id: 'stability', label: '稳定性榜单', description: '全线 IPLC / IEPL 专线与双入口冗余架构品牌' },
  { id: 'value', label: '性价比榜单', description: '月付 ¥15–¥18 起或提供 7–8 折优惠码的品牌' },
  { id: 'popular', label: '重点推荐榜', description: '边缘节点、极连云、光年梯及高关注度品牌' },
  { id: 'new', label: '首批收录榜', description: 'Phase 02 完成完整建档的全部品牌' },
] as const;
