// ダミーの MIDIAccess で HTML を jsdom 上に読み込み、送受信の動作を確かめる。
// 実行: npm test
"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const { JSDOM, ResourceLoader } = require("jsdom");

const HTML = path.join(__dirname, "..", "nord-electro6-web-midi.html");
const CCMAP = path.join(__dirname, "..", "cc-map.js");

// cc-map.js の末尾に、テスト用のダミー実測を足して読ませる
class PatchedLoader extends ResourceLoader {
  constructor(extra) { super(); this.extra = extra; }
  fetch(url, opts) {
    if (this.extra && url.endsWith("/cc-map.js"))
      return Promise.resolve(Buffer.from(fs.readFileSync(CCMAP, "utf8") + "\n" + this.extra));
    return super.fetch(url, opts);
  }
}

function fakeMidi() {
  const sent = [];
  const output = { id: "out1", name: "Nord Electro 6 MIDI Out", send: b => sent.push([...b]) };
  const input = { id: "in1", name: "Nord Electro 6 MIDI In", onmidimessage: null };
  const access = {
    outputs: new Map([[output.id, output]]),
    inputs: new Map([[input.id, input]]),
    onstatechange: null,
  };
  return { sent, input, access };
}

const EMPTY = "MEASURED.length = 0;"; // 実測なしの状態を再現する

// 最小限の実装（WebMIDIBrowser などのポリフィルを想定）: values() は next() だけを持つ反復子を返し、
// get() と size はなく、requestMIDIAccess は引数がないと失敗する
function minimalMidi() {
  const m = fakeMidi();
  for (const p of m.access.outputs.values()) p.id = 1; // id が数値の実装もある
  for (const p of m.access.inputs.values()) p.id = 2;
  const minimalMap = map => ({
    values() { const it = [...map.values()]; let i = 0; return { next: () => i < it.length ? { value: it[i++], done: false } : { value: undefined, done: true } }; },
  });
  m.access = { inputs: minimalMap(m.access.inputs), outputs: minimalMap(m.access.outputs), onstatechange: null };
  m.request = async opts => { if (!opts) throw new TypeError("options required"); return m.access; };
  return m;
}

async function load(extra, midiFactory = fakeMidi) {
  const midi = midiFactory();
  const dom = await JSDOM.fromFile(HTML, {
    runScripts: "dangerously",
    resources: new PatchedLoader(extra), // <script src="cc-map.js"> を file:// から読む
    beforeParse(w) {
      w.navigator.requestMIDIAccess = midi.request || (async () => midi.access);
      w.requestAnimationFrame = fn => setTimeout(fn, 0);
    },
  });
  await new Promise(r => dom.window.addEventListener("load", r));
  const w = dom.window, $ = id => w.document.getElementById(id);
  $("btnConnect").click();
  await new Promise(r => setTimeout(r, 0));
  return { w, $, midi };
}

test("cc-map.js の表が読み込まれ、UI が組み立てられる", async () => {
  const { w, $ } = await load();
  assert.equal(w.eval("NAMES[16]"), "Organ Drawbar 1");
  assert.equal(w.eval("NAMES[108]"), "Rotary Speed");
  assert.equal(w.eval("NAMES[0]"), "Bank Select MSB");
  assert.equal($("rack").querySelectorAll("input[type=range]").length, 9);
  // GROUPS の全項目（ドローバーを除く）が手動送信の行になる
  const n = w.eval("Object.values(GROUPS).reduce((a,g)=>a+g.length,0)");
  assert.equal($("allcc").querySelectorAll(".ccrow").length, n);
  assert.equal(n, 68); // マニュアル CC 表 83 行 − Bank 5 行 − ドローバー 9 行
});

test("ポート自動選択と CC / PC の送信バイト", async () => {
  const { w, $, midi } = await load();
  assert.equal($("selOut").value, "out1");
  assert.equal($("selIn").value, "in1");
  $("dbJazz").click();
  assert.deepEqual(midi.sent.slice(0, 9), [
    [0xb0, 16, 127], [0xb0, 17, 127], [0xb0, 18, 127],
    [0xb0, 19, 0], [0xb0, 20, 0], [0xb0, 21, 0], [0xb0, 22, 0], [0xb0, 23, 0], [0xb0, 24, 0],
  ]);
  midi.sent.length = 0;
  $("selCh").value = "2";
  $("pcType").value = "3"; $("pcLsb").value = "4"; $("pcNum").value = "7";
  $("pcSend").click();
  assert.deepEqual(midi.sent, [[0xb1, 0, 3], [0xb1, 32, 4], [0xc1, 7]]);
});

