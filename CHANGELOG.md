# Changelog

Notable changes to chatmap, newest first. Versions are this
repository's git tags; chatmap is a template plus an agent skill,
not a package, so there are no packaged releases.

## 2.3 — 2026-12-26

- Chapter navigation in the chat sample maps: a film strip under
  the graph carries the chapters (the map's own clusters) with an
  n / N readout and a contents dropdown with per-chapter counts;
  choosing a chapter glides the view to fit it, landing between
  150% and 300%.
- Pan and zoom on the graph: mouse wheel, +/− buttons and
  background drag, plus pinch through a pointer bridge for
  browsers without Pointer Events.
- Period filter: search and the timeline can be narrowed to a
  date range; the filter stays applied after the search closes,
  shown as a badge that clears it, and capped results say how
  many more there are.
- Hover preview cards on the chat samples; a cross-meeting
  utterance search sample; and chat-history converters
  (`tools/chat-history/`) that turn ChatGPT and Claude exports
  into CM_DATA.
- iPad 3 / iOS 9 Safari: the template code is ES5 throughout,
  spacing is carried by margins instead of flex gap, and the
  cards lay out without CSS Grid — the chrome buttons and graph
  toggles work there.
- Accessibility and hardening: `prefers-reduced-motion` is
  honoured, tree rows show focus, data fields are escaped in the
  graph view, and CI runs the template suite plus an executable
  smoke test.
- The agent skill ships in the repository
  (`skills/chatmap/SKILL.md`), and the name is chatmap
  everywhere (it was chat-map until 2026-12-09).
- Site: the GitHub Pages site launched with a landing page, live
  demos and an examples gallery, and was later rebuilt with
  VitePress — URLs unchanged — with the sidebar and language
  switcher split by page language.
- Screenshots and demo animations refreshed for the current
  face; the README feature lists now name chapter navigation
  and hover previews.
- Housekeeping: the self-description tagline lines were removed
  from the site pages.

## 2.2 — 2026-11-21

- Search from the control bar: a substring search over label,
  role and id that jumps to the match in the current view.
- The three tone buttons become one cycle button (standard,
  dark, mono); the icon shows the current tone.
- New arrivals: chats born after the last acknowledged day are
  marked and gathered under a NEW chip, which reopens the batch
  as a dated list panel.
- Template data options completed: `vaultIOS` picks a different
  Obsidian vault name on iOS, and `browserUrl` shows a link to
  the browser copy when the map is embedded. Static tests added.

## 2.1 — 2026-11-16

- A third view: a foldable tree — clusters as folders, chats as
  files, tap for the same details.
- A third tone, monochrome: colour dropped, read by text and
  structure, with the selection glowing yellow.
- README gains screenshots, a demo animation and an FAQ in
  English and Japanese; date legibility in the dark tone fixed.

## 2.0 — 2026-11-04

- First release. One template draws the whole conversation
  landscape: a force graph and a quiet card view in a single
  widget, with the day slider, playback and a synchronised
  timeline feed.
- Born as an agent skill (2026-11-03): the map is generated
  from the chat record — threads as nodes, branch / handover /
  recurring / related edges between them — never drawn by hand.
