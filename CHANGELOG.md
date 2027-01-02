# Changelog

## [1.5.10] - 2027-01-02

### English

- Updated the series list in the extension UI to use the renamed display names ActionsBoard-Duo and ServiceRoute-Duo (formerly ActionsBoard-Solo and ServiceRoute-Solo), including aria labels. Link targets are unchanged. No behaviour change; store submission will be bundled with the next release. Also fixed pre-existing markdownlint failures in `docs/requirements.md` that made pre-commit.ci fail.

### 日本語

- 拡張機能内のシリーズ一覧で、改名後の表示名 ActionsBoard-Duo / ServiceRoute-Duo（旧 ActionsBoard-Solo / ServiceRoute-Solo）を使うよう更新しました（aria-label 含む）。リンク先は変更していません。動作の変更はなく、ストア提出は次回リリースに同梱します。 あわせて、pre-commit.ci を失敗させていた `docs/requirements.md` の既存の markdownlint 指摘を修正しました。

## [1.5.9] - 2026-12-09

### English

- Reconciled the canonical store listing copy under `store-listing/` against the current Chrome Web Store and Microsoft Edge Add-ons text and recorded the result in the notes of `store-listing/chrome.md` and `store-listing/edge.md`. The short-description difference is the intended privacy-wording standardisation; the detailed description in the canonical copy still differs from the current store text, so the canonical copy is not yet submission-ready copy (a package submission does not overwrite the detailed description). No behaviour change, and no store submission for this version.

### 日本語

- `store-listing/` のストア掲載文正本を Chrome Web Store / Microsoft Edge Add-ons の現行文と照合し、結果を `store-listing/chrome.md`・`edge.md` の注記へ反映しました。短い説明の差異はプライバシー文言の標準化による意図した変更です。詳細説明は正本がストア現行文と異なるため、正本は未だ提出用文ではありません（パッケージ提出では詳細説明は上書きされません）。動作の変更はなく、この版はストアへ提出しません。

## [1.5.8] - 2026-12-08

### English

- Rewrote the README so the Japanese text is a full counterpart of the English text, section for section (overview, key features, privacy and security, installation, usage, disclaimer and license), and added the standard Language / 言語 switcher. No behaviour change.

### 日本語

- README の日本語を、英語の全節（概要、主な機能、プライバシーとセキュリティ、インストール、使い方、免責事項・ライセンス）に対応する全文に書き直し、シリーズ標準の言語切替（Language / 言語）を追加しました。動作の変更はありません。

## [1.5.7] - 2026-12-08

### English

- Added the canonical store listing copy under `store-listing/` (Chrome Web Store and Microsoft Edge Add-ons: name, short and detailed descriptions in Japanese and English, category, and privacy declaration notes), and linked to it from the README. The copy was drafted from the README and `_locales` and has not yet been reconciled with the current store text; reconciliation happens at submission time. No extension behavior changes.

### 日本語

- ストア掲載文の正本を `store-listing/` に追加しました（Chrome Web Store / Microsoft Edge Add-ons それぞれの名前・短い説明・詳細説明の日英、カテゴリ、プライバシー関連の申告メモ）。README から正本へのリンクも追加しています。掲載文は README と `_locales` から起こしたもので、ストア側の現行文とは未照合です（照合は提出時に行います）。拡張機能の動作に変更はありません。

## [1.5.6] - 2026-12-08

### English

- Added this changelog to record changes from this version onward.
- Replaced all native `confirm()` / `alert()` calls on the options page (template deletion, category deletion, reset to defaults, and import errors) with an in-page modal dialog in the existing Material Design 3 style. Confirmation dialogs initially focus the cancel button, and Escape or clicking the backdrop cancels.

### 日本語

- 本バージョン以降の変更を記録するため、この変更履歴を新設しました。
- 設定画面のブラウザ標準 `confirm()` / `alert()`（テンプレート削除、カテゴリ削除、初期化、インポート時のエラー表示）をすべて、既存の Material Design 3 様式に合わせた自前のモーダルダイアログに置き換えました。確認ダイアログではキャンセル側に初期フォーカスし、Escape キーや背景クリックでもキャンセルできます。
