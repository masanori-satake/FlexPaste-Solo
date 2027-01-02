# FlexPaste-Solo - Smart Clipboard Templates

[![version](https://img.shields.io/badge/version-1.5.10-blue)](projects/app/manifest.json)
[![Chrome Web Store](https://img.shields.io/chrome-web-store/v/egmememialdjhohecnfkimpablkjfabg?logo=google-chrome&logoColor=white&label=Chrome%20Web%20Store)](https://chromewebstore.google.com/detail/egmememialdjhohecnfkimpablkjfabg)
[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![Privacy: Local by default](https://img.shields.io/badge/Privacy-Local%20by%20default-brightgreen)](https://masanori-satake.github.io/FlexPaste-Solo/privacy.html)

<p align="center">
  <strong>Language / 言語:</strong> <a href="#english">English</a> | <a href="#japanese">日本語</a>
</p>

---

<a id="english"></a>

## English

A privacy-focused **chrome-extension**, **clipboard-manager**, and **text-formatter** that allows you to instantly insert pre-configured categorized templates and dynamic variables directly from the right-click context menu.

Store listing copy (canonical): [store-listing/](store-listing/README.md) (Chrome / Edge)

### Overview

Repeatedly typing or copying repetitive messages, dates, times, or structured notes can drain focus and productivity. **FlexPaste-Solo** streamlines your daily workflow by organizing custom templates into categories and pairing them with dynamic variables such as dates, times, workdays, and custom definitions. In a single right-click, you can paste dynamically evaluated, pre-formatted templates into web applications like **GitHub**, **Microsoft Loop**, **Google Docs**, or online chats.

### Key Features

- **2-Tier Context Menu Pasting:** Organize custom templates into categories and select them quickly via right-click for immediate insertion.
- **Dynamic Variable Engine:** Automatically expands variable chips like `{{date_with_day}}`, `{{time}}`, `{{tomorrow}}`, `{{next_workday}}`, `{{month_last_workday}}`, and category definitions (`{{def_1}}`, `{{def_2}}`, `{{def_3}}`) at the moment of insertion.
- **Broad Paste Compatibility:** Native paste mode seamlessly inserts templates even into modern rich text editors and web applications (e.g., Teams, Microsoft Loop, GitHub) that restrict standard DOM text node insertion.
- **No-Code Chip UI & Live Preview:** Click or drag-and-drop variable chips directly into the template editor and inspect the generated output instantly with live preview.
- **Local-First Design:** All templates and settings are stored locally in `chrome.storage.local` by default. Optional cross-device sync (β) uses `chrome.storage.sync` to keep settings and templates synchronized across browsers signed into the same Google account.
- **Lightweight Productivity:** Built with Pure Vanilla JS without external dependencies to maximize privacy and performance.

<a id="en-privacy"></a>

### 🔒 Privacy & Security

- **Local-First:** Operates within your browser by default and saves settings and templates in `chrome.storage.local`. When sync is enabled, settings and templates are synchronized off-device via Chrome Sync (`chrome.storage.sync`). Excluding Chrome Sync, no external server communication, tracking, telemetry, or remote analytics are performed.
- **Zero Third-Party Dependencies:** Written in Pure Vanilla JS with no external libraries or heavy build toolchains.
- **No Data Collection:** The developer does not collect your templates, dynamic variables, or clipboard data. Only when sync is enabled are settings and templates saved and synced via Chrome Sync. See [Privacy Policy](https://masanori-satake.github.io/FlexPaste-Solo/privacy.html) and [SECURITY.md](SECURITY.md) for details.

### Installation

#### 🚀 Chrome Web Store (Recommended)

Install directly from the [Chrome Web Store](https://chromewebstore.google.com/detail/egmememialdjhohecnfkimpablkjfabg).

#### 🛠️ Developer Mode (From Source)

1. Download the latest `FlexPaste-Solo-vX.X.X.zip` from Releases or clone this repository.
2. Open `chrome://extensions` in Chrome and enable **Developer mode**.
3. Click **Load unpacked** and select the `projects/app` folder.

### Usage

1. Open settings from the extension icon or "⚙ Settings" in the right-click context menu.
2. Create categories, configure workday rules or time rounding intervals, and edit templates using variable chips.
3. Right-click any text field (`<input>`, `<textarea>`, `[contenteditable]`), navigate to `FlexPaste`, and select your template for instant insertion.

### ⚠️ Disclaimer & License

This software is provided "as is" without warranty of any kind. The developer assumes no responsibility for any damages arising from its use. Use at your own risk. Licensed under the [MIT License](LICENSE).

---

<a id="japanese"></a>

## 日本語

### FlexPaste-Solo - 定型文＆動的変数ペースト挿入

プライバシーに配慮した Chrome 拡張機能です。カテゴリごとに用意した定型文と、日付や時刻などの動的変数を組み合わせて、右クリックのメニューからすぐに挿入できます。

ストア掲載文の正本: [store-listing/](store-listing/README.md)（Chrome / Edge）

### 概要

同じような文章や日付、時刻、決まった形のメモを何度も入力したりコピーしたりすると、集中が途切れてしまいます。**FlexPaste-Solo** は、定型文をカテゴリごとに整理し、日付・時刻・稼働日・自分で定義した文句などの動的変数と組み合わせることで、日々の作業をすっきりさせます。右クリック一回で、その場で内容が決まった定型文を、**GitHub** や **Microsoft Loop**、**Google ドキュメント**、チャットなどの Web アプリに貼り付けられます。

### 主な機能

- **2階層の右クリックメニュー:** 定型文をカテゴリごとに分けられるので、数が多くても迷わず選んで、すぐに挿入できます。
- **動的変数:** `{{date_with_day}}`、`{{time}}`、`{{tomorrow}}`、`{{next_workday}}`、`{{month_last_workday}}` などの変数チップや、カテゴリ定義（`{{def_1}}`、`{{def_2}}`、`{{def_3}}`）が、挿入する瞬間に自動で展開されます。
- **幅広い貼り付け先に対応:** 通常のテキスト挿入を受け付けない Teams や Microsoft Loop、GitHub のような新しいリッチテキストエディタや Web アプリでも、ネイティブペースト方式で定型文を挿入できます。
- **チップ操作とリアルタイムプレビュー:** 変数チップをクリックしたりドラッグ＆ドロップしたりするだけで定型文に入れられ、できあがりの文面をプレビューですぐに確認できます。コードを書く必要はありません。
- **ローカルファースト:** 定型文と設定は、既定ではすべて `chrome.storage.local` に保存されます。任意の端末間同期（β）を有効にすると、`chrome.storage.sync` を使って、同じ Google アカウントでログインしたブラウザ同士で設定と定型文を同期できます。
- **軽量で速い:** 外部ライブラリを使わない Pure Vanilla JS で作られており、プライバシーと動作の軽さを両立しています。

<a id="ja-privacy"></a>

### 🔒 プライバシーとセキュリティ

- **ローカルファースト:** 既定ではブラウザの中で動作し、設定と定型文を `chrome.storage.local` に保存します。同期を有効にした場合は、Chrome Sync（`chrome.storage.sync`）を通じて設定と定型文が端末の外へ同期されます。この Chrome Sync を除き、外部サーバーとの通信、トラッキング、テレメトリ、遠隔の解析は行いません。
- **外部ライブラリなし:** Pure Vanilla JS で書かれており、外部ライブラリや重いビルドツールは使っていません。
- **データ収集なし:** 開発者が、定型文や動的変数、クリップボードの内容を収集することはありません。同期を有効にした場合にだけ、設定と定型文が Chrome Sync を通じて保存・同期されます。詳しくは[プライバシーポリシー](https://masanori-satake.github.io/FlexPaste-Solo/privacy.html)と [SECURITY.md](SECURITY.md) をご覧ください。

### インストール

#### 🚀 Chrome ウェブストア（推奨）

[Chrome ウェブストア](https://chromewebstore.google.com/detail/egmememialdjhohecnfkimpablkjfabg) から直接インストールしてください。

#### 🛠️ デベロッパーモード（ソースから）

1. Releases から最新の `FlexPaste-Solo-vX.X.X.zip` をダウンロードするか、このリポジトリをクローンします。
2. Chrome で `chrome://extensions` を開き、**デベロッパーモード**をオンにします。
3. **「パッケージ化されていない拡張機能を読み込む」**をクリックし、`projects/app` フォルダを指定します。

### 使い方

1. 拡張機能のアイコン、または右クリックメニューの「⚙ 設定」から設定画面を開きます。
2. カテゴリを作り、稼働日の決め方や時刻の丸め間隔を設定し、変数チップを使って定型文を編集します。
3. 入力欄（`<input>`、`<textarea>`、`[contenteditable]`）を右クリックし、`FlexPaste` から定型文を選ぶと、すぐに挿入されます。

### ⚠️ 免責事項・ライセンス

本ソフトウェアは無保証であり、利用により生じたいかなる損害についても開発者は責任を負いません。自己責任でご利用ください。ライセンスは [MIT License](LICENSE) です。
