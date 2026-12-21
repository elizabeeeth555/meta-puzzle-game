# AIエージェント向け入口

この文書は全プロジェクト共通で、プロジェクト固有の内容を含まない。固有の事項は [PROJECT](docs/PROJECT.md) にある。各資料の役割は [資料索引](docs/README.md)。

1. 最初に [PROJECT](docs/PROJECT.md)、次に [WORKFLOW](docs/WORKFLOW.md)（権限の正本）を読む。
2. 作業の根拠は、対象Issueの原文と、Issueが固定したSHAの [SPEC](docs/SPEC.md) だけ。取得できなければ停止して報告する。

| 場面 | ＋読むもの |
|---|---|
| 実装 | [CODING_STANDARDS](docs/CODING_STANDARDS.md)、[process](docs/workflow/process.md) |
| レビュー | [CODING_STANDARDS](docs/CODING_STANDARDS.md) §11、[REVIEW_FORMAT](docs/REVIEW_FORMAT.md)、[review-method](docs/review-method.md) |
| 仕様・Issueの書き方 | [spec-issue](docs/workflow/spec-issue.md)、[Issueテンプレート](.github/ISSUE_TEMPLATE/work-item.md) |
| 初期設定 | [SETUP_CHECKLIST](docs/SETUP_CHECKLIST.md) |

- 権限・承認の要約は書かない。正本は [WORKFLOW「権限」](docs/WORKFLOW.md#権限)。
- `.ai-flow/config/flow.yml` の `forbidden_paths` に当たるファイルは、AIが変更しない。
