// cc-map.js から docs/cc-list.md を作る。cc-map.js を直したら `npm run gen` を実行する。
// テスト（npm test）は docs/cc-list.md が最新かどうかを確かめる。
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.join(__dirname, "..");
const OUT = path.join(ROOT, "docs", "cc-list.md");

function load() {
  const ctx = {};
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "cc-map.js"), "utf8") +
    "\n;this.R={GROUPS,MEASURED,MEASURED_PC,HYPOTHESES,MANUAL_DIFFS,PC_TYPES,measuredFor};", ctx);
  return ctx.R;
}

function render() {
  const { GROUPS, MEASURED, MEASURED_PC, HYPOTHESES, MANUAL_DIFFS, PC_TYPES, measuredFor } = load();
  const esc = s => String(s).replace(/\|/g, "\\|");
  const rows = [];
  for (const t of PC_TYPES) rows.push(["0", "Bank Select MSB " + t.name, "共通", "", "値 " + t.msb + " で種別を指定（EN p.26 / JP p.24）"]);
  rows.push(["32", "Bank Select LSB", "共通", "", "範囲は種別と版で違う（manual-notes.md）"]);
  const groups = Object.entries(GROUPS);
  // ドローバーは GROUPS に入っていないので Organ の後に足す
  for (const [g, items] of groups) {
    for (const [name, cc, kind] of items) rows.push([String(cc), name, g, kind === "t" ? "ON/OFF（UI 上の区分）" : "", ""]);
    if (g === "Organ") for (let i = 0; i < 9; i++) rows.push([String(16 + i), "Organ Drawbar " + (i + 1), "Organ", "ドローバー", ""]);
  }
  for (const r of rows) {
    const cc = +r[0];
    const m = cc === 0 || cc === 32 ? null : measuredFor(cc);
    const meas = m ? m.date + " / OS " + m.os + " / " + m.model + " / ch" + m.ch + ": " +
      (m.steps ? "段 0〜8 = " + m.steps.join(", ") : m.states ? Object.entries(m.states).map(([k, v]) => k + "=" + v).join(", ")
        : m.observed ? "値 " + m.observed.join(", ") : "CC" + m.cc + " が届いた") : "";
    const hyp = HYPOTHESES.filter(h => h.cc && h.cc.includes(cc) && h.status !== "実測で否定").map(h => "仮説 " + h.id);
    const diff = MANUAL_DIFFS.filter(d => d.what.includes(r[1].replace(/（.*$/, ""))).map(d => "版違い " + d.id + "（" + d.status + "）");
    r.push(meas, [r[4], ...hyp, ...diff].filter(Boolean).join("、"));
    r.splice(4, 1);
  }
  const lines = [
    "# CC 一覧",
    "",
    "<!-- このファイルは tools/gen-cc-list.js が cc-map.js から生成します。直接編集しないでください（npm run gen） -->",
    "",
    "- CC 番号とパラメーター名はマニュアル記載です（EN p.33 / JP p.29。違うのは Amp/Spkr Drive だけ）。",
    "- 「区分」は UI 上の分け方で、マニュアルの記載ではありません。",
    "- 「実測」は `cc-map.js` の `MEASURED` のうち最新の 1 件です。根拠のファイルは `measurements/` にあります。",
    "",
    "| CC | パラメーター | グループ | 区分 | 実測 | 備考 |",
    "|---:|---|---|---|---|---|",
    ...rows.map(r => "| " + r.map(esc).join(" | ") + " |"),
    "",
    "## マニュアルの版による食い違い",
    "",
    "| 項目 | EN | JP | 状態 |",
    "|---|---|---|---|",
    ...MANUAL_DIFFS.map(d => "| " + [d.what, d.en, d.jp, d.status].map(esc).join(" | ") + " |"),
    "",
    "## プログラムチェンジの実測",
    "",
    "| 日付 / 条件 | 表示 | MSB | LSB | PC | 出典 |",
    "|---|---|---:|---:|---:|---|",
    ...MEASURED_PC.flatMap(m => m.received.map(r => "| " + [m.date + " / OS " + m.os + " / " + m.model + " / ch" + m.ch, r.display, r.msb, r.lsb, r.pc, m.source].map(esc).join(" | ") + " |")),
    "",
    "## 仮説",
    "",
    "| id | 状態 | 内容 |",
    "|---|---|---|",
    ...HYPOTHESES.map(h => "| " + [h.id, h.status, h.text].map(esc).join(" | ") + " |"),
    "",
    "測定の件数: CC " + MEASURED.length + " 件、プログラムチェンジ " + MEASURED_PC.length + " 件",
    "",
  ];
  return lines.join("\n");
}

module.exports = { render, OUT };

if (require.main === module) {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, render());
  console.log("書き出しました: " + path.relative(ROOT, OUT));
}
