// ダミーの MIDIAccess で HTML を jsdom 上に読み込み、送受信の動作を確かめる。
// 実行: npm test
"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { JSDOM } = require("jsdom");

const HTML = path.join(__dirname, "..", "nord-electro6-web-midi.html");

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

async function load() {
  const midi = fakeMidi();
  const dom = await JSDOM.fromFile(HTML, {
    runScripts: "dangerously",
    resources: "usable", // <script src="cc-map.js"> を file:// から読む
    beforeParse(w) {
      w.navigator.requestMIDIAccess = async () => midi.access;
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
  assert.equal(n, 68); // xlsx の CC リスト 82 行 − Bank 5 行 − ドローバー 9 行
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
