# SETUP_CHECKLIST — 複製後の初期設定

> テンプレートから作ったrepoで、自動フローを動かすまでの手順。上から順に行う。設定はsandboxで実証した内容の写し。★は秘密情報（値をチャット・ログ・コミットに出さない）。実行したら、その結果を確認してから次へ進む。

## A. repoの作成（オーナー）
- [ ] 「Use this template」でrepoを作る。**Include all branches は選ばない**（mainだけ）。公開範囲・名前をオーナーが決める
- [ ] Settings → General →「Automatically delete head branches」をオン
- [ ] Settings → Actions → General → Workflow permissions：**Read repository contents**（既定のまま）、かつ「Allow GitHub Actions to create and approve pull requests」を**オン**（自動フローが `GITHUB_TOKEN` でPRを作るのに必要）
- [ ] ラベルを作る：`flow:start`、`flow:resume`、`flow:queued`、`flow:running`、`flow:done`、`needs-human`（`ai-generated` はフローが作る。状態ラベルをフローが自動で作るかは未確認のため、先に作っておく）

## B. 秘密情報の登録（オーナー）
- [ ] Settings → Environments → 新規 `ai-flow-agent`。Deployment branches を **Selected branches: main のみ**にする（mainで動く段だけがSecretを読める）
- [ ] ★ `ai-flow-agent` に Secret `CLAUDE_CODE_OAUTH_TOKEN`（`claude setup-token` で発行）を登録。**トークンは1本を全repoで共有**する。原本はパスワードマネージャーに保管し、チャット・ログ・コミットには出さない。各repoへは原本から登録する
- [ ] ★ `ai-flow-agent` に Secret `OPENAI_API_KEY`（サブレビュー用。使わないなら登録せず、`flow.yml` の `subreview` の扱いを決める）
- [ ] トークンの失効予定日を `.ai-flow/config/flow.yml` の `token_expires_on`（`YYYY-MM-DD`）に記録する。共有トークンのため、更新時はパスワードマネージャーの原本と全repoのSecret・`token_expires_on` を揃えて更新する。このrepoは**未登録のため `null` のまま**（登録後に記録する）（残り `token_min_days_left` 日を切ると新しい段が始まらない）

## C. プロジェクト値の設定（初期設定PR）
> 初期設定PRは `.github/`・`.ai-flow/` を含むため**厳格マージ**（オーナーの明示承認）。mainが空のときの最初の1回だけ、承認のもと直接反映してよい。

- [ ] README.md をアプリの概要・起動方法に置き換える
- [ ] `docs/PROJECT.md` の「未設定」を埋める。特に一括検証コマンド
- [ ] **check コマンドを3か所で同じ内容にする**：`docs/PROJECT.md`・`.github/workflows/ci.yml` の check 行（`# PROJECT VALUE` の次の1行）・`.ai-flow/config/flow.yml` の `test.command`。未設定のままだとCIとテストは必ず失敗する（初期状態は意図的に失敗）
- [ ] CIは、テストが0件の場合と全件skipの場合にfailにする。テスト失敗を成功扱いにしない（`|| true` 等で失敗を握りつぶさない）
- [ ] `flow.yml` の `test.command` と `ci.yml` のテスト実行が意味的に一致しているか確認する
- [ ] テストでネットワークが要る／要らないを確認（`test.command` は agent 段のテストで、ネットワークなしでも走れる形にする）
- [ ] デプロイ・公開に連動するファイルがあれば `strict_paths` に追加（`.ai-flow/config/flow.yml`）。本番設定など触らせたくないファイルは `forbidden_paths` に追加し、`docs/PROJECT.md`「ガードの追加」に書く
- [ ] `central.sha` と `ci.yml` の `ai-flow-core` 参照SHAは、そのまま使う（両者は**別の値でよい**：`ci.yml` は reusable workflow の版を `AI_FLOW_CI_VERSION` と一緒に管理し、`central.sha` は core の動作確認済みの版。変えるときは通常のPRで）

## D. ブランチ保護（オーナー）
- [ ] mainに保護を設定：必須ステータスチェック `ci-status`、mainへの直接pushを禁止。（`enforce_admins` が無効だと管理者は迂回できる。自動フローの判定が本線で、保護は補助）
- [ ] 初期設定PRのマージ後にこの設定をする（先にすると初期投入ができない）

## E. 動作確認（初期設定PRのマージ後）
- [ ] Actions から `ci` を `workflow_dispatch` で実行し、コミットに `ci-status` が付く
- [ ] 小さなIssue（[Issueテンプレート](../.github/ISSUE_TEMPLATE/work-item.md)）を作り、`flow:start` を付けて実装→PR→レビュー→マージ→クローズまで通ることを確認する
- [ ] `AGENTS.md`・`CLAUDE.md`・`docs/WORKFLOW.md` などのG文書が、他のプロジェクトとテンプレートから変わっていない（`diff` が空）ことを確認する
