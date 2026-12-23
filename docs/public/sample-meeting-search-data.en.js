/* Data for the cross-meeting search sample (sample-meeting-search.en.html) —
   three fictional meetings (no real meetings or people).
   Shape: the Phase 2 sample (sample-quote-drawer) plus
   - CM_DATA.meetings (the meeting ledger)
   - mid (meeting id) and uid (the quoted utterance's id) on quote-bearing events
   - uid on every context row
   Embedding vectors are not in CM_DATA; they live in
   sample-meeting-search-embed-index.en.js. */
window.CM_DATA = {
  "dates": ["2026-02-03", "2026-02-10", "2026-02-17"],
  "meetings": [
    {"id": "m1", "title": "Garden project check-in", "service": "Zoom", "date": "2026-02-03"},
    {"id": "m2", "title": "Book club debrief", "service": "Google Meet", "date": "2026-02-10"},
    {"id": "m3", "title": "Tool lending discussion", "service": "Zoom", "date": "2026-02-17"}
  ],
  "nodes": [],
  "edges": [],
  "events": [
    {"day": 0, "text": "Where to keep the seeds", "mid": "m1", "uid": "m1-02",
     "quote": "Before we gather more, let's decide how to divide the storage. Searching afterwards is the hardest part.",
     "src": "Zoom meeting \"Garden project check-in\" 2026-02-03 10:02:40", "who": "Haru",
     "context": [
       {"uid": "m1-01", "who": "Mio", "time": "10:02:11", "text": "The seeds keep piling up. They're just stacked in their bags.", "hit": false},
       {"uid": "m1-02", "who": "Haru", "time": "10:02:40", "text": "Before we gather more, let's decide how to divide the storage. Searching afterwards is the hardest part.", "hit": true},
       {"uid": "m1-03", "who": "Mio", "time": "10:03:05", "text": "We'll sort the boxes by type.", "hit": false}]},
    {"day": 0, "text": "How to rotate watering duty", "mid": "m1", "uid": "m1-05",
     "quote": "Let's rotate weekly and check the chart together on Monday mornings.",
     "src": "Zoom meeting \"Garden project check-in\" 2026-02-03 10:05:44", "who": "Mio",
     "context": [
       {"uid": "m1-04", "who": "Haru", "time": "10:05:12", "text": "How should we decide the watering rota?", "hit": false},
       {"uid": "m1-05", "who": "Mio", "time": "10:05:44", "text": "Let's rotate weekly and check the chart together on Monday mornings.", "hit": true},
       {"uid": "m1-06", "who": "Haru", "time": "10:06:02", "text": "Then I'll make a rota chart and keep it.", "hit": false}]},
    {"day": 0, "text": "How to split the fertiliser cost", "mid": "m1", "uid": "m1-08",
     "quote": "Let's find out the price per bag first, then split it by headcount.",
     "src": "Zoom meeting \"Garden project check-in\" 2026-02-03 10:08:47", "who": "Haru",
     "context": [
       {"uid": "m1-07", "who": "Mio", "time": "10:08:20", "text": "Shall we all chip in for the fertiliser?", "hit": false},
       {"uid": "m1-08", "who": "Haru", "time": "10:08:47", "text": "Let's find out the price per bag first, then split it by headcount.", "hit": true},
       {"uid": "m1-09", "who": "Mio", "time": "10:09:10", "text": "I'll keep the receipts in the box.", "hit": false}]},
    {"day": 1, "text": "Rules for where books go", "mid": "m2", "uid": "m2-02",
     "quote": "If we don't decide the shelving rules first, the next person searching will struggle.",
     "src": "Google Meet \"Book club debrief\" 2026-02-10 19:01:37", "who": "Haru",
     "context": [
       {"uid": "m2-01", "who": "Sora", "time": "19:01:03", "text": "Finished books end up back on the shelf in different places depending on who puts them back.", "hit": false},
       {"uid": "m2-02", "who": "Haru", "time": "19:01:37", "text": "If we don't decide the shelving rules first, the next person searching will struggle.", "hit": true},
       {"uid": "m2-03", "who": "Sora", "time": "19:02:01", "text": "I'll rearrange them by genre.", "hit": false}]},
    {"day": 1, "text": "How to keep reading notes", "mid": "m2", "uid": "m2-05",
     "quote": "I write them in a notebook, indexed by title so I can look them up.",
     "src": "Google Meet \"Book club debrief\" 2026-02-10 19:04:41", "who": "Sora",
     "context": [
       {"uid": "m2-04", "who": "Mio", "time": "19:04:15", "text": "Where do you keep your notes on what you read?", "hit": false},
       {"uid": "m2-05", "who": "Sora", "time": "19:04:41", "text": "I write them in a notebook, indexed by title so I can look them up.", "hit": true},
       {"uid": "m2-06", "who": "Mio", "time": "19:05:02", "text": "I'll match that format too.", "hit": false}]},
    {"day": 1, "text": "Choosing the next book", "mid": "m2", "uid": "m2-08",
     "quote": "Let's fix an order and let everyone know the week before.",
     "src": "Google Meet \"Book club debrief\" 2026-02-10 19:07:50", "who": "Mio",
     "context": [
       {"uid": "m2-07", "who": "Haru", "time": "19:07:22", "text": "Who picks the next book?", "hit": false},
       {"uid": "m2-08", "who": "Mio", "time": "19:07:50", "text": "Let's fix an order and let everyone know the week before.", "hit": true},
       {"uid": "m2-09", "who": "Sora", "time": "19:08:09", "text": "Then I'll circulate the order list.", "hit": false}]},
    {"day": 2, "text": "Where tools live and how to find them", "mid": "m3", "uid": "m3-02",
     "quote": "If we decide a fixed storage spot for each type and keep a map of it, searching takes much less time.",
     "src": "Zoom meeting \"Tool lending discussion\" 2026-02-17 15:01:15", "who": "Haru",
     "context": [
       {"uid": "m3-01", "who": "Mio", "time": "15:00:44", "text": "More and more, we can't tell where the tools are.", "hit": false},
       {"uid": "m3-02", "who": "Haru", "time": "15:01:15", "text": "If we decide a fixed storage spot for each type and keep a map of it, searching takes much less time.", "hit": true},
       {"uid": "m3-03", "who": "Mio", "time": "15:01:48", "text": "I'll draw a map of the storage spots.", "hit": false}]},
    {"day": 2, "text": "How to give the return date", "mid": "m3", "uid": "m3-05",
     "quote": "Write it on paper when lending, and let's have a system that notifies us when the due date arrives.",
     "src": "Zoom meeting \"Tool lending discussion\" 2026-02-17 15:04:02", "who": "Mio",
     "context": [
       {"uid": "m3-04", "who": "Sora", "time": "15:03:30", "text": "How do we tell people the return date for things we've lent?", "hit": false},
       {"uid": "m3-05", "who": "Mio", "time": "15:04:02", "text": "Write it on paper when lending, and let's have a system that notifies us when the due date arrives.", "hit": true},
       {"uid": "m3-06", "who": "Sora", "time": "15:04:29", "text": "I'll assign someone to send the reminders.", "hit": false}]},
    {"day": 2, "text": "Costs when something breaks", "mid": "m3", "uid": "m3-08",
     "quote": "Let's get an estimate before repairing, and check it together before going ahead.",
     "src": "Zoom meeting \"Tool lending discussion\" 2026-02-17 15:06:40", "who": "Mio",
     "context": [
       {"uid": "m3-07", "who": "Haru", "time": "15:06:12", "text": "What do we do about the cost when something breaks?", "hit": false},
       {"uid": "m3-08", "who": "Mio", "time": "15:06:40", "text": "Let's get an estimate before repairing, and check it together before going ahead.", "hit": true},
       {"uid": "m3-09", "who": "Haru", "time": "15:07:03", "text": "I'll keep a record in that form.", "hit": false}]}
  ]
};
