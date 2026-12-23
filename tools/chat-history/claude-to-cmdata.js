#!/usr/bin/env node
/* claude-to-cmdata.js — Claude 書き出し (conversations.json) -> CM_DATA 変換器、最小試作。
   依存ゼロ、単一ファイル、Node のみ。ローカル完結（外部へ送信しない）。
   会話ファイルだけを読む。同梱の users.json / login_history.json 等は開かない。

   対応付け:
   - スレッド側は chatmap の CM_DATA 対応表、発話側はその拡張（who／時刻／uid、
     会話台帳 meetings つき）
   - 枝は parent_message_uuid で復元する。配列の見かけの順は本線の判定に使わない
   - 落とした・脇に置いた物は黙って落とさず、種類と件数で標準エラーへ報告する

   注意: Claude の書き出し形式は公式仕様が非公開。本変換器の想定する形は
   公開資料（実測報告）ベースで組んだが、2026-12-20 に実ファイルで検証済み
   （会話 19 件、変換器の修正なしで通過）。README を参照。

   使い方:
     node claude-to-cmdata.js conversations.json [-o out.json]
   出力 JSON は stdout（-o 指定時はファイル）へ、報告は常時 stderr へ。
*/
"use strict";
var fs = require("fs");

var WHO = { human: "本人", assistant: "AI" };
/* 最初の発話が指す番兵 UUID（公開資料ベースの想定） */
var SENTINEL = "00000000-0000-4000-8000-000000000000";

/* ISO 文字列 -> {date, time} 。解釈できなければ null */
function fmtTime(s) {
  if (typeof s !== "string" || !s) return null;
  var d = new Date(s);
  if (isNaN(d.getTime())) return null;
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  var date = d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate());
  return { date: date, time: date + " " + pad(d.getUTCHours()) + ":" + pad(d.getUTCMinutes()) + ":" + pad(d.getUTCSeconds()) };
}

function convert(convs) {
  var report = {};
  function drop(kind, n) { report[kind] = (report[kind] || 0) + (n || 1); }

  var meetings = [], nodes = [], edges = [], events = [];
  var dateSet = {};
  function noteDate(ds) { if (ds) dateSet[ds] = true; }

  convs.forEach(function (conv, ci) {
    var cid = conv.uuid || ("claude-" + (ci + 1));
    var title = conv.name || "(無題)";
    var created = fmtTime(conv.created_at);
    var msgs = Array.isArray(conv.chat_messages) ? conv.chat_messages : [];

    var convDate = created ? created.date : null;
    if (!convDate) {
      msgs.forEach(function (m) {
        var t = fmtTime(m.created_at);
        if (t && (!convDate || t.date < convDate)) convDate = t.date;
      });
    }
    noteDate(convDate);
    meetings.push({ id: cid, title: title, service: "Claude", date: convDate });
    var node = { id: cid, label: title, cluster: "claude", _date: convDate };
    nodes.push(node);

    if (msgs.length === 0) { drop("空の会話（発話ゼロ）"); return; }

    var byUuid = {};
    msgs.forEach(function (m) { if (m.uuid) byUuid[m.uuid] = m; });

    /* 本線: 配列の最後の発話から parent_message_uuid を辿る */
    var mainline = {};
    var cur = msgs[msgs.length - 1], guard = 0;
    while (cur && cur.uuid && guard++ < 100000) {
      mainline[cur.uuid] = true;
      var p = cur.parent_message_uuid;
      if (!p || p === SENTINEL) break;
      cur = byUuid[p] || null;
    }

    var speakable = {};
    msgs.forEach(function (m) {
      if (!WHO[m.sender]) { drop("未知の sender " + m.sender + " の発話"); return; }
      speakable[m.uuid] = true;
    });

    var convEvents = [];
    msgs.forEach(function (m) {
      if (!speakable[m.uuid]) return;
      /* 本文: content の text ブロックを正とし、空なら text フィールドを見る */
      var text = "";
      if (Array.isArray(m.content)) {
        var texts = [];
        m.content.forEach(function (b) {
          if (b && b.type === "text" && typeof b.text === "string") texts.push(b.text);
          else if (b && b.type) drop("本文にできないブロック（" + b.type + "）");
          else drop("本文にできないブロック（型なし）");
        });
        text = texts.join("\n");
      }
      if (!text && typeof m.text === "string") text = m.text;
      if (!text) drop("本文が空の発話");

      var ev = {
        mid: cid,
        uid: m.uuid,
        who: WHO[m.sender],
        text: text,
        src: "Claude「" + title + "」"
      };
      ev.quote = text;
      var t = fmtTime(m.created_at);
      if (t) { ev.time = t.time; ev.src += " " + t.time; }
      else { ev.time = null; drop("時刻なしの発話（推測で埋めない）"); }
      ev._date = t ? t.date : convDate;
      noteDate(ev._date);

      var par = m.parent_message_uuid;
      if (par && par !== SENTINEL && speakable[par]) ev.parent = par;
      else if (par && par !== SENTINEL && byUuid[par]) drop("親発話が発話化できない参照");

      if (!mainline[m.uuid]) { ev.branch = true; drop("本線から外れた枝の発話（脇に保持）"); }

      if (Array.isArray(m.files) && m.files.length) {
        ev.files = m.files.map(function (f) { return (f && (f.file_name || f.name)) || "(名前なし)"; });
        drop("添付ファイル（名前のみ保持、実体なし）", m.files.length);
      }
      convEvents.push(ev);
    });

    convEvents.sort(function (a, b) {
      if (a.time && b.time) return a.time < b.time ? -1 : (a.time > b.time ? 1 : 0);
      if (a.time) return -1;
      if (b.time) return 1;
      return 0;
    });
    convEvents.forEach(function (ev) { events.push(ev); });
  });

  var dates = Object.keys(dateSet).sort();
  var dayIndex = {};
  dates.forEach(function (d, i) { dayIndex[d] = i; });
  nodes.forEach(function (n) {
    n.day = n._date != null ? dayIndex[n._date] : 0;
    delete n._date;
  });
  for (var i = 0; i < events.length; i++) {
    var ev = events[i];
    var ordered = { day: ev._date != null ? dayIndex[ev._date] : 0, mid: ev.mid, uid: ev.uid, who: ev.who, time: ev.time, text: ev.text, quote: ev.quote, src: ev.src };
    if (ev.parent) ordered.parent = ev.parent;
    if (ev.branch) ordered.branch = true;
    if (ev.files) ordered.files = ev.files;
    events[i] = ordered;
  }

  return {
    data: { meetings: meetings, dates: dates, nodes: nodes, edges: edges, events: events },
    report: report,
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
    process.stderr.write("usage: node claude-to-cmdata.js conversations.json [-o out.json]\n");
    process.exit(2);
  }
  var parsed = JSON.parse(fs.readFileSync(input, "utf8"));
  var convs = Array.isArray(parsed) ? parsed : (parsed.conversations || [parsed]);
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
  process.stderr.write(L.join("\n") + "\n");
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { convert: convert, fmtTime: fmtTime };
