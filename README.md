# 小影的小程序入口页

这是一个个人网站主页面，用来集中展示小程序、网页工具、作品入口和联系信息。

## 文件结构

```text
Main Page/
├── index-units-style.html  # 页面结构
├── styles.css              # 页面样式
├── main.js                 # 页面脚本
└── README.md               # 项目说明
```

## 使用方式

直接双击打开 `index-units-style.html` 即可预览页面。

如果部署到网站服务器，把整个 `Main Page` 文件夹里的文件一起上传，保持 `index-units-style.html`、`styles.css`、`main.js` 在同一目录下。

## 修改入口

小程序入口在 `index-units-style.html` 里的这一段：

```html
<section class="app-strip" id="apps" aria-label="小程序入口">
```

每个入口卡片都是一个 `<a class="app" href="#">...</a>`。把 `href="#"` 改成实际链接，把 `入口 01` 和下面的说明文字改成对应的小程序名称与简介即可。

## 修改样式

主要视觉样式都在 `styles.css`：

- 颜色变量在 `:root` 里修改
- 页面背景、圆角、间距在 `body` 和 `.shell` 里修改
- 左侧导航卡片在 `.nav-card` 里修改
- 小程序入口卡片在 `.app` 里修改
- 手机适配在文件底部的 `@media` 里修改

## 修改脚本

`main.js` 目前只负责自动更新页脚年份。之后如果要加入入口筛选、点击统计、动画或从 JSON 加载入口，可以从这个文件继续扩展。
