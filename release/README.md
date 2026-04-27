# 数字词汇生成器（可直接发布）

一个基于“数字 -> 首字母组合 -> 中文高频词”的在线工具。

- 支持数字生成词汇
- 支持严格名词模式
- 支持分类收藏（本地浏览器存储）
- 支持首字母/词语反查

## 一键发布

本项目是纯静态站点，可直接部署到：

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages

详细步骤见 [DEPLOY.md](./DEPLOY.md)。

## 本地预览

直接双击 `index.html` 即可运行，或用任意静态服务器预览。

## 文件说明

- `index.html` 页面入口
- `styles.css` 样式
- `app.js` 主逻辑
- `ime_3char_map.js` 词库映射数据（生产运行依赖）
- `build_ime_map.js` 词库构建脚本（维护时使用）

## 数据与声明

词库来源与第三方说明见 [NOTICE.md](./NOTICE.md)。

## 隐私

本工具默认不上传用户输入，收藏仅存储在用户浏览器本地。
详见 [privacy.html](./privacy.html)。
