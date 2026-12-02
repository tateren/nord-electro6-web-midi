// Nord Electro 6 の CC 表と名前表。nord-electro6-web-midi.html から <script src> で読み込む。
// file:// で動かすため JSON + fetch ではなく、グローバル定数として定義する。
// 情報の区分: CC 番号とパラメーター名は「マニュアル記載」（EN p.33 / JP p.29）。版で違う行は MANUAL_DIFFS を見る。
//   第3要素 "t" は ON/OFF 系とみなした UI 上の区分で、値の閾値は未実測。
"use strict";

// ---- 出典（マニュアル）----
// ページ番号は「JP p.29」「EN p.33」のように版を付けて書く。実機は OS v2.62 なので、EN が実機の OS に近い版。
const SOURCES = {
  JP:{title:"Nord Electro 6 ユーザー・マニュアル 日本語版", os:"v1.18", edition:"（記載なし。PDF のファイル名は v1.19）",
      url:"https://www.nordkeyboards.jp/wp-content/uploads/2023/10/Nord-Electro-6_User-Manual_v1.19_JP.pdf"},
  EN:{title:"Nord Electro 6 English User Manual", os:"v2.6x", edition:"J",
      url:"https://assets.nordkeyboards.com/media/documents/9TIwqOJC/Nord%20Electro%206%20English%20User%20Manual%20v2.6x%20Edition%20J.pdf"},
};

// ---- CC 表 ----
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
  "Amp/Spkr":[["Amp/Spkr Type",100],["Amp/Spkr Drive",117],["Amp/Spkr Enable",118,"t"],["Amp/Spkr Source",119]],
  "EQ":[["EQ Bass",102],["EQ Mid",103],["EQ Treble",104],["EQ Enable",105,"t"],["EQ Source",106],["EQ Mid Frequency",107]],
  "Rotary":[["Rotary Speed",108]],
  "Reverb":[["Reverb Bright",112,"t"],["Reverb Amount",113],["Reverb Type",115],["Reverb Enable",116,"t"]]
};
const NAMES = {0:"Bank Select MSB",32:"Bank Select LSB"};
for (let i=0;i<9;i++) NAMES[16+i] = "Organ Drawbar "+(i+1);
for (const g of Object.values(GROUPS)) for (const [n,cc] of g) NAMES[cc]=n;

// ---- プログラムチェンジ / バンク・セレクト（EN p.26、JP p.24）----
// MSB で種別を区別するのは両版で同じ。LSB と PC の範囲は版で違う。X はメモリ内のピアノ数 / サンプル数
const PC_TYPES = [
  {msb:0, name:"プログラム", en:{lsb:"0〜3",  pc:"0〜127"}, jp:{lsb:"0〜25", pc:"0〜15"}, diff:"program-pc-range",
   note:"EN p.26: LSB 1 つで 8 バンクを指す。LSB 0 で PC 0〜15 はバンク A、16〜31 はバンク B … H まで。LSB 1 でバンク I〜P。"+
        "バンクは A〜Z の 26 個、各 16 プログラム（11〜44）。バンク内の PC と 11〜44 の並びは記載なし"},
  {msb:3, name:"ピアノ",     en:{lsb:"0〜5",  pc:"0〜X"},   jp:{lsb:"0〜5",  pc:"0〜X"}, note:""},
  {msb:4, name:"サンプル",   en:{lsb:"0〜X",  pc:"0〜49"},  jp:{lsb:"0〜X",  pc:"0〜49"}, note:""},
  {msb:6, name:"ライブ",     en:{lsb:"0",     pc:"0〜7"},   jp:{lsb:"0〜1",  pc:"0〜3"}, diff:"live-pc-range",
   note:"ライブ・プログラムは 8 個（A:1〜4、B:1〜4。EN p.9）"},
];

// ---- マニュアルの版による食い違い ----
// どちらもマニュアル記載。実機（OS v2.62）でどちらが正しいかは実測で決める。決まったら status と measured を更新する
const MANUAL_DIFFS = [
  {id:"amp-drive-cc", what:"Amp/Spkr Drive の CC 番号", jp:"CC101（JP p.29）", en:"CC117（EN p.33）", status:"実測で EN が正しい（2026-12-03、OS v2.62）",
   how:"実機の DRIVE ノブを回し、届く CC 番号を見る"},
  {id:"program-pc-range", what:"プログラムの Bank LSB / PC の範囲", jp:"LSB 0〜25、PC 0〜15（JP p.24）", en:"LSB 0〜3、PC 0〜127（EN p.26）", status:"実測で EN が正しい（2026-12-03、OS v2.62。B:11 = LSB 0・PC 16）",
   how:"実機でプログラムを切り替え、届く LSB と PC を見る"},
  {id:"live-pc-range", what:"ライブの Bank LSB / PC の範囲", jp:"LSB 0〜1、PC 0〜3（JP p.24）", en:"LSB 0、PC 0〜7（EN p.26）", status:"未実測",
   how:"ライブ・プログラムを切り替え、届く LSB と PC を見る"},
];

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

// 2026-12-03: 実機の DRIVE ノブを回すと CC117 が届いた（値の一覧は記録なし）
MEASURED.push({cc:117, date:"2026-12-03", os:"v2.62", model:"Electro 6D 73", ch:1,
  op:"実機の Amp/Spkr の DRIVE ノブを回した（実機 → PC の送信）",
  source:"measurements/2026-12-03_amp-drive-cc.md", note:"EN p.33 と一致、JP p.29（CC101）とは違う。接続は報告なし（要確認）"});

