# FlexPaste-Solo — Microsoft Edge Add-ons 掲載文（正本）

> 2026-12-09照合済み。短い説明は意図した変更（プライバシー文言の標準化）。詳細説明はストア現行文と異なり、正本は未だ提出用文ではない（パッケージ提出では詳細説明は上書きされない）。差異の要点: ストア現行文にあるダイアログ入力の説明と「おすすめ」の節が正本に無く、Edge の現行文は Chrome とは別文である疑いがある。
> 掲載文を変更するときは、まず本ファイルを更新してからストア側へ反映してください。短い説明は `projects/app/_locales/` の説明文と一致させます。

## 基本情報

- ストア: Microsoft Edge Add-ons
- Edge 製品 ID（Partner Center）: `d534b03c-14b0-4fc9-90c1-dde716e64704`
- カテゴリ: Productivity（仕事効率化）（ストア側の現行値と未照合。提出時に照合する）
- プライバシーポリシー: `https://masanori-satake.github.io/FlexPaste-Solo/privacy.html` （`projects/web/privacy.html`）

## 名前

- 日本語: FlexPaste-Solo - 右クリック定型文＆日付・時刻変数テンプレート
- English: FlexPaste-Solo - Text Expander with Date & Time Variables

## 短い説明（`_locales` と一致）

### 日本語

```text
右クリックで定型文を高速ペースト。時刻の丸め、将来日付計算、コピー文字列の自動加工で日報やAIプロンプト入力を効率化。標準はローカル（同期は任意・初期OFF）。
```

### English

```text
Right-click date/time templates. Insert formatted text & AI prompts instantly. Local by default (sync optional, off by default).
```

## 詳細説明

### 日本語

```text
FlexPaste-Solo は、右クリック（コンテキストメニュー）を起点とし、設定画面で事前に作成したカテゴリ別テンプレートと動的変数を組み合わせて、ペーストした瞬間に文脈や現在日時を反映して完成させる定型文流し込みツールです。

主な特徴:
・2階層コンテキストメニュー: カテゴリ別のグループ化により、膨大な定型文も迷わず右クリックから選択・挿入できます。
・リアルタイム動的変数エンジン: 日時、相対日付、月末・稼働日、カテゴリ定義文を挿入の瞬間に自動計算して適用します。時刻の丸めや将来日付の計算にも対応します。
・高度なペースト入力モード: 直接的なテキスト挿入に対応していない GitHub、Microsoft Loop、Teams 等の Web アプリケーションでも確実にテンプレートを入力できます。
・ノーコード変数挿入 & リアルタイムプレビュー UI: 設定画面でチップをクリック/ドラッグ＆ドロップするだけで変数を配置でき、プレビューで最終出力を事前に確認できます。
・コピー文字列の自動加工: クリップボードのテキストへ行番号付与、引用形式化、余分な空白の除去、1行化、コードブロック化などを適用して挿入できます。

プライバシー:
・標準ではすべてのデータがブラウザ内の chrome.storage.local に保存されます。「端末間同期（β）」を有効にした場合のみ、設定とテンプレートデータがブラウザ標準の同期機能（chrome.storage.sync）を通じて端末外に保存され、同一アカウント間で自動同期されます（初期 OFF）。
・このブラウザ同期を除き、外部サーバー通信、外部 API 通信、トラッキング、アナリティクス、テレメトリは行いません。開発者がテンプレート内容やクリップボードデータを収集することはありません。
```

### English

```text
FlexPaste-Solo inserts pre-configured categorized templates combined with dynamic variables directly from the right-click context menu, evaluating dates, times, and other context at the moment of pasting.

Key features:
- 2-tier context menu pasting: organize templates into categories and select them quickly via right-click for immediate insertion.
- Dynamic variable engine: automatically expands variables for dates, times, relative dates, month-end and workdays, and category definitions at insertion time, including time rounding and future-date calculation.
- Broad paste compatibility: native paste mode inserts templates even into modern rich text editors and web applications (e.g. Teams, Microsoft Loop, GitHub) that restrict standard DOM text insertion.
- No-code chip UI and live preview: click or drag-and-drop variable chips into the template editor and inspect the generated output instantly.
- Clipboard text processing: insert clipboard text with line numbers, as block quotes, trimmed, joined into a single line, or wrapped as a code block.

Privacy:
- Local by default: all templates and settings are stored in chrome.storage.local. Only when the optional cross-device sync (beta) is enabled are settings and templates synchronized off-device via the browser's built-in sync (chrome.storage.sync) across browsers signed into the same account. Sync is off by default.
- Excluding that browser sync, no external server communication, tracking, telemetry, or remote analytics are performed. The developer does not collect your templates, dynamic variables, or clipboard data.
```

## プライバシー関連の申告メモ

Microsoft Edge Add-ons（Partner Center）のプライバシー関連入力（データ収集の申告・プライバシーポリシー URL 等）へ入力する内容のメモ。

- 唯一の目的（日本語）: 右クリックメニューから、カテゴリ別定型文と日付・時刻などの動的変数を組み合わせて入力欄へ即座に貼り付けること。
- Single purpose (English): Insert categorized text templates combined with dynamic variables such as dates and times into text fields from the right-click menu.
- データ収集の申告: 開発者はユーザーデータを収集しない。標準ではテンプレート・設定は `chrome.storage.local` のみに保存される。任意の「端末間同期（β）」（初期 OFF）を有効にした場合のみ、設定とテンプレートがブラウザ標準の同期機能 `chrome.storage.sync` 経由で同一アカウントの端末間に保存・同期される（ブラウザ提供元のアカウント同期サービスで処理される。開発者がデータを受け取ることはない）。この同期の扱いを申告文に明記する。
- 外部通信: ブラウザ同期を除き、外部サーバー通信・クラウド API・テレメトリ・アクセス解析・追跡スクリプトは一切ない。
- リモートコード: 使用しない（同梱コードのみで動作）。
- 権限の理由: `contextMenus` は右クリックメニューにカテゴリと定型文を表示するため。`storage` はテンプレートと設定を保持するため。`activeTab` / `scripting` は、ユーザーが定型文を選択した際にアクティブなタブの入力要素へテキストを挿入するため。任意権限 `clipboardRead` / `clipboardWrite` は、ユーザーの許可を得て使用する。クリップボード文字列の加工・挿入に加え、ペースト入力モードを有効にしたカテゴリでは、クリップボード変数を含まないテンプレートでも展開後の文字列をクリップボードに書き込んでから貼り付ける。
- プライバシーポリシー URL: `https://masanori-satake.github.io/FlexPaste-Solo/privacy.html` （`projects/web/privacy.html`）

## 提出時チェック

- [ ] ストア側の現行文（名前・短い説明・詳細説明・カテゴリ）と本ファイルを照合し、差異があればどちらを正とするか決めて本ファイルへ反映した
- [ ] 短い説明が `projects/app/_locales/ja/messages.json` / `en/messages.json` の説明文と一致している
- [ ] プライバシー申告（データ収集・権限の理由・プライバシーポリシー URL）が現行の manifest の権限と一致している
