# RustCode Website

The official website for [RustCode](https://github.com/nmk-3/RustCode), a lightweight code editor built with Rust.

## Local preview

Open `public/index.html` in a browser. This is a static HTML/CSS/JavaScript site, without build-time dependencies.

## Release readiness

The local download links and release index are prepared for v1.1.0. The release date is not yet recorded; use the actual published GitHub release date when available, never a guessed date. Publish the website only after the corresponding RustCode release and all five matching archives/installers and their five SHA-256 files are publicly available. The asset names must be checked against GitHub Releases before deployment. RustCode includes rx-lsp 1.0.0 in the executable; there are no separate language-server installer or companion assets. The Intel Mac release requires successful Intel build CI; operation on physical Intel hardware remains unverified.

## Deployment (Cloudflare Workers)

The site is deployed to the existing Cloudflare Worker, using the repository's Wrangler configuration.

- Production branch: main
- Build command: none
- Deploy command: npx wrangler deploy
- Static assets: public
- Custom domain: rustcode.net (managed in the Cloudflare dashboard)

For a local HTTP preview, run npx wrangler dev --local. Unknown paths return the custom public/404.html with HTTP status 404, including nested paths. Opening public/404.html directly is also supported for design previews. The additional error pages (400, 403, 405, 429, 500, 502, 503, 504) share the same design and are available locally as public/<code>.html. Their explicit HTTP paths (/<code>, /<code>.html) return the matching status, not 200. The Worker customizes supported errors only when the request reaches it; matching normal assets are served directly by Cloudflare. Cloudflare-generated security blocks, quota errors and infrastructure failures outside the Worker retain the platform default responses. They cannot be overridden by this repository.
## Release updates

Update the version, download links and platform labels in `public/index.html` and the translations in `public/preview.js` against the official GitHub release. Update the English and Japanese documentation (`docs.html`, `docs.ja.html`), plugin guides (`plugins.html`, `plugins.ja.html`), and release indexes (`releases.html`, `releases.ja.html`) when the corresponding content changes. Keep release indexes in sync with the actual public GitHub release assets, including SHA-256 sidecars and historical releases. Update the screenshots and social image when needed. Preserve the included license notices.

---

## 日本語

RustCode の公式サイト専用リポジトリです。本体とプラグインは別リポジトリで管理します。

- ローカル確認: public/index.html または public/404.html をブラウザーで開く。HTTP 404 と追加エラー（400、403、405、429、500、502、503、504）は npx wrangler dev --local で確認する。通常のファイルは静的配信を維持し、Worker を通るエラーのみカスタム表示する。Cloudflare 側のセキュリティ制限や基盤障害は独自ページで上書きしない。
- Cloudflare Workers: ブランチ main、ビルドコマンドなし、デプロイコマンド npx wrangler deploy、静的ファイル public。
- カスタムドメイン rustcode.net は Cloudflare ダッシュボードで管理する。
- v1.1.0 用の更新は本体の公開と5種類の配布物・5種類の SHA-256 ファイルを確認してから Push・デプロイする。公開日は実際の GitHub リリースで確認する。rx-lsp 1.0.0 は本体に組み込まれており、別の言語サーバー配布物は不要。
- DNS 切り替え前には既存レコードを控え、ライセンス表記を保持する。

[Cloudflare Workers static assets](https://developers.cloudflare.com/workers/static-assets/) · [Custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
