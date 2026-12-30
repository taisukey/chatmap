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
  <b>English</b> · <a href="README.ja.md">日本語</a>
</p>

> keifu-family: vertical application layer · beta

**Works with any AI, and any conversation.** chatmap began as a map of Muse chats, but nothing in the grammar is Muse-specific: if your threads live in ChatGPT, Gemini, or a plain list of titles and dates, they map the same way.

A map of your Muse chats: each thread a node, each branch, handover or recurring delivery an edge, on a timeline you can play back. It is a skill — instructions an AI assistant follows — not an app.

**Live demo: [taisukey.github.io/chatmap](https://taisukey.github.io/chatmap/)** — the pages there are served from this repository's `docs/` folder, so what you see is the code in this repo, running.

Quote drawer prototype (fictional data only): [sample-quote-drawer](https://taisukey.github.io/chatmap/sample-quote-drawer.en.html)

Cross-meeting utterance search prototype (fictional data only): [sample-meeting-search](https://taisukey.github.io/chatmap/sample-meeting-search.en.html)

![chatmap demo — the landscape grows day by day](docs/images/demo-en.gif)

## Two ways to use it

- **A. Standalone viewer** — download one HTML file, swap in your JSON, open it. No install, no build. → [Standalone viewer](#standalone-viewer--one-html-file-your-data)
- **B. Muse skill** — hand this repository to your assistant and ask "Map my chats." → [Use it](#use-it--as-a-muse-skill)

## Use it — as a Muse skill

1. Give this repository to your Muse assistant (or install the skill).
2. Ask: **“Map my chats.”**
3. You get back one HTML file with the map of your own threads.

**For coding agents:** a skill is included — `npx skills add taisukey/chatmap`
teaches your agent the CM_DATA shape and the historic-timeline grammar, so
it builds a thread map without guessing.

## keifu — the viewer on its own

The viewer underneath also ships separately as **keifu** （系譜， "lineage"): one zero-dependency file. keifu moved into its own repository on 2026-11-27 — [github.com/taisukey/keifu](https://github.com/taisukey/keifu), also on npm as [`@taisukey/keifu`](https://www.npmjs.com/package/@taisukey/keifu). The `keifu/` folder here is kept as a pointer.

```js
var h = keifu.mount(el, { nodes: [...], edges: [...] }, {});
h.setLayout("hierarchy");   // or "force" / "timeline"
```

You get graph / cards / tree views, a detail panel whose composition and where-used lists are derived from the edges, and — when the data carries days — a lineage timeline with playback and ghost display for superseded nodes. The handle adds programmatic control (`select`, `focus`, `filter`, `collapse`, `setData`, …), callbacks, render hooks for nodes and the detail panel, tone presets, and `exportSVG()`. The [keifu demo](https://taisukey.github.io/keifu/demo.html) drives all of it from buttons, so you can try the API without writing code.

![keifu demo — a bill of materials drawn by keifu.js alone](docs/images/keifu-en.png)

![keifu demo — switching layouts](docs/images/keifu-en.gif)

What changed in each version is in the commit history and the releases; the demo above is the current state.

## Which template should I use?

The skill renders with `assets/chat-map-template-v24.html` (v2.4, current), which carries everything: graph / cards / tree, search with a date-range filter that stays applied until you clear it, the new-arrival highlight, the three tones, chapter navigation under the graph, and hover previews for chats that carry an image. (The file name follows the template generation, not the release number.) Older templates stay in the repo:

- **v1** (`assets/chat-map-template.html`) — the original graph-only map, the lightest option.
- **v2** (`assets/chat-map-template-v2.html`) — graph + cards, from before the tree view and the mono tone.
- **v2.1** (`assets/chat-map-template-v21.html`) — no date-range filter.
- **v2.2** (`assets/chat-map-template-v22.html`) — the date-range filter, before it learned to stay applied.
- **v2.3** (`assets/chat-map-template-v23.html`) — the date-range filter that stays applied, before hover previews and chapter navigation joined the template itself.

## Standalone viewer — one HTML file, your data

Nothing about the viewer is specific to chats. Give it nodes and edges as JSON — a family tree, a team chart, the parts of a machine — and it draws the network. One HTML file on your site, your data swapped in; no install, no tracking, works offline. If you can edit HTML: plain SVG in a single file, one JSON contract, nodes stay in the DOM (searchable, styleable via CSS variables, readable by screen readers in the card and tree views).

No Node.js, no npm, no build step. Three steps:

1. Download [`assets/chat-map-template-v24.html`](assets/chat-map-template-v24.html) and rename it to `my-map.html`.
2. Open it in a text editor and search for `window.CM_DATA`.
3. Replace that one object with your data, save, and double-click the file.

```js
window.CM_DATA = {
  dates: ["2026-01-01", "2026-01-02"],   // the timeline axis
  nodes: [
    { id: "main", label: "Main chat", cluster: "hub", day: 0, role: "start" },
    { id: "side", label: "Side chat", cluster: "env", day: 1, role: "branch" }
  ],
  edges: [ { a: "main", b: "side", t: "branch", day: 1 } ],
  events: [ { day: 1, text: "Side chat branched off" } ]
};
```

`day` is an index into `dates`; `a` / `b` are node ids; `t` is one of `branch` / `handover` / `recurring` / `related`. That is the whole contract.

### From another AI's export

No converter to install: the mapping is small enough to do by hand, or to hand to
any assistant. Whatever the export shape — ChatGPT's `conversations.json`,
a Gemini takeout, a spreadsheet of thread titles — you only need four facts per
thread: a stable id, a title, the day it started, and which thread it came from.

Ready-made converters for the two largest exports ship in [`tools/chat-history/`](tools/chat-history/): dependency-free Node.js scripts that turn a ChatGPT `conversations.json` or a Claude export into CM_DATA.

| In the export | In CM_DATA |
|---|---|
| conversation id | `nodes[].id` |
| title | `nodes[].label` |
| created date | an entry in `dates`, its index in `nodes[].day` |
| parent / branched-from thread | an edge `{ a: parent, b: this, t: "branch", day }` |
| topic or folder | `nodes[].cluster` (any short word; it only picks a colour) |

A fictional two-thread export becomes:

```js
window.CM_DATA = {
  dates: ["2026-03-01", "2026-03-04"],
  nodes: [
    { id: "trip-planning", label: "Trip planning", cluster: "life", day: 0, role: "start" },
    { id: "hotel-shortlist", label: "Hotel shortlist", cluster: "life", day: 1, role: "branch" }
  ],
  edges: [ { a: "trip-planning", b: "hotel-shortlist", t: "branch", day: 1 } ],
  events: [ { day: 1, text: "Hotel shortlist branched off" } ]
};
```

Relations the export does not record — handovers, recurring deliveries — are
yours to add from memory, or to leave out. The map never needs message bodies:
titles and dates are enough.

<details>
<summary><b>What it produces</b></summary>

- **Nodes** — one per chat thread, coloured by theme cluster, archived threads faded
- **Edges** — four kinds: *branch* (a topic split off), *handover* (work or a skill was transferred), *recurring* (a scheduled job delivers there), *related* (same subject, no transfer)
- **Three views** — force-directed graph with timeline playback, grouped cards, and a foldable tree
- **Three tones** — standard, dark, and monochrome (mono)
- **Details on tap** — each thread's role, its birthday, and its dated connections
- **Chapter navigation** — a film strip under the graph moves cluster by cluster, gliding to fit each one, with a readout of where you are (chapter n of N, zoom level)
- **Hover previews** — a chat that carries an image shows a small preview card on hover

<p>
<img src="docs/images/graph-en.png" width="49%" alt="Graph view, standard tone">
<img src="docs/images/graph-dark-en.png" width="49%" alt="Graph view, dark tone">
</p>

![Card view](docs/images/cards-en.png)

![Tree view](docs/images/tree-en.png)

*Tree view: clusters as folders, chats as files.*

![Graph view, monochrome (mono) tone](docs/images/graph-mono-en.png)

*The monochrome (mono) tone.*

</details>

<details>
<summary><b>How it works</b></summary>

The skill is a procedure, not a script. The assistant enumerates your threads (including archived ones), dates each from the conversation record — ungrounded dates are labelled estimates, never dressed up as exact — classifies relations from evidence only, and renders through the bundled template by replacing its single `CM_DATA` object.

It never invents a date or a relation, never posts into the threads it maps, and quotes no conversation content — titles and one-line roles only.

Optional: timeline entries can link to Obsidian summary notes via `obsidian://` URIs (works in a real browser; inside Muse's clients the timeline renders as plain text).

</details>

<details>
<summary><b>Layout</b></summary>

- `SKILL.md` — the skill itself
- `assets/chat-map-template-v24.html` — the unified widget (graph / cards / tree × standard / dark / mono, date-range filter that stays applied, hover previews, chapter navigation)
- `assets/chat-map-template-v23.html` — the previous unified widget (date-range filter that stays applied)
- `assets/chat-map-template-v22.html` — the date-range filter, before it learned to stay applied
- `assets/chat-map-template-v21.html` — no date-range filter
- `assets/chat-map-template-v2.html` — graph / cards only
- `assets/chat-map-template.html` — the original graph-only template (v1)
- `keifu/` — a pointer to keifu's own repository (the component moved out on 2026-11-27)
- `tests/` — static checks for the templates and the `CM_DATA` contract (see below)

</details>

<details>
<summary><b>Checks</b></summary>

Static checks for the templates, the data contract and the README's links — Python 3 standard library only, no installs:

```sh
python3 tests/run_tests.py
```

The same validator can check an exported data file on its own: `python3 tests/run_tests.py --data <file.json>`. Rendering in a real browser is not covered; see `tests/README.md` for exactly what is and is not checked.

</details>

<details>
<summary><b>FAQ</b></summary>

**Is this an app?** No — a *skill*: instructions an AI assistant follows. Nothing to install or run on its own.

**Will it work with my conversations?** Yes — the map is built from your own record. It helps most if you use side chats: the more threads and handovers, the more the landscape is worth drawing.

**Other AI agents?** Yes. The skill uses the standard agent-skills format (`SKILL.md`), and the viewer is one HTML file with a JSON contract — neither depends on Muse. It was born there, and that is where it is verified daily; other agents follow the same instructions.

</details>

## The family

One grammar, a renderer for each role:

- [keifu](https://github.com/taisukey/keifu) — 2D in the browser, to read
- [keifu-3d](https://github.com/taisukey/keifu-3d) — 3D, to look at
- [keifu-tui](https://github.com/taisukey/keifu-tui) — the terminal, to check from a shell
- [keifu-mcp](https://github.com/taisukey/keifu-mcp) — MCP, for agents to ask the lineage
- [keifu-balloon](https://github.com/taisukey/keifu-balloon) — the expression layer, to play back
- [keifu-quicklook](https://github.com/taisukey/keifu-quicklook) — Quick Look in Finder, to glance
- [herdr-keifu](https://github.com/taisukey/herdr-keifu) — herdr plugin, session lineage in a pane ([marketplace](https://herdr.dev/tui/plugins/))
- [ohgi](https://github.com/taisukey/ohgi) — sunburst / icicle views of the same trees
- [holon](https://github.com/taisukey/holon) — tree exploration where every part can become the whole
- chatmap — a skill that maps chat threads (this repo)
- The grammar itself: [keifu grammar 1](https://taisukey.github.io/keifu/grammar.html) — the spec in words, with the JSON Schema and the conformance guide.
- Converters: [the converter contract](https://taisukey.github.io/keifu/converters.html) — the promises every converter in the family keeps, and the pair fixture that checks them.

The version history lives in [CHANGELOG.md](CHANGELOG.md).

---

Created by taisukey with Muse. Commits to this repository carry a `Co-authored-by: Muse` trailer — AI collaboration is disclosed upfront, on purpose.

Maintained by [Studio Tico](https://studiotico.com/).
