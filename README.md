# 鸡卡瓦：超凡三小只

一款可直接部署到 GitHub Pages 的纯前端小游戏。

## 本地打开

直接打开 `index.html` 即可试玩。

## 替换 Godot 导出素材

把合法导出的 PNG/音频放进 `assets/godot-replacements/`，再改 `assets/godot-replacements/manifest.js`。详细步骤见 `GODOT_ASSET_WORKFLOW.md`。

## 发布到 GitHub Pages

1. 在 GitHub 新建仓库，例如 `sweet-breakout`。
2. 上传本目录里的 `index.html`、`game.js`、`styles.css`、`.nojekyll` 和 `assets/`。
3. 进入仓库 `Settings -> Pages`。
4. `Build and deployment` 选择 `Deploy from a branch`。
5. Branch 选择 `main`，目录选择 `/root`，保存。
6. 等待几十秒后，会得到类似下面的公开链接：

```text
https://你的GitHub用户名.github.io/sweet-breakout/
```

这个链接可以直接转发到微信。
