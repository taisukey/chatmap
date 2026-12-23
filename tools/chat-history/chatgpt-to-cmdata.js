#!/usr/bin/env node
/* chatgpt-to-cmdata.js — ChatGPT 書き出し (conversations.json) -> CM_DATA 変換器、最小試作。
   依存ゼロ、単一ファイル、Node のみ。ローカル完結（外部へ送信しない）。

   対応付け:
   - スレッド側は chatmap の CM_DATA 対応表（会話 id -> ノード、題名 -> label、
     作成日 -> dates/day、サービス -> cluster）
   - 発話側はその拡張（who／時刻／uid、会話台帳 meetings つき）
   - 落とした・脇に置いた物は黙って落とさず、種類と件数で標準エラーへ報告する

   注意: ChatGPT の書き出し形式は公式仕様が非公開。本変換器の想定する形は
   公開資料（実測報告）ベースで組んだが、2026-12-22 に実ファイルで検証済み
   （会話 110 件）。実ファイルで分かった差異は uid の共有（下記）だけ。README を参照。

   使い方:
     node chatgpt-to-cmdata.js conversations.json [-o out.json]
   出力 JSON は stdout（-o 指定時はファイル）へ、報告は常時 stderr へ。
*/
"use strict";
var fs = require("fs");

var SENTINEL_WHO = { user: "本人", assistant: "AI" };

function pad(n) { return (n < 10 ? "0" : "") + n; }
/* Unix 秒 -> {date:"YYYY-MM-DD", time:"YYYY-MM-DD HH:MM:SS"} (UTC のまま) */
function fmtTime(sec) {
  if (typeof sec !== "number" || !isFinite(sec)) return null;
  var d = new Date(sec * 1000);
  if (isNaN(d.getTime())) return null;
  var date = d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate());
  return { date: date, time: date + " " + pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes()) + ":" + pad(d.getUTCSeconds()) };
}

