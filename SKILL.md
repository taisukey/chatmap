---
name: chatmap
description: Draw the user's conversation landscape as one map — every chat thread as a node, branch / handover / recurring-delivery / related edges between them, fused with a historic timeline the user can replay day by day. Use when the user asks for a map, graph or overview of their chats, side chats or threads, or wants the map refreshed after threads are added.
---

# chatmap

Draw the user's conversation landscape as one map: every chat thread (a main chat and its side chats / topic threads) as a node, the relations between them as edges, fused with a historic timeline so the map can be replayed day by day and watched growing. Born from a real 16-thread Muse landscape; no equivalent skill was found in public skill catalogs or a GitHub search at the time — the nearest neighbour, knowledge-graph-memory, turns session logs into Obsidian memory notes, which is a different job.

## Status

- **v1** — `assets/chat-map-template.html`: the original Graph × Historic Timeline widget.
- **v2** — `assets/chat-map-template-v2.html`: a unified widget that adds a grouped-cards view, a tone toggle and optional Obsidian links.
- **v2.1** — `assets/chat-map-template-v21.html`: adds a third view (a foldable tree — clusters as folders, chats as files) and a third tone (monochrome “mono”: grey structure, monospace type, one yellow highlight for the selection).
- **v2.2** — `assets/chat-map-template-v22.html`: adds a date-range filter to the search — from/to picked from the map's own date axis, filtering the timeline feed as well; results render as compact chips, and clicking the date readout filters to that single day.
- **v2.3** — `assets/chat-map-template-v23.html`: the date-range filter now stays applied after the search row closes, shown as a badge with a × to clear it; counts follow the archived toggle everywhere; capped search results say how many more there are; dragging a node no longer selects it; the whole template runs on iPad 3 / iOS 9 Safari (cards layout without CSS Grid; no NodeList.forEach, SVG classList, or toggle-with-force); the date readout is a tappable pill and reads 全期間 (all periods) in the cards and tree views.
- **v2.4 (current)** — `assets/chat-map-template-v24.html`: adds hover previews — a node whose data carries an `img` shows a floating card with the image, its label and its role when hovered (on touch devices, a tap toggles the card) — and chapter navigation under the graph: a film strip of the map's own clusters, a contents dropdown with per-chapter counts, and a readout (chapter n / N, chapter name, zoom). The current chapter follows the centre of the view at all times, and jumping to a chapter glides to fit that chapter's nodes, clamped so a jump always lands between 150% and 300%.

## Trigger

- Run when the user asks for a map / graph / overview of their chats, side chats or threads （チャット地図, 全体像を見せて, and similar), or when a new side chat has just been created / handed over and the user wants the map updated.

## Steps