// ---- プログラムチェンジの実測（MEASURED_PC）----
// 1 件 = 1 回の測定。received は表示番号ごとに受信した MSB / LSB / PC
const MEASURED_PC = [
  {date:"2026-12-03", os:"v2.62", model:"Electro 6D 73", ch:1,
   op:"実機でプログラムを A:11 → A:14、A:21 → A:24 の順に切り替えた（実機 → PC の送信）",
   source:"measurements/2026-12-03_program-pc-a11-a24.md",
   note:"切り替えごとに CC0（MSB）→ CC32（LSB）→ PC の順で届いた。接続は報告なし（要確認）",
   received:[["A:11",0,0,0],["A:12",0,0,1],["A:13",0,0,2],["A:14",0,0,3],["A:21",0,0,4],["A:22",0,0,5],["A:23",0,0,6],["A:24",0,0,7]]
     .map(([display,msb,lsb,pc])=>({display,msb,lsb,pc}))},
  {date:"2026-12-03", os:"v2.62", model:"Electro 6D 73", ch:1,
   op:"実機でプログラムを B:11 に切り替えた（実機 → PC の送信）",
   source:"measurements/2026-12-03_program-pc-b11.md",
   note:"EN p.26（LSB 0 の PC 16〜31 = バンク B）と一致。JP p.24 からの予想（LSB 1・PC 0）とは違う。接続は報告なし（要確認）",
   received:[{display:"B:11", msb:0, lsb:0, pc:16}]},
  {date:"2026-12-03", os:"v2.62", model:"Electro 6D 73", ch:1,
   op:"実機でプログラムを I:11、Z:44、A:31〜A:44 に切り替え、受信表の「表示の推定」を実機の表示と比べた（実機 → PC の送信）",
   source:"measurements/2026-12-03_program-pc-i11-z44-a31-a44.md",
   note:"ユーザーの報告は「推定がすべて一致」。LSB / PC は推定の計算から逆算した値（原文は貼られていない）。ch と接続は報告なし（同じ日の測定と同じと想定）",
   received:[["I:11",1,0],["Z:44",3,31],["A:31",0,8],["A:32",0,9],["A:33",0,10],["A:34",0,11],["A:41",0,12],["A:42",0,13],["A:43",0,14],["A:44",0,15]]
     .map(([display,lsb,pc])=>({display,msb:0,lsb,pc}))},
];

// プログラム（MSB 0）の LSB / PC から表示番号を推定する。
// バンク = LSB × 8 + PC ÷ 16（EN p.26 の記載。B:11、I:11、Z:44 で実測と一致）
// バンク内の番号 = PC % 16 を 11, 12, 13, 14, 21, … 44 に並べる（仮説 program-pc-order。A:11〜A:44 の 16 個すべてで実測と一致）
function programDisplay(lsb, pc){
  const bank = lsb*8 + Math.floor(pc/16);
  if(bank>25) return null; // バンクは A〜Z の 26 個
  const i = pc%16;
  return String.fromCharCode(65+bank)+":"+(Math.floor(i/4)+1)+(i%4+1);
}

// ---- 仮説（HYPOTHESES）----
// 未検証の推測。UI では「仮」と表示し、事実として扱わない。検証したら status を更新し、結果は MEASURED に書く。
// status: "未検証" | "一部を実測で支持" | "実測で支持" | "実測で否定"
const HYPOTHESES = [
  {id:"drawbar-steps", cc:[16,17,18,19,20,21,22,23,24], status:"実測で否定",
   text:"ドローバーの 0〜8 段は、0〜127 を 8 等分して丸めた値（0, 16, 32, 48, 64, 79, 95, 111, 127）に対応する。"+
        "→ 2026-12-03 の実測（OS v2.62）では 0, 16, 32, 48, 64, 80, 96, 112, 127 で、5〜7 段が 1 ずつ違った。UI は実測値を使う"},
  {id:"toggle-0-127", cc:null, status:"未検証",
   text:"ON/OFF 系の CC は 0 で OFF、127 で ON になる。手動送信の「0 / 127」ボタンはこの仮定による"},
  {id:"bank-select-msb", cc:[0], status:"未検証",
   text:"CC 表（JP p.29 / EN p.33）の Bank Select 行に印字された 0/6/3/4 は MSB の値（JP p.24 / EN p.26 の表と照合した解釈）"},
  {id:"piano-lsb-category", cc:[32], status:"未検証",
   text:"ピアノの LSB 0〜5 は JP p.15 のカテゴリー 6 種に対応する（順序は未記載）"},
  {id:"live-pc", cc:null, status:"未検証",
   text:"ライブの PC 0〜7 は、ライブ・プログラム A:1〜4、B:1〜4 にこの順で対応する（EN p.9・p.26 からの推測。JP p.24 では LSB 0〜1・PC 0〜3）"},
  {id:"program-pc-order", cc:null, status:"実測で支持",
   text:"バンク内の PC 0〜15 は、表示番号 11, 12, 13, 14, 21, … 44 の順に対応する（EN p.26 はバンク単位の割り当てまでしか書いていない）。"+
        "→ 2026-12-03 の実測（OS v2.62）で A:11〜A:44 = PC 0〜15 の 16 個すべてを確認。I:11（LSB 1・PC 0）と Z:44（LSB 3・PC 31）も一致"},
];

// 指定した CC の最新の実測（なければ null）。key を渡すと、その項目を持つ実測に限る
function measuredFor(cc, key){
  for(let i=MEASURED.length-1;i>=0;i--){ const m=MEASURED[i]; if(m.cc===cc && (!key || m[key]!=null)) return m; }
  return null;
}
// 実測の条件を 1 行で
function measuredLabel(m){ return "実測 "+m.date+" / OS "+m.os+" / "+m.model+" / ch"+m.ch+"（"+m.source+"）"; }
