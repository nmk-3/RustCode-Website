# RustCode Website

The official website for [RustCode](https://github.com/nmk-3/RustCode), a lightweight code editor built with Rust.

## Local preview

Open `public/index.html` in a browser. This is a static HTML/CSS/JavaScript site, without build-time dependencies.

## Release readiness

The download links are prepared for v0.3.4. Publish the website only after the corresponding RustCode release and all four matching archives/installers and SHA-256 files are publicly available. The asset names must be checked against GitHub Releases before deployment.

## Deployment (Cloudflare Pages)

Connect the website repository to Cloudflare Pages with these settings:

- Production branch: `main`
- Framework preset: None
- Build command: `exit 0`
- Build output directory: `public`

After a successful deployment, add `rustcode.net` in Custom domains. The apex domain requires an active Cloudflare DNS zone; preserve any existing DNS records before changing nameservers at the registrar.

## Release updates

Update the version, download links and platform labels in `public/index.html` and the translations in `public/preview.js` against the official GitHub release. Update the English and Japanese documentation (`docs.html`, `docs.ja.html`), plugin guides (`plugins.html`, `plugins.ja.html`), and release indexes (`releases.html`, `releases.ja.html`) when the corresponding content changes. Keep release indexes in sync with the actual public GitHub release assets, including SHA-256 sidecars and historical releases. Update the screenshots and social image when needed. Preserve the included license notices.

---

## 日本語

RustCode の公式サイト専用リポジトリです。本体とプラグインは別リポジトリで管理します。

- ローカル確認: `public/index.html` をブラウザーで開く。
- Cloudflare Pages: フレームワークなし、ブランチ `main`、ビルドコマンド `exit 0`、出力ディレクトリ `public`。
- 公開後はカスタムドメインに `rustcode.net` を設定する。
- 新版リリース時は HTML と翻訳辞書内のバージョン・配布 URL・動作環境を更新する。
- DNS 切り替え前には既存レコードを控え、ライセンス表記を保持する。

[Cloudflare Pages deployment guide](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) · [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
