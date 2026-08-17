# りりかふぇ | RIRIKA CAFE

「小悪魔が迎える、甘く危険な夜のコンカフェ」— VRChatコンセプトカフェ「りりかふぇ」の公式サイト。

Svelte + Vite で構築した静的サイトです。

## 開発

```bash
npm install
npm run dev      # 開発サーバー
npm run build    # dist/ に本番ビルド
npm run preview  # ビルド結果をローカルで確認
```

## デプロイ

`main` ブランチへの push で GitHub Actions (`.github/workflows/deploy.yml`) が `dist/` をビルドし、GitHub Pages に自動デプロイします。
