#!/usr/bin/env node
/* validate.js — 変換出力 (CM_DATA + 会話台帳 meetings) の文法チェック。
   依存ゼロ。使い方: node validate.js out.json
   チェック内容:
   - 必須の入れ物 (meetings / dates / nodes / edges / events) が配列で在る
   - dates が YYYY-MM-DD で昇順・重複なし
   - meetings と nodes の id が一致し、重複がない
   - node.day / event.day が dates の範囲内
   - event.uid が全体で一意、event.mid が台帳に在る
   - event.who が 本人 / AI のどちらか、text が文字列
   - event.parent が同じ会話の中の実在する uid を指す
   - event.time が "YYYY-MM-DD HH:MM:SS" か null
*/
"use strict";
var fs = require("fs");

function main() {
  var file = process.argv[2];
  if (!file) { process.stderr.write("usage: node validate.js out.json\n"); process.exit(2); }
  var data = JSON.parse(fs.readFileSync(file, "utf8"));
  var errors = [];
  function err(m) { errors.push(m); }

  ["meetings", "dates", "nodes", "edges", "events"].forEach(function (k) {
    if (!Array.isArray(data[k])) err(k + " が配列でない");
  });
  if (errors.length) return finish(errors, data);

  var prev = null;
  var dateSet = {};
  data.dates.forEach(function (d, i) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) err("dates[" + i + "] の形が違う: " + d);
    if (dateSet[d]) err("dates に重複: " + d);
    dateSet[d] = true;
    if (prev !== null && d < prev) err("dates が昇順でない: " + prev + " -> " + d);
    prev = d;
  });
  function dayOk(v, where) {
    if (typeof v !== "number" || v < 0 || v >= data.dates.length) err(where + " の day が範囲外: " + v);
  }

  var meetingIds = {};
  data.meetings.forEach(function (m) {
    if (!m.id) err("meetings に id の無い行がある");
    if (meetingIds[m.id]) err("meetings の id 重複: " + m.id);
    meetingIds[m.id] = true;
    if (m.date != null && !dateSet[m.date]) err("meetings " + m.id + " の date が dates に無い: " + m.date);
  });
  var nodeIds = {};
  data.nodes.forEach(function (n) {
    if (!n.id) err("nodes に id の無い行がある");
    if (nodeIds[n.id]) err("nodes の id 重複: " + n.id);
    nodeIds[n.id] = true;
    if (!meetingIds[n.id]) err("nodes " + n.id + " が台帳に無い");
    if (typeof n.label !== "string") err("nodes " + n.id + " の label が文字列でない");
    dayOk(n.day, "nodes " + n.id);
  });
  data.edges.forEach(function (e, i) {
    if (!nodeIds[e.a] || !nodeIds[e.b]) err("edges[" + i + "] の参照先が無い");
    dayOk(e.day, "edges[" + i + "]");
  });

  var uidSeen = {}, uidByMid = {};
  data.events.forEach(function (ev, i) {
    var where = "events[" + i + "] (" + ev.uid + ")";
    if (!ev.uid) err(where + " に uid が無い");
    if (uidSeen[ev.uid]) err("uid の重複: " + ev.uid);
    uidSeen[ev.uid] = true;
    (uidByMid[ev.mid] = uidByMid[ev.mid] || {})[ev.uid] = true;
    if (!meetingIds[ev.mid]) err(where + " の mid が台帳に無い: " + ev.mid);
    if (ev.who !== "本人" && ev.who !== "AI") err(where + " の who が想定外: " + ev.who);
    if (typeof ev.text !== "string") err(where + " の text が文字列でない");
    if (ev.time !== null && !/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(ev.time || "")) {
      err(where + " の time の形が違う: " + ev.time);
    }
    if (ev.time && ev.time.slice(0, 10) !== data.dates[ev.day]) {
      err(where + " の time と day が食い違う: " + ev.time + " vs " + data.dates[ev.day]);
    }
    dayOk(ev.day, where);
  });
  data.events.forEach(function (ev, i) {
    if (ev.parent && !(uidByMid[ev.mid] && uidByMid[ev.mid][ev.parent])) {
      err("events[" + i + "] (" + ev.uid + ") の parent が同じ会話に無い: " + ev.parent);
    }
  });

  finish(errors, data);
}
function finish(errors, data) {
  if (errors.length) {
    process.stderr.write("FAIL\n" + errors.map(function (e) { return "  " + e; }).join("\n") + "\n");
    process.exit(1);
  }
  var branches = data.events.filter(function (e) { return e.branch; }).length;
  process.stdout.write("PASS: 台帳 " + data.meetings.length + "、ノード " + data.nodes.length +
    "、辺 " + data.edges.length + "、発話 " + data.events.length +
    "（うち枝 " + branches + "）、dates " + data.dates.length + "\n");
}
main();
