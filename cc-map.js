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
