// Nord Electro 6 の CC 表と名前表。nord-electro6-web-midi.html から <script src> で読み込む。
// file:// で動かすため JSON + fetch ではなく、グローバル定数として定義する。
// 情報の区分: CC 番号とパラメーター名は「マニュアル記載」（p.29）。
//   第3要素 "t" は ON/OFF 系とみなした UI 上の区分で、値の閾値は未実測。
"use strict";
// ---- CC 表（取扱説明書 p.29）。第3要素 "t" は ON/OFF 系 ----
const DRAWBAR_LABELS = ["16'","5⅓'","8'","4'","2⅔'","2'","1⅗'","1⅓'","1'"];
const DRAWBAR_COLOR  = ["brown","brown","white","white","black","white","black","black","white"];
const GROUPS = {
  "共通":[["Volume",7],["Pan",10],["Sustain",64,"t"],["Ctrl Pedal (Expression)",11],["KBD Split / Ext.KBD To Lo / Dual Organ",3,"t"]],
  "Organ":[["Organ Enable",9,"t"],["Organ Octave Shift",12],["Organ Sustain Pedal",47,"t"],["Organ Ctrl Pedal",48,"t"],["Organ Level",13],["Organ Model",14],["Organ Preset",15,"t"],["Organ Percussion Enable",25,"t"],["Organ Vibrato Type",26],["Organ Vibrato Enable",27,"t"],["Organ Percussion Harmonic",28],["Organ Percussion Speed",29],["Organ Percussion Level",30],["Organ Edit Lower Manual",8,"t"]],
  "Piano":[["Piano Enable",33,"t"],["Piano Level",34],["Piano Octave Shift",35],["Piano Sustain Pedal",49,"t"],["Piano Ctrl Pedal",50,"t"],["Piano Type",36],["Piano Model",37],["Piano Variation",38],["Piano EQ",40]],
  "Sample Synth":[["Sample Synth Enable",42,"t"],["Sample Synth Level",43],["Sample Synth Octave Shift",44],["Sample Synth Sustain Pedal",45,"t"],["Sample Synth Ctrl Pedal",46,"t"],["Sample Synth Attack",68],["Sample Synth Decay/Release",69],["Sample Synth Dynamics",72],["Sample Synth Filter",73,"t"]],
  "Effect 1":[["Effect 1 Enable",82,"t"],["Effect 1 Type",83],["Effect 1 Source",84],["Effect 1 Ctrl Ped",85,"t"],["Effect 1 Rate",86]],
  "Effect 2":[["Effect 2 Type",87],["Effect 2 Source",88],["Effect 2 Deep",89,"t"],["Effect 2 Rate",90],["Effect 2 Enable",91,"t"]],
  "Delay":[["Delay Source",92],["Delay Amount",93],["Delay Rate",94],["Delay Feedback",95],["Delay Enable",97,"t"],["Delay Ping-pong",98,"t"]],
  "Amp/Spkr":[["Amp/Spkr Type",100],["Amp/Spkr Drive",101],["Amp/Spkr Enable",118,"t"],["Amp/Spkr Source",119]],
  "EQ":[["EQ Bass",102],["EQ Mid",103],["EQ Treble",104],["EQ Enable",105,"t"],["EQ Source",106],["EQ Mid Frequency",107]],
  "Rotary":[["Rotary Speed",108]],
  "Reverb":[["Reverb Bright",112,"t"],["Reverb Amount",113],["Reverb Type",115],["Reverb Enable",116,"t"]]
};
const NAMES = {0:"Bank Select MSB",32:"Bank Select LSB"};
for (let i=0;i<9;i++) NAMES[16+i] = "Organ Drawbar "+(i+1);
for (const g of Object.values(GROUPS)) for (const [n,cc] of g) NAMES[cc]=n;

