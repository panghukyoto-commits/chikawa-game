# GitHub Pages 发布步骤

## 最快方式：网页上传

1. 打开 GitHub，点击右上角 `+`，选择 `New repository`。
2. 仓库名建议填：`sweet-breakout`。
3. 选择 `Public`。
4. 创建仓库。
5. 在仓库首页点击 `uploading an existing file`。
6. 把这些内容拖进去：
   - `index.html`
   - `game.js`
   - `styles.css`
   - `.nojekyll`
   - `assets` 文件夹
7. 点击 `Commit changes`。
8. 打开仓库 `Settings -> Pages`。
9. `Source` 选择 `Deploy from a branch`。
10. `Branch` 选择 `main`，目录选择 `/root`。
11. 保存后等待 GitHub 部署完成。

最终链接格式：

```text
https://你的GitHub用户名.github.io/sweet-breakout/
```

## 注意

- 微信好友只能打开公网 HTTPS 链接，不能打开 `127.0.0.1` 或本机文件。
- 如果仓库名不是 `sweet-breakout`，最终链接里的最后一段会变成你的仓库名。
- 上传后如果看不到最新内容，等 1 到 3 分钟再刷新。
