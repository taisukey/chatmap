<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/logo-dark.svg">
    <img src="docs/images/logo-light.svg" alt="chatmap logo" width="88">
  </picture>
</p>

# chatmap

<p align="center">
  <a href="https://github.com/taisukey/chatmap/releases"><img src="https://img.shields.io/github/v/release/taisukey/chatmap" alt="Latest release"></a>
  <a href="https://github.com/taisukey/chatmap/actions/workflows/tests.yml"><img src="https://github.com/taisukey/chatmap/actions/workflows/tests.yml/badge.svg" alt="tests"></a>
  <a href="https://github.com/taisukey/chatmap/blob/main/LICENSE"><img src="https://img.shields.io/github/license/taisukey/chatmap" alt="License: MIT"></a> <a href="https://deepwiki.com/taisukey/chatmap"><img src="https://devin.ai/assets/askdeepwiki.png" alt="Ask DeepWiki" height="20"></a>
</p>
<p align="center">
  <a href="https://taisukey.github.io/chatmap/"><img src="docs/images/demo-button.svg" alt="See sample chat maps"></a>
</p>

<p align="center">
  <a href="README.md">English</a> · <b>日本語</b>
</p>

> keifu-family：バーティカル・アプリケーション・レイヤー・beta

**どの AI でも、どの会話でも使えます。** chatmap は Muse のチャット地図として生まれましたが、文法に Muse 専用の部分はありません。スレッドが ChatGPT や Gemini にあっても、題名と日付の素のリストでも、同じように地図になります。

チャットが Main と多数の Side chat に枝分かれすると、全体像が見えなくなります。chatmap は各スレッドをノード、関係（分岐／引継ぎ／定期配信／関連）をエッジとして一枚の地図にし、日付スライダーと再生で「いつ何が生まれたか」まで辿れるエージェントスキルです。アプリではなく、AI アシスタントが従う指示書（スキル）です。