// ---- 実測（MEASURED）----
// 実機で測った結果だけを書く。1 件 = 1 回の測定。新しい測定は末尾に追記し、古いものは消さない。
// 必須: cc, date（YYYY-MM-DD）, os（実機の OS バージョン）, model（例: "Electro 6D 73"）, ch, op（行った操作）, source（measurements/ の CSV やメモ）
// 任意: observed（受信した値の一覧）, steps（ドローバー 0〜8 段に対応する値 9 個）,
//       states（名前付きの値。例: {"OFF":0,"ON":127} や {"B3":0,"Vox":25}）, note
const MEASURED = [
  // 例（実測が入るまでは空）:
  // {cc:16, date:"2026-12-03", os:"v1.xx", model:"Electro 6D 73", ch:1,
  //  op:"ドローバー 1 を 0→8 段まで 1 段ずつ動かした", observed:[0,16,32], steps:[0,16,32,48,64,80,96,112,127],
  //  source:"measurements/2026-12-03_drawbar1.csv", note:""},
];

// 2026-12-03: 実機のドローバー 9 本を 0→8→0 と動かし、実機が送信した CC16〜24 を受信・集計した（5 ピン、UR22C 経由。マニュアル・オルガンはオン）
// observed は実測。steps は observed を小さい順に 0〜8 段へ当てたもの（段ごとの値はまだ個別に確かめていない）
for (let i=0;i<9;i++) MEASURED.push({
  cc:16+i, date:"2026-12-03", os:"v2.62", model:"Electro 6D 73", ch:1,
  op:"実機のドローバーを 000000000 から 16' → 1' の順に 8 まで引き出して 0 に戻した（実機 → PC の送信）",
  observed:[0,16,32,48,64,80,96,112,127], steps:[0,16,32,48,64,80,96,112,127],
  source:"measurements/2026-12-03_drawbar-all-steps.csv",
  note:"受信件数は 1 本あたり 217〜246 件で、値が変わる回数より多い。steps は昇順に段へ当てた対応"
});

// ---- 仮説（HYPOTHESES）----
// 未検証の推測。UI では「仮」と表示し、事実として扱わない。検証したら status を更新し、結果は MEASURED に書く。
// status: "未検証" | "実測で支持" | "実測で否定"
const HYPOTHESES = [
  {id:"drawbar-steps", cc:[16,17,18,19,20,21,22,23,24], status:"実測で否定",
   text:"ドローバーの 0〜8 段は、0〜127 を 8 等分して丸めた値（0, 16, 32, 48, 64, 79, 95, 111, 127）に対応する。"+
        "→ 2026-12-03 の実測（OS v2.62）では 0, 16, 32, 48, 64, 80, 96, 112, 127 で、5〜7 段が 1 ずつ違った。UI は実測値を使う"},
  {id:"toggle-0-127", cc:null, status:"未検証",
   text:"ON/OFF 系の CC は 0 で OFF、127 で ON になる。手動送信の「0 / 127」ボタンはこの仮定による"},
  {id:"bank-select-msb", cc:[0], status:"未検証",
   text:"p.29 の Bank Select 行に印字された 0/6/3/4 は MSB の値（p.24 の表と照合した解釈）"},
  {id:"piano-lsb-category", cc:[32], status:"未検証",
   text:"ピアノの LSB 0〜5 は p.15 のカテゴリー 6 種に対応する（順序は未記載）"},
  {id:"live-pc", cc:null, status:"未検証",
   text:"ライブの LSB 0〜1・PC 0〜3 は、ライブ・プログラム A:1〜4、B:1〜4 に対応する（p.8 からの推測）"},
];

// 指定した CC の最新の実測（なければ null）。key を渡すと、その項目を持つ実測に限る
function measuredFor(cc, key){
  for(let i=MEASURED.length-1;i>=0;i--){ const m=MEASURED[i]; if(m.cc===cc && (!key || m[key]!=null)) return m; }
  return null;
}
// 実測の条件を 1 行で
function measuredLabel(m){ return "実測 "+m.date+" / OS "+m.os+" / "+m.model+" / ch"+m.ch+"（"+m.source+"）"; }
