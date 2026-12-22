#!/usr/bin/env node
/* verify.js — サンプル2件で変換 -> 文法チェック -> 件数報告の期待値照合まで一括確認。
   依存ゼロ。使い方: node verify.js
   期待値はサンプルに仕込んだ構造（枝・system・tool・添付・時刻なし・空の会話）から
   手で数えた物。変換器の報告がこれと食い違えば FAIL にする。
*/
"use strict";
var cp = require("child_process");
var fs = require("fs");
var path = require("path");
var dir = __dirname;

var CASES = [
  {
    cli: "chatgpt-to-cmdata.js", input: "sample-chatgpt.json", output: "sample-chatgpt.cmdata.json",
    expectReport: {
      "system ロールの発話（発話として数えない）": 1,
      "tool ロールの発話（発話として数えない）": 1,
      "本線から外れた枝の発話（脇に保持）": 2,
      "本文の非テキスト部品（image_asset_pointer）": 1,
      "時刻なしの発話（推測で埋めない）": 1,
      "空の会話（発話ゼロ）": 1,
      "発話を持たないノード（root 等）": 2
    },
    expectEvents: 7
  },
  {
    cli: "claude-to-cmdata.js", input: "sample-claude.json", output: "sample-claude.cmdata.json",
    expectReport: {
      "本線から外れた枝の発話（脇に保持）": 1,
      "本文にできないブロック（tool_use）": 1,
      "添付ファイル（名前のみ保持、実体なし）": 1,
      "時刻なしの発話（推測で埋めない）": 1,
      "空の会話（発話ゼロ）": 1
    },
    expectEvents: 6
  }
];

var failed = false;
CASES.forEach(function (c) {
  var r = cp.spawnSync(process.execPath,
    [path.join(dir, c.cli), path.join(dir, c.input), "-o", path.join(dir, c.output)],
    { encoding: "utf8" });
  if (r.status !== 0) {
    process.stderr.write("FAIL " + c.cli + ": 変換が異常終了\n" + r.stderr);
    failed = true;
    return;
  }
  process.stdout.write("--- " + c.cli + " の報告 ---\n" + r.stderr);

  /* 件数報告の照合: 「  種類: N 件」の行を読む */
  var got = {};
  r.stderr.split("\n").forEach(function (line) {
    var m = line.match(/^  (.+): (\d+) 件$/);
    if (m) got[m[1]] = parseInt(m[2], 10);
  });
  Object.keys(c.expectReport).forEach(function (k) {
    if (got[k] !== c.expectReport[k]) {
      process.stderr.write("FAIL " + c.cli + ": 報告の件数が違う " + k +
        " 期待 " + c.expectReport[k] + " / 実際 " + (got[k] == null ? "（行なし）" : got[k]) + "\n");
      failed = true;
    }
  });
  Object.keys(got).forEach(function (k) {
    if (!(k in c.expectReport)) {
      process.stderr.write("FAIL " + c.cli + ": 予期しない報告行 " + k + ": " + got[k] + "\n");
      failed = true;
    }
  });

  var data = JSON.parse(fs.readFileSync(path.join(dir, c.output), "utf8"));
  if (data.events.length !== c.expectEvents) {
    process.stderr.write("FAIL " + c.cli + ": 発話数が違う 期待 " + c.expectEvents + " / 実際 " + data.events.length + "\n");
    failed = true;
  }

  var v = cp.spawnSync(process.execPath, [path.join(dir, "validate.js"), path.join(dir, c.output)], { encoding: "utf8" });
  process.stdout.write(v.stdout || "");
  if (v.status !== 0) {
    process.stderr.write("FAIL " + c.cli + ": 文法チェック不合格\n" + v.stderr);
    failed = true;
  }
});

if (failed) { process.stderr.write("verify: FAIL\n"); process.exit(1); }
process.stdout.write("verify: ALL PASS\n");
