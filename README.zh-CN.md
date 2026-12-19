# Kettu 官方 Bot 头像包（`@kettu-labs`）

发布于 **Kettu Marketplace**（`@kettu-labs`）的官方 Bot 头像包源码 —— 纯静态 Tier 1 视觉资产包（`avatars.json` + 静态净化 SVG），支持完整的 **5 状态差分表情**（`idle`、`working`、`needs`、`paused`、`done`）。

## 首批官方头像包

| 头像包 | 英文名 | 底色模式 | 角色列表（6 个/套） | 状态覆盖 | 许可证 |
| --- | --- | --- | --- | --- | --- |
| [线稿工坊](./packs/linecraft) | Linecraft Crew | `tinted`（自动适配 Kettu 全部 8 色板） | 架构师、审查员、发布官、哨兵、记录员、灵感机 | 完整 5 状态 | MIT |
| [像素小队](./packs/pixel-bots) | Pixel Bots | `fullBleed`（16×16 锐利像素画） | 终端猫、青蛙机、宇航狐、像素鸭、幽灵壳、便当机 | 完整 5 状态 | MIT |
| [软陶伙伴](./packs/clay-buddies) | Clay Buddies | `fullBleed`（柔光渐变软陶质感） | 麻薯、鹅卵石、小火苗、云朵、浆果、小行星 | 完整 5 状态 | MIT |

## 在 Kettu 中使用

- **市场安装**：打开 **Marketplace › Discover › 外观（Appearance）› Bot 头像** 一键安装，支持多套头像包同时叠加，在新建 Bot 或 Bot 设置里自由混选。
- **本地目录安装**：打开 **Marketplace › Installed › 外观（Appearance）**，点击「从文件夹安装」指向 `packs/` 下任意目录即可。

## 本地校验

```bash
node scripts/validate.mjs
```
