# 破框 · Photo Breakout

一款在浏览器本地运行的人像抠图与破框网格编辑器。选择照片后，浏览器使用 MediaPipe 识别人像，再将人物与白色网格合成；可调整横纵格数、线宽和外框，也可以手动修整蒙版，最后导出 PNG。

## 功能

- **本地自动抠像**：使用 MediaPipe SelfieMulticlass 在浏览器内识别人像。
- **网格可调**：横格、竖格、线宽和外框内缩均可调整。
- **画笔修整**：手动修整人物蒙版。
- **多张导入**：一次导入多张照片，在本机历史中切换。
- **导出 PNG**：将编辑结果保存为图片。
- **本地历史**：编辑历史保存在当前浏览器。

## 隐私与资源

照片和蒙版在浏览器本地处理，项目没有配置照片上传服务器。人像分割模型及 MediaPipe 运行库随项目部署；首次使用时由浏览器从当前部署站点加载。浏览器历史数据保存在本机，清除网站数据会移除历史。

## 本地运行

需要 Node.js 及 npm。

```bash
npm ci
npm run dev
```

检查并构建：

```bash
npm run check
```

## 部署

项目使用 Wrangler，可按自己的 Cloudflare 账户配置部署。部署前请确认 `wrangler.jsonc` 中的 Worker 名称及账户设置。

## 技术与模型许可

- 原生 HTML、CSS、JavaScript。
- MediaPipe Tasks Vision `0.10.32`。
- MediaPipe SelfieMulticlass 模型及 MediaPipe 运行库采用 Apache License 2.0；来源和许可说明见 `public/model/SOURCE.txt` 与 `public/model/APACHE-2.0.txt`。

## 目录

```text
public/              页面入口、示例图片和人像分割模型
src/                 编辑器、分割、历史、分享和导出逻辑
scripts/build.mjs    静态资源构建脚本
wrangler.jsonc       Cloudflare 部署配置
```

仓库地址：https://github.com/meektion/photo