function convert(convs) {
  var report = {};
  var notes = [];
  function drop(kind, n) { report[kind] = (report[kind] || 0) + (n || 1); }

  var meetings = [], nodes = [], edges = [], events = [];
  var dateSet = {};

  /* 会話をまたぐ uid の共有への対処: ChatGPT の書き出しでは、分岐した会話の
     コピーが元の発話 UUID をそのまま共有する事がある（実ファイルで確認、
     2026-12-22。同一会話内の重複は無い）。validate は uid の全体一意を
     要求するため、複数の会話に現れる uid だけ会話 id を前置して会話の
     範囲で一意化する。共有の無い uid は元の形のまま（最小の変更）。 */
  var keyConvs = {};   // mapping key -> 発話化できる形で現れた会話の数
  convs.forEach(function (c0) {
    var m0 = c0.mapping || {};
    var seenHere = {};
    Object.keys(m0).forEach(function (k) {
      var n = m0[k];
      if (!n || !n.message) return;
      var role = n.message.author && n.message.author.role;
      if (!SENTINEL_WHO[role]) return;
      if (seenHere[k]) return;
      seenHere[k] = true;
      keyConvs[k] = (keyConvs[k] || 0) + 1;
    });
  });
  var sharedUids = 0;
  Object.keys(keyConvs).forEach(function (k) { if (keyConvs[k] > 1) sharedUids++; });
  function uidOf(cid, k) { return keyConvs[k] > 1 ? cid + ":" + k : k; }
  function noteDate(ds) { if (ds) dateSet[ds] = true; }

  convs.forEach(function (conv, ci) {
    var cid = conv.id || conv.conversation_id || ("chatgpt-" + (ci + 1));
    var title = conv.title || "(無題)";
    var created = fmtTime(conv.create_time);
    var mapping = conv.mapping || {};

    /* 本線: current_node から parent を root まで辿る */
    var mainline = {};
    var cur = conv.current_node, guard = 0;
    while (cur && mapping[cur] && guard++ < 100000) {
      mainline[cur] = true;
      cur = mapping[cur].parent;
    }

    /* 会話の起点日（時刻なし発話の day の受け皿。推測では埋めず、
       時刻なしとして別途数える） */
    var convDate = created ? created.date : null;
    if (!convDate) {
      Object.keys(mapping).forEach(function (k) {
        var m = mapping[k] && mapping[k].message;
        var t = m ? fmtTime(m.create_time) : null;
        if (t && (!convDate || t.date < convDate)) convDate = t.date;
      });
    }
    noteDate(convDate);
    meetings.push({ id: cid, title: title, service: "ChatGPT", date: convDate });
    var node = { id: cid, label: title, cluster: "chatgpt" };
    nodes.push(node);

    /* 発話化できるノードを先に確定し、parent は「発話になった最寄りの祖先」へ寄せる */
    var speakable = {};   // mapping id -> true（user/assistant で発話化する物）
    Object.keys(mapping).forEach(function (k) {
      var n = mapping[k];
      if (!n || !n.message) { drop("発話を持たないノード（root 等）"); return; }
      var role = n.message.author && n.message.author.role;
      if (role === "system" || role === "tool") { drop(role + " ロールの発話（発話として数えない）"); return; }
      if (!SENTINEL_WHO[role]) { drop("未知のロール " + role + " の発話"); return; }
      speakable[k] = true;
    });
    function nearestParent(k) {
      var p = mapping[k] && mapping[k].parent, g = 0;
      while (p && g++ < 100000) {
        if (speakable[p]) return p;
        p = mapping[p] ? mapping[p].parent : null;
      }
      return null;
    }

    var convEvents = [];
    Object.keys(mapping).forEach(function (k) {
      if (!speakable[k]) return;
      var msg = mapping[k].message;
      var who = SENTINEL_WHO[msg.author.role];
      var content = msg.content || {};
      var parts = Array.isArray(content.parts) ? content.parts : [];
      var texts = [];
      parts.forEach(function (p) {
        if (typeof p === "string") texts.push(p);
        else drop("本文の非テキスト部品（" + (p && p.content_type ? p.content_type : "不明") + "）");
      });
      if (content.content_type && content.content_type !== "text" && content.content_type !== "multimodal_text") {
        drop("本文がブロック形の発話（content_type: " + content.content_type + "）");
      }
      var t = fmtTime(msg.create_time);
      if (!t) drop("時刻なしの発話（推測で埋めない）");
      var isBranch = !mainline[k];
      if (isBranch) drop("本線から外れた枝の発話（脇に保持）");
      var ev = {
        mid: cid,
        uid: uidOf(cid, k),
        who: who,
        time: t ? t.time : null,
        text: texts.join("\n"),
        src: "ChatGPT「" + title + "」" + (t ? " " + t.time : "")
      };
      ev.quote = ev.text;
      var par = nearestParent(k);
      if (par) ev.parent = uidOf(cid, par);
      if (isBranch) ev.branch = true;
      ev._date = t ? t.date : convDate;
      noteDate(ev._date);
      convEvents.push(ev);
    });

    if (convEvents.length === 0) drop("空の会話（発話ゼロ）");
    /* 本線の順を保ちつつ時刻順に寄せる（時刻なしは会話の末尾） */
    convEvents.sort(function (a, b) {
      if (a.time && b.time) return a.time < b.time ? -1 : (a.time > b.time ? 1 : 0);
      if (a.time) return -1;
      if (b.time) return 1;
      return 0;
    });
    convEvents.forEach(function (ev) { events.push(ev); });
    node._date = convDate;
  });

  var dates = Object.keys(dateSet).sort();
  var dayIndex = {};
  dates.forEach(function (d, i) { dayIndex[d] = i; });
  nodes.forEach(function (n) {
    n.day = n._date != null ? dayIndex[n._date] : 0;
    delete n._date;
  });
  events.forEach(function (ev) {
    ev.day = ev._date != null ? dayIndex[ev._date] : 0;
    delete ev._date;
    /* day の次に並ぶようキーを組み直す（見た目だけの都合） */
    var ordered = { day: ev.day, mid: ev.mid, uid: ev.uid, who: ev.who, time: ev.time, text: ev.text, quote: ev.quote, src: ev.src };
    if (ev.parent) ordered.parent = ev.parent;
    if (ev.branch) ordered.branch = true;
    Object.keys(ev).forEach(function (k) { if (!(k in ordered)) ordered[k] = ev[k]; });
    events[events.indexOf(ev)] = ordered;
  });

  if (sharedUids > 0) {
    notes.push("会話をまたぐ発話 uid の共有が " + sharedUids +
      " 件あったため、会話 id を前置して一意化した（uid と parent の両方）");
  }

  return {
    data: { meetings: meetings, dates: dates, nodes: nodes, edges: edges, events: events },
    report: report, notes: notes,
    counts: { conv: convs.length, utter: events.length }
  };
}

function main(argv) {
  var input = null, output = null;
  for (var i = 0; i < argv.length; i++) {
    if (argv[i] === "-o") output = argv[++i];
    else if (!input) input = argv[i];
  }
  if (!input) {
    process.stderr.write("usage: node chatgpt-to-cmdata.js conversations.json [-o out.json]\n");
    process.exit(2);
  }
  var parsed = JSON.parse(fs.readFileSync(input, "utf8"));
  var convs = Array.isArray(parsed) ? parsed : [parsed];
  var res = convert(convs);
  var json = JSON.stringify(res.data, null, 2) + "\n";
  if (output) fs.writeFileSync(output, json); else process.stdout.write(json);

  var L = [];
  L.push("変換: 会話 " + res.counts.conv + " / 発話 " + res.counts.utter +
         " -> 台帳 " + res.data.meetings.length + "、ノード " + res.data.nodes.length +
         "、辺 " + res.data.edges.length + "、発話 events " + res.data.events.length);
  var kinds = Object.keys(res.report);
  if (kinds.length) {
    L.push("保持しなかった・脇に置いた項目（黙って落とした物は無い）:");
    kinds.sort().forEach(function (k) { L.push("  " + k + ": " + res.report[k] + " 件"); });
  } else {
    L.push("保持しなかった・脇に置いた項目: なし");
  }
  res.notes.forEach(function (n) { L.push("警告: " + n); });
  process.stderr.write(L.join("\n") + "\n");
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { convert: convert, fmtTime: fmtTime };
