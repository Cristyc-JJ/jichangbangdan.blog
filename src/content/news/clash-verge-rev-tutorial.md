---
title: 'Clash Verge Rev 机场订阅导入教程：Windows 与 macOS 通用步骤'
description: '详细演示如何在 Clash Verge Rev 中导入通用机场订阅、切换规则模式、启用 TUN 与排查常见订阅更新失败问题。'
category: '客户端教程'
publishedAt: '2026-12-09'
tags: ['Clash Verge Rev', '订阅导入', '客户端教程']
---

## 引言

**Clash Verge Rev** 基于 Mihomo（原 Clash Meta）内核，支持 Shadowsocks、Trojan、V2Ray、VLESS 与 Hysteria2 等主流协议，是目前 Windows、macOS 与 Linux 桌面端最常用的机场客户端之一。

## 一、导入机场订阅的标准步骤

1. **获取订阅链接**：登录你已注册的机场用户面板（如 [边缘节点](/airports/edgenova/)、[极连云](/airports/jilianyun/) 或 [光年梯](/airports/guangnianti/)），复制「通用订阅 / Clash 订阅」URL。
2. **新建配置**：打开 Clash Verge Rev → 左侧点击 **订阅（Profiles）** → 将订阅链接粘贴至顶部输入框 → 点击 **导入（Import）**。
3. **激活配置**：在订阅列表中点击刚导入的配置文件，使其左侧出现高亮选中标记。
4. **选择出站模式**：进入 **代理（Proxies）** 页面，推荐默认选择 **规则（Rule）** 模式，避免国内网站也绕行海外节点。
5. **开启系统代理**：在 **设置（Settings）** 中打开 **系统代理（System Proxy）** 开关即可生效。

## 二、进阶实用建议

- **开启 TUN 模式**：若需要让终端命令行、桌面游戏或部分不走系统代理的软件生效，可安装服务模式后开启 **TUN 模式**。
- **定期更新订阅**：建议在订阅右键设置中开启自动更新（如每 24 小时），以便及时同步新增或维护后的节点。

## 常见问题

**Q：导入订阅提示超时或失败怎么办？**
检查系统时间是否准确、当前是否已开启其他代理冲突，或在机场后台切换备用订阅域名后重试。

## 相关阅读

- [Mihomo 订阅配置教程](/news/mihomo-config-guide/)
- [Windows 机场客户端配置指南](/news/windows-airport-client-guide/)