**ライブデモ：[taisukey.github.io/chatmap](https://taisukey.github.io/chatmap/)** — このリポジトリの `docs/` フォルダから配信しています。目にするのは、このリポジトリのコードがそのまま動いている姿です。

引用ドロワーの試作（架空データのみ）：[sample-quote-drawer](https://taisukey.github.io/chatmap/sample-quote-drawer.html)

発話の横断検索の試作（架空データのみ）：[sample-meeting-search](https://taisukey.github.io/chatmap/sample-meeting-search.html)

![chatmap デモ — 日ごとに育っていく地図](docs/images/demo-ja.gif)

## 使い方2つ

- **A. 単体ビューア** — HTML ファイル1つをダウンロードし、自分の JSON に差し替えて開く。インストールもビルドも不要 → [単体ビューア](#単体ビューア--html-ファイル1つ自分のデータで)
- **B. Muse スキル** — このリポジトリをアシスタントに渡して「チャットを地図にして」と頼む → [使い方](#使い方--muse-スキルとして)

## 使い方 — Muse スキルとして

1. このリポジトリを Muse アシスタントに渡します（またはスキルをインストールします）
2. 「私のチャットの地図を作って」と頼みます
3. 自分のスレッドの地図が、HTML ファイル1つで返ってきます

**コーディングエージェント向け:** スキルを同梱しています。`npx skills add taisukey/chatmap`
で、CM_DATA の形と Historic Timeline の文法をエージェントへ教えられます。

## keifu — ビューア単体で

土台のビューアは **keifu（系譜）** として単体でも公開しています（依存ゼロの1ファイル）。keifu は 2026-11-27 に独立リポジトリへ移りました —— [github.com/taisukey/keifu](https://github.com/taisukey/keifu)、npm では [`@taisukey/keifu`](https://www.npmjs.com/package/@taisukey/keifu) です。このリポジトリの `keifu/` フォルダは、移転先への案内として残しています。

```js
var h = keifu.mount(el, { nodes: [...], edges: [...] }, {});
h.setLayout("hierarchy");   // or "force" / "timeline"
```

グラフ／カード／ツリーの3つの見方が得られ、詳細パネルにはエッジから導かれる構成と「どこで使われているか」の一覧が出ます。データに日付（day）があれば、再生できる系譜タイムラインと、置き換えられたノードのゴースト表示も付きます。ハンドルからは `select`、`focus`、`filter`、`collapse`、`setData` などのプログラム制御、コールバック、ノードと詳細パネルの描画フック、色調プリセット、`exportSVG()` が使えます。[keifu のデモ](https://taisukey.github.io/keifu/demo.html)では API の全部をボタンから試せるので、コードを書かずに触れます。

![keifu デモ — keifu.js だけで描いた部品表](docs/images/keifu-en.png)

![keifu デモ — レイアウトの切替](docs/images/keifu-en.gif)

各版で何が変わったかは、コミット履歴とリリースにあります。上のデモが現在の状態です。

## どのテンプレートを使うか

スキルは `assets/chat-map-template-v24.html`（v2.4、現行）で描画します。グラフ／カード／ツリー、解除するまで効き続ける期間フィルタ付き検索、新着ハイライト、色調3種、グラフ下の区画ナビ、画像を持つチャットのホバープレビューの全部入りです（ファイル名はリリース番号でなくテンプレートの世代を表します）。古いテンプレートもリポジトリに残しています：

- **v1**（`assets/chat-map-template.html`）— 初代のグラフだけの地図。いちばん軽い選択です
- **v2**（`assets/chat-map-template-v2.html`）— グラフ＋カード。ツリー表示と mono の色調が入る前の版です
- **v2.1**（`assets/chat-map-template-v21.html`）— 期間フィルタが入る前の版です
- **v2.2**（`assets/chat-map-template-v22.html`）— 期間フィルタ入り。ただし検索を閉じると解除される版です
- **v2.3**（`assets/chat-map-template-v23.html`）— 解除まで効く期間フィルタ入り。ホバープレビューと区画ナビがテンプレート自体に入る前の版です

## 単体ビューア — HTML ファイル1つ、自分のデータで

ビューアのどこにも、チャット専用の部分はありません。ノードとエッジを JSON で渡せば —— 家系図、チームの構成図、機械の部品 —— ネットワークを描きます。自分のサイトに HTML ファイル1つ、データを差し替えるだけ。インストールも追跡もなく、オフラインでも動きます。HTML を編集できるなら：単一ファイルの素の SVG、JSON の契約は1つ、ノードは DOM に残ります（検索でき、CSS 変数で見た目を変えられ、カードとツリーの見方ではスクリーンリーダーでも読めます）。

Node.js も npm もビルドも要りません。手順は3つです：

1. [`assets/chat-map-template-v24.html`](assets/chat-map-template-v24.html) をダウンロードして `my-map.html` に名前を変える
2. テキストエディタで開き、`window.CM_DATA` を検索する
3. そのオブジェクト1つを自分のデータに置き換えて保存し、ダブルクリックで開く

```js
window.CM_DATA = {
  dates: ["2026-01-01", "2026-01-02"],   // 時間軸
  nodes: [
    { id: "main", label: "Main chat", cluster: "hub", day: 0, role: "起点" },
    { id: "side", label: "Side chat", cluster: "env", day: 1, role: "分岐" }
  ],
  edges: [ { a: "main", b: "side", t: "branch", day: 1 } ],
  events: [ { day: 1, text: "Side chat が分岐" } ]
};
```

`day` は `dates` の何番目かを表す番号、`a` / `b` はノードの `id`、`t` は `branch` / `handover` / `recurring` / `related` のどれかです。契約はこれだけです。

### 他の AI の書き出しから

変換ツールのインストールは要りません。対応付けは小さいので、手でも、どの
アシスタントに頼んでもできます。書き出しの形が何であれ —— ChatGPT の
`conversations.json`、Gemini のテイクアウト、スレッド題名の表 ——
必要なのはスレッドごとに4つだけです。安定した id、題名、始まった日、
どのスレッドから生まれたか、です。

ChatGPT と Claude の書き出し向けの変換器は [`tools/chat-history/`](tools/chat-history/) に同梱しています。依存ゼロの Node.js スクリプトで、書き出しファイルを CM_DATA へ変換します。

| 書き出し側 | CM_DATA 側 |
|---|---|
| 会話 id | `nodes[].id` |
| 題名 | `nodes[].label` |
| 作成日 | `dates` の項目と、その番号を `nodes[].day` へ |
| 親／分岐元のスレッド | エッジ `{ a: 親, b: これ, t: "branch", day }` |
| 話題やフォルダ | `nodes[].cluster`（短い言葉なら何でも。色を選ぶだけです） |

架空の2スレッドの書き出しは、こうなります。

```js
window.CM_DATA = {
  dates: ["2026-03-01", "2026-03-04"],
  nodes: [
    { id: "trip-planning", label: "旅行の計画", cluster: "life", day: 0, role: "起点" },
    { id: "hotel-shortlist", label: "ホテル候補", cluster: "life", day: 1, role: "分岐" }
  ],
  edges: [ { a: "trip-planning", b: "hotel-shortlist", t: "branch", day: 1 } ],
  events: [ { day: 1, text: "ホテル候補が分岐" } ]
};
```

書き出しに記録のない関係 —— 引継ぎや定期配信 —— は、記憶から足しても、
省いても構いません。地図に会話の本文は要りません。題名と日付で足ります。

<details>
<summary><b>作られるもの</b></summary>

- **ノード** — チャットのスレッド1つに1つ。テーマのクラスタで色分けし、アーカイブ済みのスレッドは薄く表示します
- **エッジ** — 4種類：*分岐*（話題が分かれた）、*引継ぎ*（仕事やスキルが移った）、*定期*（定期ジョブがそこへ届ける）、*関連*（同じ主題で、移転はない）
- **3つの見方** — タイムライン再生つきの力学グラフ、グループ化したカード、折り畳めるツリー
- **3つの色調** — 標準、ダーク、モノクロ（mono）
- **タップで詳細** — 各スレッドの役割、生まれた日、日付つきのつながり
- **区画ナビ** — グラフ下のフィルム帯でクラスタごとに移動でき、選ぶとその区画に寄ります。今どこにいるか（何番目の区画か、拡大率）も読み取れます
- **ホバープレビュー** — 画像を持つチャットは、ホバーで小さなプレビューカードが出ます

<p>
<img src="docs/images/graph-en.png" width="49%" alt="Graph view, standard tone">
<img src="docs/images/graph-dark-en.png" width="49%" alt="Graph view, dark tone">
</p>

![カードの見方](docs/images/cards-en.png)

![ツリーの見方](docs/images/tree-en.png)

*ツリーの見方：クラスタがフォルダ、チャットがファイル。*

![グラフの見方、モノクロ（mono）の色調](docs/images/graph-mono-en.png)

*モノクロ（mono）の色調。*

</details>

<details>
<summary><b>仕組み</b></summary>

スキルはスクリプトでなく手順です。アシスタントがスレッドを（アーカイブ済みも含めて）数え上げ、会話の記録から日付を付け —— 根拠のない日付は「目安」と明記し、正確な日付のように見せません —— 関係は証拠からだけ分類し、同梱テンプレートの `CM_DATA` オブジェクト1つを差し替えて描画します。

日付や関係を発明することはなく、地図にしたスレッドへ投稿することもなく、会話の内容は引用しません（タイトルと1行の役割だけです）。

任意で、タイムラインの項目から Obsidian の要約ノートへ `obsidian://` URI でつなげます（通常のブラウザで動きます。Muse のクライアント内ではタイムラインはプレーンテキストで表示されます）。

</details>

<details>
<summary><b>構成</b></summary>

- `SKILL.md` — スキルそのもの
- `assets/chat-map-template-v24.html` — 統合ウィジェット（グラフ／カード／ツリー × 標準／ダーク／mono、解除まで効く期間フィルタ、ホバープレビュー、区画ナビ付き）
- `assets/chat-map-template-v23.html` — 1つ前の統合ウィジェット（解除まで効く期間フィルタ付き）
- `assets/chat-map-template-v22.html` — 期間フィルタ付き（検索を閉じると解除される版）
- `assets/chat-map-template-v21.html` — 期間フィルタなし
- `assets/chat-map-template-v2.html` — 前の統合ウィジェット（グラフ／カード）
- `assets/chat-map-template.html` — 初代のグラフだけのテンプレート（v1）
- `keifu/` — keifu 本体のリポジトリへの案内（部品は 2026-11-27 に移転）
- `tests/` — テンプレートと `CM_DATA` 契約の静的チェック（下記）

</details>

<details>
<summary><b>チェック</b></summary>

テンプレート、データ契約、README のリンクの静的チェックです。Python 3 の標準ライブラリのみで、追加インストールは要りません：

```sh
python3 tests/run_tests.py
```

同じ検証器で、書き出したデータファイルを単体でチェックすることもできます：`python3 tests/run_tests.py --data <file.json>`。実際のブラウザでの描画は対象外です。何をチェックし、何をしないかは `tests/README.md` にあります。

</details>

<details>
<summary><b>FAQ</b></summary>

**これはアプリですか？** いいえ —— *スキル*（AI アシスタントが従う指示書）です。単体でインストールしたり実行したりするものはありません。

**自分の会話でも使えますか？** 使えます —— 地図は自分の記録から作ります。Side chat を使う人ほど向いています：スレッドと引継ぎが多いほど、描く価値のある景色になります。

**他の AI エージェントでは？** 使えます。スキルは標準の agent-skills 形式（`SKILL.md`）で、ビューアは JSON 契約を持つ HTML ファイル1つです。どちらも Muse に依存しません。生まれた場所は Muse で、日々の検証もそこですが、他のエージェントも同じ指示に従えます。

</details>

## 一家

文法は1つ、役割ごとにレンダラーを分けます。

- [keifu](https://github.com/taisukey/keifu) — ブラウザの 2D、読むため
- [keifu-3d](https://github.com/taisukey/keifu-3d) — 3D、眺めるため
- [keifu-tui](https://github.com/taisukey/keifu-tui) — ターミナル、シェルから確認するため
- [keifu-mcp](https://github.com/taisukey/keifu-mcp) — MCP、エージェントが系譜へ質問するため
- [keifu-balloon](https://github.com/taisukey/keifu-balloon) — 吹き出しの表現層、流すため
- [keifu-quicklook](https://github.com/taisukey/keifu-quicklook) — Finder の Quick Look、ひと目で見るため
- [herdr-keifu](https://github.com/taisukey/herdr-keifu) — herdr プラグイン、ペインでセッションの系譜を見る（[マーケットプレイス](https://herdr.dev/tui/plugins/)）
- [ohgi](https://github.com/taisukey/ohgi) — 同じ木のサンバースト／icicle 表示
- [holon](https://github.com/taisukey/holon) — どの部分も全体になれる木の探索
- chatmap — チャットのスレッドを地図にするスキル（この repo）
- 文法そのもの：[keifu 文法 1](https://taisukey.github.io/keifu/grammar.ja.html) — 言葉での仕様。JSON Schema と適合の案内もここから辿れます。
- 変換器：[変換器の型](https://taisukey.github.io/keifu/converters.ja.html) — 一家の変換器が守る約束と、それを測るペアフィクスチャ。

変更履歴は [CHANGELOG.md](CHANGELOG.md) にあります。

---

taisukey が Muse と作成。このリポジトリのコミットには `Co-authored-by: Muse` のトレーラを付け、AI との協働を最初から開示しています。

保守は [Studio Tico](https://studiotico.com/) が行っています。
