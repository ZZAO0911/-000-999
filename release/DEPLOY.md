# 发布说明

## 方式 1：GitHub Pages（推荐）

1. 新建 GitHub 仓库并上传以下文件：
   - `index.html`
   - `styles.css`
   - `app.js`
   - `ime_3char_map.js`
   - `privacy.html`
   - `notice.html`
   - `.nojekyll`
2. 进入仓库 `Settings -> Pages`
3. `Source` 选择 `Deploy from a branch`
4. 选择 `main` + `/ (root)`
5. 保存后等待 1-3 分钟，得到公开链接

## 方式 2：Netlify

1. 登录 Netlify
2. 直接拖拽本项目 `release/` 文件夹到 Netlify Deploy 区域
3. 自动生成公开地址

## 方式 3：Vercel

1. 导入 GitHub 仓库
2. Framework 选择 `Other`
3. Build Command 留空，Output Directory 留空
4. 点击 Deploy

## 发布目录（已生成）

可直接上传 `release/` 目录作为生产版本。
