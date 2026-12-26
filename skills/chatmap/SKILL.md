---
name: chatmap
description: Reference for the chatmap data grammar (window.CM_DATA: dates/nodes/edges/events) and template views — draw a landscape of conversation threads as one map of nodes and relation edges, fused with a historic timeline. Use when building or editing a chatmap page or data file, or explaining the grammar to another agent. This skill covers the grammar and rendering only, not any particular user's map operations (refreshing a personal map, notes, or sync jobs).
---

# chatmap

chatmap draws a conversation landscape as one map: every thread is a
node, the relations between threads are edges, and a historic timeline
underneath lets the whole thing replay day by day and be watched
growing. Three views share the same data — graph, cards, and a foldable
tree — with standard, dark, and monochrome tones. It is a single HTML
template with no build step; data enters through one object,
`window.CM_DATA`.

## When to use / when not to

keifu-family: vertical application layer, beta. It applies the
family grammar to one subject: conversation threads.

Use chatmap when:

- Building or editing a chatmap page or its `window.CM_DATA`
  (dates/nodes/edges/events).
- The subject is how conversation threads branched, handed over,
  or recur, replayed day by day on a historic timeline.
- Explaining the CM_DATA grammar or template views to another
  agent.

Do not use chatmap when:

- The task is operating someone's personal map — refreshing it,
  writing its notes, or running its sync jobs. This skill covers
  the grammar and rendering only.
- The data is a BOM or a lineage of parts and revisions — that is
  keifu's seat.
- The question is the composition of one tree, at a glance or by
  drilling in — that is ohgi's / holon's seat.
- A generic graph view is needed for data that is not conversation
  threads — that is keifu's seat.

## The data (minimum shape)

```html
<script>
window.CM_DATA = {
  dates: ["2026-01-01", "2026-01-02"],
  nodes: [
    { id: "main", label: "Main chat", cluster: "hub", day: 0,
      role: "Where everything starts" },
    { id: "side", label: "Side chat", cluster: "env", day: 1,
      role: "Split off for one topic" }
  ],
  edges: [
    { a: "main", b: "side", t: "branch", day: 1, note: "Topic split" }
  ],
  events: [
    { day: 0, text: "Main chat begins" },
    { day: 1, text: "Side chat branches off" }
  ]
};
</script>
```

- `dates` — the timeline's day labels. Every `day` below is a 0-based
  index into this array, not a date string.
- Node: `{ id, label, cluster, day, role }`. `cluster` groups threads
  by theme and carries the colour; `role` is a one-line description of
  what the thread is for. Archived threads can be marked and toggled
  out of sight rather than deleted from the data. A node may also
  carry `img` (an image URL): the graph then shows a hover preview
  card — image, label and role — for that thread.
- Edge: `{ a, b, t, day, note }`. The relation type `t` is one of
  `branch` (a topic split into its own thread), `hov` (work was
  explicitly handed over), `cron` (a scheduled job delivers into
  that thread), or `rel` (same subject, no transfer). `day` is
  when the relation began, usually the younger thread's day.
- Event: `{ day, text }` for the timeline feed; an event may name a
  `node` id to link the entry back to its thread.

Optional linking: timeline entries and nodes can point at summary
notes (for example in an Obsidian vault) so the map doubles as an
index into the record. Keep the `<meta charset="utf-8">` first line in
every render — a standalone copy served without a charset declaration
will misread non-ASCII labels as mojibake.

## Building a map

1. Enumerate the threads, including archived ones. Record each
   thread's display name, archived state, and a one-line role.
2. Date each thread by when it actually started carrying its topic.
   A date you cannot ground stays an estimate and is labelled as such
   — never present an estimate as exact.
3. Classify relations as edges, using only relations you can point to
   in the record. If the record does not show it, leave the edge out.
4. Cluster the nodes by theme and assign each cluster a colour.
5. Inject the result as `window.CM_DATA` into the template and hand
   over the standalone HTML. The graph view gives the force layout,
   day slider, playback, synchronised timeline feed, tap-for-details,
   search, hover previews for threads that carry an image, chapter
   navigation under the graph (a film strip of the clusters, a
   contents dropdown and an n / N readout — jumping to a chapter
   glides to fit its nodes), and the archived toggle; cards and tree
   read the same data.

## What it does not do

- It never invents a date, a relation, or a role.
- It is read-only with respect to the threads themselves: it never
  posts into, renames, or archives a chat.
- Titles and one-line roles only — conversation content is never
  quoted into the map.
- No schedule: the map is rebuilt when asked, not on a timer.
- No fetching, no server, no tracking. The data stays in the file.

## Common mistakes

- **Guessing relations to fill the picture.** An edge the record
  cannot support is worse than a missing edge; the map must not lie.
- **Dating by creation metadata alone.** A thread's day is when it
  started carrying its topic, which can be later than its creation.
  Label estimates as estimates.
- **Deleting archived threads from the data.** Mark and toggle them;
  the lineage is the point.
- **Dropping the charset line.** Without it, a bare static server
  serves the page with no encoding and labels garble.
- **Expecting custom-scheme links to work everywhere.** Links such as
  `obsidian://` only work when the HTML is opened in a real browser;
  embedded chat surfaces typically block them. Hand over the
  standalone file (or its HTTP URL) as the place where links work.

## Try it

- Live demo: https://taisukey.github.io/chatmap/
- Source: https://github.com/taisukey/chatmap

chatmap is part of the keifu family: one grammar, many small tools,
and the data passes between them unchanged.