1. Enumerate the threads with `chat.list` (include archived ones). Nodes: the main chat plus every side chat. Record each thread's display name, archived state and a one-line role from its name and what memory says about it.
2. Date each thread by when it actually started carrying its topic (first substantive work in it), using conversation records and memory. A date you cannot ground stays an estimate and is labelled as such in the output — never present an estimate as exact.
3. Classify the relations as edges, using only relations you can point to in the record:
   - `branch` （分岐） — a topic split off into its own thread.
   - `handover` （引継ぎ） — work, a skill or a document was explicitly transferred to that thread.
   - `recurring` （定期配信） — a scheduled job delivers into that thread.
   - `related` （関連） — same subject or device, no transfer.
   Each edge gets the date the relation began (usually the younger thread's date) and a short note.
4. Cluster the nodes by theme (hub / environment / making / operations, or the user's own grouping) and assign each cluster a colour.
5. Render with a bundled template: replace the single shared data object with the nodes, edges and timeline events you gathered. The v1 template renders the graph and timeline. The v2 template merges the graph and the card design in one widget: a view toggle （グラフ／カード） and a tone toggle （標準／ダーク — a flat near-black briefing-card style) sit in the icon-only control bar (play ▶, ISO date, chat-count bubble + number, view and tone icon toggles — no text labels, so the bar reads in any language), and the choice persists in the widget state. The graph view provides the force layout, day slider, play button, synchronised timeline feed, tap-for-details and archived toggle; the card view (from the `chat_map_cards` skill) is the quiet grouped-cards rendering. The tone toggle changes colours only — never geometry — so switching never shifts the layout. The v2.1 template adds a tree view (clusters as collapsible folders, chats as files, tap for the same details) and a single button that shows the current tone’s icon and cycles from standard to dark to monochrome “mono” and back to standard. The NEW chip cycles through new arrivals and then saves their acknowledgement as `seenDay` in widget state, then stays visible as a muted 前回 chip that reopens the batch as a list. The magnifier searches chat labels, roles, and IDs and jumps to the match in the current view. In v2.2 the search row also carries a date-range filter (from/to chosen from the map's own dates): it narrows the matches, filters the timeline feed to the range, and reports the in-range event and chat counts; results are compact chips, so a long list never pushes the map out of view, and clicking the date readout sets the range to that single day. In v2.3 the range stays applied after the search row closes — a badge under the control bar shows it and its × clears it — and the date readout is a pill that reads 全期間 in the cards and tree views, where the whole timeline is shown. In v2.4 the graph also carries hover previews (a node with an `img` in its data shows a floating card with the image, label and role; on touch devices a tap toggles it) and chapter navigation under the graph — a film strip of the map's clusters with a contents dropdown and an n / N readout; the current chapter is derived from the centre of the view, and choosing a chapter glides to fit its nodes, clamped so a jump always lands between 150% and 300%.
   Optional linking: set `vault` (Obsidian vault name) and `notesDir` on the data, a `node` id on timeline events, and a `note` path on any node whose summary note does not follow the default `notesDir/<birthday> <label>.md` pattern — linked timeline entries then point to the chat's summary note in Obsidian via `obsidian://open?vault=…&file=…` links (values URI-encoded, `/` as `%2F`). The data may also carry `vaultIOS` for iPhone, iPad, and iPod users, including iPadOS desktop mode, and `browserUrl` for a globe link to the browser copy shown only when embedded. Caveats, verified in November 2026: these links only work when the rendered HTML is opened in a real browser. Inside Muse's own chat and widget surfaces, custom URL schemes such as `obsidian://` do not reach the OS (shown as `[blocked]` on macOS, inert on iOS), so the template detects embedding (inside an iframe, or with the widget bridge present) and renders the timeline as plain text there instead of presenting links that cannot work. The template file starts with `<meta charset="utf-8">`: the Muse shell supplies UTF-8 inside the widget, but a standalone copy served as a bare fragment has no other encoding declaration (plain static servers send `text/html` without a charset), and browsers then misread the Japanese text as a legacy encoding — mojibake. Keep that first line in every render.
6. Offer the two follow-ups as options, without doing them unasked: export as Obsidian notes (one note per thread, wikilinks as edges, for the vault graph view), and refresh this map whenever threads are added.

## Does NOT do

- Never invent a date, a relation or a role. If the record does not show it, leave the edge out or mark the date an estimate.
- Read-only with respect to the threads themselves: this skill never posts into, renames or archives a chat.
- Chat titles and one-line roles only — never quote conversation content into the map.
- No schedule: the map is rebuilt when the user asks, not on a timer.

## Assets

- `assets/chat-map-template.html` — v1: the original graph-only widget (force graph + day slider + playback + event feed). Data is injected through its single `DATA` object.
- `assets/chat-map-template-v2.html` — v2: the unified widget (graph ⇄ card view toggle, 標準 ⇄ ダーク tone toggle, optional Obsidian links). Data is injected through the single `window.CM_DATA` object defined before the views' scripts (both views read it).
- `assets/chat-map-template-v21.html` — v2.1: the unified widget plus a foldable tree view and the monochrome (mono) tone. Same `window.CM_DATA` contract.
- `assets/chat-map-template-v22.html` — v2.2: v2.1 plus the date-range filter, chip-shaped results and date-readout single-day filtering. Same `window.CM_DATA` contract.
- `assets/chat-map-template-v23.html` — v2.3: v2.2 plus the filter badge that keeps the range applied, counts that follow the archived toggle, a "more" count on capped results, drag-without-select, and a cards layout that needs no CSS Grid. Same `window.CM_DATA` contract.
- `assets/chat-map-template-v24.html` — v2.4: v2.3 plus hover previews for nodes that carry an image, and chapter navigation (film strip, contents dropdown, n / N readout, fit glide clamped between 150% and 300%). Same `window.CM_DATA` contract.