test("受信した CC が集計・CSV 名・スライダーに反映される", async () => {
  const { w, $, midi } = await load();
  const rx = d => midi.input.onmidimessage({ data: new Uint8Array(d) });
  rx([0xb0, 16, 0]); rx([0xb0, 16, 64]); rx([0xb0, 16, 127]);
  rx([0xb0, 108, 0]);
  rx([0xb1, 16, 5]); // 別チャンネルは集計しない
  await new Promise(r => setTimeout(r, 5));
  const rows = [...$("stats").querySelectorAll("tr")].map(tr => [...tr.cells].map(c => c.textContent));
  assert.deepEqual(rows[0], ["16", "Organ Drawbar 1", "3", "0", "127", "0, 64, 127"]);
  assert.deepEqual(rows[1].slice(0, 2), ["108", "Rotary Speed"]);
  assert.equal($("rack").querySelector("input").value, "127");
});

test("実測がないときは「仮」の表示と 8 等分の換算", async () => {
  const { $ } = await load(EMPTY);
  assert.equal($("snapSrc").textContent, "仮の換算: 0〜127 を 8 等分");
  assert.equal($("rack").querySelectorAll(".badge.m").length, 0);
  assert.equal($("rack").querySelectorAll(".badge").length, 9);
  assert.ok($("hyp").querySelectorAll("tr").length >= 5);
});

test("ダミー実測（steps / states）が UI に反映される", async () => {
  const steps = [0, 10, 20, 40, 60, 80, 100, 115, 127];
  const extra = EMPTY + `
    MEASURED.push({cc:16, date:"2000-01-01", os:"test", model:"dummy", ch:1, op:"t", steps:${JSON.stringify(steps)}, source:"test"});
    MEASURED.push({cc:14, date:"2000-01-01", os:"test", model:"dummy", ch:1, op:"t", states:{"B3":0,"Vox":30}, source:"test"});
    MEASURED.push({cc:9,  date:"2000-01-01", os:"test", model:"dummy", ch:1, op:"t", states:{"OFF":0,"ON":64}, source:"test"});`;
  const { w, $, midi } = await load(extra);
  assert.match($("snapSrc").textContent, /^ドローバー 1 本は実測/);
  const db1 = $("rack").querySelector(".db");
  assert.ok(db1.querySelector(".badge.m").title.includes("2000-01-01"));
  // 888000000 はドローバー 1 だけ実測の 8 段値（127）、他は 8 等分の 127
  $("dbJazz").click();
  assert.deepEqual(midi.sent[0], [0xb0, 16, 127]);
  // スナップ: 入力 45 は実測表で最も近い 40（3 段）に寄る
  $("snap").checked = true;
  const r = db1.querySelector("input");
  r.value = "45"; r.dispatchEvent(new w.Event("input"));
  assert.equal(r.value, "40");
  assert.equal(db1.querySelector(".step").textContent, "段 3");
  // states のボタン
  const rows = [...$("allcc").querySelectorAll(".ccrow")];
  const model = rows.find(x => x.querySelector(".cc").textContent === "CC14");
  assert.deepEqual([...model.querySelectorAll("button")].map(b => b.textContent), ["B3", "Vox"]);
  const en = rows.find(x => x.querySelector(".cc").textContent === "CC9");
  midi.sent.length = 0;
  en.querySelectorAll("button")[1].click();
  assert.deepEqual(midi.sent, [[0xb0, 9, 64]]);
  assert.ok(en.querySelector(".badge.m"));
});

test("実測がないときのスナップは初版と同じ値になる（0〜127 全部）", async () => {
  const { w, $ } = await load(EMPTY);
  $("snap").checked = true;
  const r = $("rack").querySelector("input");
  for (let v = 0; v < 128; v++) {
    r.value = String(v); r.dispatchEvent(new w.Event("input"));
    assert.equal(+r.value, Math.round(Math.round(v / 127 * 8) * 127 / 8), "入力 " + v);
  }
});

test("2026-12-03 の実測（ドローバー 0,16,…,112,127）がスナップに使われる", async () => {
  const { w, $ } = await load();
  assert.equal($("snapSrc").textContent, "実測の対応表");
  assert.equal($("rack").querySelectorAll(".badge.m").length, 9);
  $("snap").checked = true;
  const inputs = [...$("rack").querySelectorAll("input")];
  for (const r of inputs) {
    for (const [v, want, st] of [[85, 80, 5], [100, 96, 6], [110, 112, 7], [120, 127, 8], [7, 0, 0]]) {
      r.value = String(v); r.dispatchEvent(new w.Event("input"));
      assert.equal(+r.value, want, "入力 " + v);
      assert.equal(r.parentNode.querySelector(".step").textContent, "段 " + st);
    }
  }
  assert.ok($("hyp").textContent.includes("実測で否定"));
});

