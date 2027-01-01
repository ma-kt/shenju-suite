# 办公模块 — ONLYOFFICE DesktopEditors v10.0.0

深聚嵌入式办公模块源码，vendored 自 ONLYOFFICE DesktopEditors。

## 版本

主仓库 commit `daf8c69`（v10.0.0 标签）。子模块锁定版本：

| 子模块 | commit |
|---|---|
| core | ed63e94 |
| desktop-apps | 332c190 |
| desktop-sdk | ae6cf2a |
| dictionaries | d3223bb |
| sdkjs | 9d21388 |
| web-apps | f79972a |

## 裁剪说明

按深聚需求，本模块已移除以下功能（不调用外部 ONLYOFFICE，不联网、不扩展）：

- **云功能**：`desktop-apps/common/loginpage/providers/{nextcloud,owncloud}`、`routes/clouds`
- **AI 功能**：`desktop-sdk/.../plugins/ai-agent`、`desktop-apps/.../{ai-panel, routes/aichat, routes/aitools}`
- **插件功能**：`desktop-sdk/.../plugins/{encrypt,sendto,manager}`、`lib/native-plugins`、`core/DesktopEditor/pluginsmanager`、`web-apps/build/plugins`、登录页插件 UI

保留核心编辑器（文字/表格/演示/PDF/Visio）与文档内媒体播放（`plugins/audio`、`plugins/video` 及底层 libvlc）。

## License

AGPL-3.0（见 LICENSE）