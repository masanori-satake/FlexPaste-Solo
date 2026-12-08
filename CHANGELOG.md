# Changelog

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
