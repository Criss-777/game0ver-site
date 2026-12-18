# 丸丸游戏 · GAME 0VER — 官网

**已上线**：<https://game0ver.pages.dev/>（Cloudflare Pages 项目 `game0ver`）
重新部署：`wrangler pages deploy dist/client --project-name=game0ver`

纯静态站点（HTML + CSS + 少量 JS），无构建步骤。
部署目录：`dist/client/`（Cloudflare Pages 的构建输出目录）。

## 目录

```
dist/client/
  index.html            页面（占位内容都在这里改）
  styles.css            样式
  app.js                滚动出现的小动效
  图标*.png / logo*.png  标志（与页面同目录，方便预览器直接读取）
  *.ttf                 站酷快乐体 KuaiLe、Bungee 字体
```

## 需要你替换的占位内容

`index.html` 里搜「占位」就能找到全部：

1. 三张游戏卡片的标题、一句简介、标签、链接（第 66–117 行附近）。
2. TapTap 链接：`https://taptap.example/`（改成真实的 TapTap 主页）。
3. 联系方式三张卡：邮箱 `hello@example.com`、TapTap 账号、社交平台。

改完把「占位」小徽章删掉即可。

## 部署到 Cloudflare Pages

**方式一：拖拽（最快，适合 1,000 文件以内）**
1. Dashboard → **Workers & Pages** → **Create application** → **Get started** → **Drag and drop your files**
2. 填项目名，把 `dist/client` 目录里的全部文件拖进上传框
3. **Deploy site** → 访问 `<项目名>.pages.dev`

**方式二：Git 集成（推荐长期用）**
1. 把整个 `wawan-game-site` 推到 Git 仓库
2. Dashboard 连仓库，**Build command** 留空（无需构建），**Build output directory** 填 `dist/client`
3. 以后 `git push` 即自动部署

## 设计参考

- 配色：午夜紫 `#16172C` / 深底 `#121326` / 奶霜 `#FFF6E9` / 丸橘 `#FFA15E` / 丸莓 `#FF3D73` / 汽水青 `#7CF2E0` / 星蓝 `#2E93FF`
- 字体：KuaiLe（中文标题）、Bungee（英文/数字）
- 标志来源：`../wawan-logo-eyes-bigplay/`
