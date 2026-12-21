# PROJECT — アプリ固有の設定

> 複製後に設定する雛形（P：プロジェクト固有）。**未設定＝未確認**であり、承認・実施済みとは扱わない。共通ルールは [WORKFLOW](WORKFLOW.md)。AGENTS.md・WORKFLOW等の共通文書にはアプリ固有の内容を書かず、ここに書く。

## 基本情報

- プロジェクト名：meta-puzzle-game（タイトル未定）
- 目的と対象ユーザー：ステージ制パズルと、ゲーム外側（スマホのホーム画面）への干渉を組み合わせたメタパズルゲームを作る。スマホ向けWebゲームとして、itch.ioで無料公開する想定（仕様メモの正本は [SPEC-MEMO](SPEC-MEMO.md)。確定分のSPEC反映はこれから）
- 最初に確認するMVP／PoC：**未設定**（仕様未確定。具体的な動作はSPEC）
- 対象GitHub（owner/repo）：`elizabeeeth555/meta-puzzle-game`（public）
- 対応環境・技術・ローカル開発環境：スマホブラウザ向けWeb。TypeScript＋Vite、描画はDOM＋CSS、テストはVitest、セーブはlocalStorage、itch.ioへ静的配信。ゲーム側はドット表現、ホーム画面側はiPhone風で、テーマを分離する。Node.js 22.12以上（`package.json` の `engines`）。`npm install` で依存を入れ、`npm run dev` で起動する
- 費用上限・外部サービス：配信先はitch.io（無料公開）。有料の外部サービスは使わない（自動フロー用のトークン・APIキーは [SETUP_CHECKLIST](SETUP_CHECKLIST.md) B）
- 一括検証コマンド（`check`相当）：`npm ci && npm test`（[CODING_STANDARDS 7.4](CODING_STANDARDS.md)）。`npm test` は `scripts/run-tests.mjs` 経由でVitestを実行し、テスト0件・全件skip・test.only混入・失敗のいずれでもfailする。`.github/workflows/ci.yml` の check 行と `.ai-flow/config/flow.yml` の `test.command` と**同じ内容**にする
- 公開／自動デプロイの影響・承認済み例外：自動デプロイなし。itch.ioへの公開は手動で、別の明示承認が要る。承認済みの例外はなし
- 実行環境の注意（CLI・ネットワーク等の環境依存事項）：check の `npm ci` は依存取得にネットワークが要る。テスト本体（`npm test`）はネットワーク不要
- 導入状態：初期設定PR（`setup/initial`）で導入中。mainには未反映。ブランチ保護・Secret・ラベルは未確認（[SETUP_CHECKLIST](SETUP_CHECKLIST.md) A・B・D）

## 資料の設定

- 確定仕様：`docs/SPEC.md`。独立した機能は必要なときだけ別ファイル（`flow.yml` の `spec_paths` に加える）。
- 壁打ちメモの置き場所：`docs/SPEC-MEMO.md`（仕様メモの正本。確定前の内容はここに置き、SPECへは確定分だけを移す）
- 実行作業：対象repoのGitHub Issues。実装差分・CI・マージ：PR・Actions・Git。

## 作業権限

共通の承認ルールは [WORKFLOW「権限」](WORKFLOW.md#権限)が正本。ここには**このアプリの値と例外だけ**を書く。未設定の例外は「なし」として扱う。

| 項目 | このアプリの値 |
|---|---|
| repo設定「Automatically delete head branches」 | 有効（2026-12-21に `gh repo view` で確認） |
| main直接編集の例外許可 | 例外なし |
| 既存自動デプロイ・公開連動 | なし |

## ガードの追加

- 共通の `forbidden_paths`・`strict_paths` に足した値と理由：**なし**（正本は `.ai-flow/config/flow.yml`。ここは説明）
