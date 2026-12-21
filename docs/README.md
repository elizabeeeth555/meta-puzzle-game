# 資料索引

> 各資料の役割と置き場所の正本はこの表。ほかの資料では役割を定義し直さない。**G**＝全プロジェクト共通（変更しない。ガード対象）／**P**＝プロジェクト固有（複製後に書く）。ガード対象パスの定義は `.ai-flow/config/flow.yml` の `forbidden_paths`。

| 参照先 | 区分 | 正本の役割 |
|---|---|---|
| [AGENTS](../AGENTS.md)・[CLAUDE](../CLAUDE.md) | G | AIの入口（読む順と場面別の読み物）。固有の値は書かない |
| [WORKFLOW](WORKFLOW.md) | G | 核：役割・権限（承認の正本）・レビューとマージ・状態の意味・再開 |
| [workflow/process](workflow/process.md) | G | 工程と自動フローの段、Git・PR・ブランチの保護 |
| [workflow/spec-issue](workflow/spec-issue.md) | G | SPEC・Issueの書式（起票ゲートが読む形） |
| [CODING_STANDARDS](CODING_STANDARDS.md) | G | コード品質規約 |
| [REVIEW_FORMAT](REVIEW_FORMAT.md) | G | PRレビューコメントの書式 |
| [review-method](review-method.md) | G | レビューのさせ方・指摘のA／B／C分類・ラウンド上限 |
| [SETUP_CHECKLIST](SETUP_CHECKLIST.md) | G | 複製後の初期設定の手順 |
| [PROJECT](PROJECT.md) | P | 目的・環境・検証コマンド・作業権限の値・ガードの追加 |
| [SPEC](SPEC.md) | P | 採用済み仕様・対象スコープ・実装状態 |
| README（ルート） | P | アプリの概要・起動方法（複製後に置き換える） |
| `.ai-flow/` | G（`config/flow.yml` の値だけ P） | 自動フローの設定・役割・プロンプト。変更は厳格マージ |
| `.github/workflows/` | G（`ci.yml` の check 1行だけ P） | 入口・段ワークフロー・CI |
| `.github/ISSUE_TEMPLATE/`・`PULL_REQUEST_TEMPLATE.md` | G | Issue書式（起票ゲートの必須節）・人間用PR書式 |
| `.claude/` | G | Claude Code用のガード（hook） |
| GitHub Issue・PR・CI | — | 作業・差分・レビュー・main反映の証拠 |

単一正本：仕様・数値の置き場所、Issueに仕様本文を複写しないことなどは [spec-issue](workflow/spec-issue.md) が正本。
