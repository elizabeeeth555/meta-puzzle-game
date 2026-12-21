# meta-puzzle-game

タイトル未定。ステージ制パズルと、ゲーム外側（スマホのホーム画面）への干渉を組み合わせたメタパズルゲーム。

現在の仕様メモは [docs/SPEC-MEMO.md](docs/SPEC-MEMO.md)。決定・候補・未決定を区別して記録している。確定した仕様は [docs/SPEC.md](docs/SPEC.md) に置く（現在は仕様なし）。開発の進め方は [docs/README.md](docs/README.md)。

## 開発

TypeScript＋Vite、テストはVitest。Node.js 22.12以上が必要。

```
npm install
npm run dev     # 開発サーバー
npm run build   # 型チェック＋ビルド（dist/）
npm test        # テスト（0件・全件skipはfail）
```

一括検証（check）は `npm ci && npm test`。
