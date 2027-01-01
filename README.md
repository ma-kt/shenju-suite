# 深聚套件 (shenju-suite)

一体化平台源码仓库：社交 / 音乐 / 办公 / 云盘 / 小程序 / 积分钱包 / 会员 / 软件系统管理后台。

## 仓库结构

```
shenju-suite/
├── app/                  # 主应用（运行入口 + 前端 + Electron 壳）
│   ├── server.js         # 后端服务（含各模块 API）
│   ├── dev.js / mini.js  # 入口
│   ├── package.json
│   ├── assets/           # 前端资源（含社交/音乐/云盘/钱包/会员/管理后台 UI）
│   ├── cloud/            # 云盘服务端
│   ├── desktop-app/      # Electron 桌面端壳
│   ├── build/            # 构建配置与图标
│   └── d1/               # .NET 桌面原生模块 (D1.sln)
├── modules/              # 各模块独立源码 / 底层依赖
│   ├── office/           # 办公模块 — ONLYOFFICE DesktopEditors v10.0.0 源码
│   ├── social/           # 社交模块（私聊/群聊）— 源码位置索引
│   ├── music/            # 音乐模块 — 源码位置索引
│   ├── cloud/            # 云盘模块 — 源码位置索引
│   ├── miniapp/          # 小程序模块 — 源码位置索引
│   ├── wallet/           # 积分钱包模块 — 源码位置索引
│   └── member/           # 会员模块 — 源码位置索引
├── admin/                # 软件系统管理后台
├── shared/               # 跨模块共享资源
└── docs/                 # 文档
```

## 办公模块 (modules/office)

基于 ONLYOFFICE DesktopEditors **v10.0.0**（主仓库 commit `daf8c69`），vendored 全量源码作为深聚嵌入式办公模块。
后续裁剪：移除插件 / 云 / AI 功能，不调用外部 ONLYOFFICE 独立程序。

子模块版本锁定（v10.0.0）：
- core `ed63e94`
- desktop-apps `332c190`
- desktop-sdk `ae6cf2a`
- dictionaries `d3223bb`
- sdkjs `9d21388`
- web-apps `f79972a`

License: AGPL-3.0（见 modules/office/LICENSE）

## 模块源码位置说明

深聚前端为单页应用，各模块 UI 代码集中在 `app/assets/`，由路由分发。各 `modules/<name>/` 目录提供该模块的源码位置索引与说明。