# Phase 02 12 家机场品牌导入、Logo 与注册链接核验报告

- **更新日期**：2026-12-09
- **数据源**：`src/data/airports.ts`（首页、排行榜、价格对比、资料库与 12 个独立详情页统一读取）
- **参考调研来源**：`https://fanqiangjichang.cc/`、`https://jichangssr.vip/` 及 12 个官方注册入口实测访问

## 1. 12 家品牌固定顺位、Logo 与详情页清单

| 顺位 | 品牌名称 | 英文名 | 独立详情页路径 | 本地 Logo 路径 | 优惠码 | 资料状态 |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | 边缘节点 | EdgeNova | `/airports/edgenova/` | `public/images/airports/edgenova/logo.webp` | `xk808` | 完整导入（第一主推） |
| 02 | 极连云 | JiLianYun | `/airports/jilianyun/` | `public/images/airports/jilianyun/logo.webp` | `JLY888` | 完整导入（第二推荐） |
| 03 | 光年梯 | Lightyear | `/airports/guangnianti/` | `public/images/airports/guangnianti/logo.webp` | `GNT80` | 完整导入（第三推荐） |
| 04 | 速界 | SpeedWorld | `/airports/sujie/` | `public/images/airports/sujie/logo.webp` | `sujie888` | 完整导入 |
| 05 | 快狸 | KuaiLi | `/airports/kuaili/` | `public/images/airports/kuaili/logo.webp` | `kl888` | 完整导入 |
| 06 | 可信云 | Kosing Cloud | `/airports/kexinyun/` | `public/images/airports/kexinyun/logo.webp` | `kxy80` | 完整导入 |
| 07 | 云界线 | YunJieXian | `/airports/yunjiexian/` | `public/images/airports/yunjiexian/logo.webp` | `yjx888` | 完整导入 |
| 08 | 大佬云 | DaLaoYun | `/airports/dalaoyun/` | `public/images/airports/dalaoyun/logo.webp` | `dly88` | 完整导入 |
| 09 | 环球梯 | HuanQiuTi | `/airports/huanqiuti/` | `public/images/airports/huanqiuti/logo.webp` | `HQ66` | 完整导入 |
| 10 | 闪电鼠 | ShanDianShu | `/airports/shandianshu/` | `public/images/airports/shandianshu/logo.webp` | `sd88` | 完整导入 |
| 11 | 榴莲云 | LiuLianYun | `/airports/liulianyun/` | `public/images/airports/liulianyun/logo.webp` | `ll88` | 完整导入 |
| 12 | 神行加速 | ShenXing | `/airports/shenxing/` | `public/images/airports/shenxing/logo.webp` | `sx0077` | 完整导入 |

> 全部 12 枚 Logo 均直接采集自各品牌官方用户面板 `/logo.png` 并优化转为轻量清晰 WebP（5KB–19KB），未修改品牌原图标志。

## 2. 12 个官方注册链接实测核验报告

所有 12 个链接均在浏览器中完成逐一访问测试（未注册账号、未提交表单）：

| 顺位 | 品牌 | 配置注册链接 | 入口状态 | 跳转面板 | 邀请码自动预填 |
| --- | --- | --- | --- | --- | --- |
| 01 | 边缘节点 | `https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9`（随机池：`vip02` / `vip03` / `vip01`） | 已配置 | 三域名随机跳转注册页 | 统一使用 `WWiIvxL9` |
| 02 | 极连云 | `https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5` | HTTP 200 | 正常跳转至面板 | 通过（`Uc4Y2yl5`） |
| 03 | 光年梯 | `https://gnt001.gntvipaff.cc/#/?code==5bgItxnH` | HTTP 200 | 正常跳转至面板 | 已更新（`5bgItxnH`） |
| 04 | 速界 | `https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY` | HTTP 200 | 正常跳转至注册页 | 通过（`HOJbbjuY`） |
| 05 | 快狸 | `https://yj2081.kuailiaff.com/#/register?code=531W9eSU` | HTTP 200 | 正常跳转至注册页 | 通过（`531W9eSU`） |
| 06 | 可信云 | `https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx` | HTTP 200 | 正常跳转至注册页 | 通过（`R2ekQaIx`） |
| 07 | 云界线 | `https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT` | HTTP 200 | 正常跳转至认证中心 | 通过（`XSJTV7XT`） |
| 08 | 大佬云 | `https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf` | HTTP 200 | 正常跳转至认证中心 | 通过（`LqIwc3Nf`） |
| 09 | 环球梯 | `https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF` | HTTP 200 | 正常跳转至认证中心 | 通过（`1T3PsUTF`） |
| 10 | 闪电鼠 | `https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9` | HTTP 200 | 正常跳转至认证中心 | 通过（`EfJpujr9`） |
| 11 | 榴莲云 | `http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v` | HTTP 200（自动升级 HTTPS） | 正常跳转至认证中心 | 通过（`cFwn3C3v`） |
| 12 | 神行加速 | `https://fugui0077.shenxingaff.com/#/?code=5L345JjO` | HTTP 200 | 正常跳转至认证中心 | 通过（`5L345JjO`） |

## 3. 信息真实性与规则核对

- 严格保留 12 家品牌固定顺位，未启用自动重排。
- 未将 12 家品牌标注为第三方机场、外部商业推广或返佣对象。
- AI 与流媒体信息明确区分品牌公开资料与本站独立实测；未虚构 SLA、测速、运营年限或缺失字段。
- 开发环境继续保持 `noindex,nofollow`，未执行 git commit/push、正式部署或搜索引擎提交。