test("英語版の PC 範囲と版の食い違いが表示される", async () => {
  const { w, $, midi } = await load();
  assert.deepEqual([...$("pcType").options].map(o => o.value), ["0", "3", "4", "6"]);
  assert.match($("pcHint").textContent, /EN p\.26 では LSB 0〜3、PC 0〜127。JP p\.24 では LSB 0〜25、PC 0〜15/);
  $("pcType").value = "3"; $("pcType").dispatchEvent(new w.Event("change"));
  assert.match($("pcHint").textContent, /JP p\.24 も同じ/);
  assert.equal($("diffs").querySelectorAll("tr").length, 3);
  // Drive は実測で CC117 に決まった
  const ccs = [...$("allcc").querySelectorAll(".cc")].map(e => e.textContent);
  assert.ok(ccs.includes("CC117") && !ccs.includes("CC101"));
  assert.equal(w.eval("NAMES[117]"), "Amp/Spkr Drive");
  assert.match($("diffs").textContent, /実測で EN が正しい/);
  // プログラムの実測が説明の下に出る（ピアノには出ない）
  assert.equal($("pcMeasured").textContent, "");
  $("pcType").value = "0"; $("pcType").dispatchEvent(new w.Event("change"));
  assert.match($("pcMeasured").textContent, /A:11 = LSB 0・PC 0、.*A:24 = LSB 0・PC 7/);
});

test("docs/cc-list.md が cc-map.js と一致している（ずれていたら npm run gen）", () => {
  const { render, OUT } = require("../tools/gen-cc-list.js");
  assert.equal(fs.readFileSync(OUT, "utf8"), render());
});

test("受信したプログラムチェンジの表（バンク付き / なし / 他チャンネル）", async () => {
  const { w, $, midi } = await load();
  const rx = d => midi.input.onmidimessage({ data: new Uint8Array(d) });
  rx([0xb0, 0, 0]); rx([0xb0, 32, 0]); rx([0xc0, 16]); // B:11
  rx([0xc0, 3]);                                       // バンク・セレクトなし
  rx([0xb0, 0, 6]); rx([0xb0, 32, 0]); rx([0xc0, 2]);  // ライブ
  rx([0xb0, 0, 0]); rx([0xb0, 32, 1]); rx([0xc0, 0]);  // I:11
  rx([0xc1, 5]);                                       // ch2 は無視
  const rows = [...$("pcrx").querySelectorAll("tr")].map(tr => [...tr.cells].map(c => c.textContent));
  assert.deepEqual(rows, [
    ["1", "プログラム", "0", "0", "16", "B:11"],
    ["2", "—", "—", "—", "3", ""],
    ["3", "ライブ", "6", "0", "2", ""],
    ["4", "プログラム", "0", "1", "0", "I:11"],
  ]);
  const md = w.eval("pcTableMarkdown()").split("\n");
  assert.equal(md[0], "| # | 種別 | MSB | LSB | PC | 表示の推定 | 実機の表示 |");
  assert.equal(md[2], "| 1 | プログラム | 0 | 0 | 16 | B:11 |  |");
  $("clearPc").click();
  assert.equal($("pcrx").children.length, 0);
});

test("表示の推定は実測した対応と一致する", async () => {
  const { w } = await load();
  const got = w.eval("MEASURED_PC.flatMap(m=>m.received).filter(r=>r.msb===0).map(r=>[r.display, programDisplay(r.lsb,r.pc)])");
  for (const [want, est] of got) assert.equal(est, want);
  assert.equal(got.length, 19); // うち I:11・Z:44・A:31〜A:44 の 10 件は推定から逆算した値なので、この照合は A:11〜B:11 の 9 件が本当の検証
});

test("ドローバーのスライダーは 0 が上（direction: ltr）", () => {
  // jsdom は writing-mode を解釈しないので、CSS の原文で確かめる（見た目は実機の Chrome で確認）
  const rule = fs.readFileSync(HTML, "utf8").match(/\.db input\[type=range\]\{([^}]*)\}/)[1];
  assert.match(rule, /writing-mode:vertical-lr/);
  assert.match(rule, /direction:ltr/);
});

test("最小限の MIDIAccess（next() だけの反復子、get / size なし）でも接続・送受信できる", async () => {
  const { $, midi } = await load(undefined, minimalMidi);
  assert.equal($("selOut").value, "1");
  assert.equal($("selIn").value, "2");
  assert.match($("status").textContent, /出力: Nord Electro 6 MIDI Out/);
  $("dbZero").click();
  assert.deepEqual(midi.sent[0], [0xb0, 16, 0]);
  midi.input.onmidimessage({ data: new Uint8Array([0xb0, 16, 64]) });
  assert.equal($("rack").querySelector("input").value, "64");
});
