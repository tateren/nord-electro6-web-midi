# CC 一覧

<!-- このファイルは tools/gen-cc-list.js が cc-map.js から生成します。直接編集しないでください（npm run gen） -->

- CC 番号とパラメーター名はマニュアル記載です（EN p.33 / JP p.29。違うのは Amp/Spkr Drive だけ）。
- 「区分」は UI 上の分け方で、マニュアルの記載ではありません。
- 「実測」は `cc-map.js` の `MEASURED` のうち最新の 1 件です。根拠のファイルは `measurements/` にあります。

| CC | パラメーター | グループ | 区分 | 実測 | 備考 |
|---:|---|---|---|---|---|
| 0 | Bank Select MSB プログラム | 共通 |  |  | 値 0 で種別を指定（EN p.26 / JP p.24）、仮説 bank-select-msb |
| 0 | Bank Select MSB ピアノ | 共通 |  |  | 値 3 で種別を指定（EN p.26 / JP p.24）、仮説 bank-select-msb |
| 0 | Bank Select MSB サンプル | 共通 |  |  | 値 4 で種別を指定（EN p.26 / JP p.24）、仮説 bank-select-msb |
| 0 | Bank Select MSB ライブ | 共通 |  |  | 値 6 で種別を指定（EN p.26 / JP p.24）、仮説 bank-select-msb |
| 32 | Bank Select LSB | 共通 |  |  | 範囲は種別と版で違う（manual-notes.md）、仮説 piano-lsb-category |
| 7 | Volume | 共通 |  |  |  |
| 10 | Pan | 共通 |  |  |  |
| 64 | Sustain | 共通 | ON/OFF（UI 上の区分） |  |  |
| 11 | Ctrl Pedal (Expression) | 共通 |  |  |  |
| 3 | KBD Split / Ext.KBD To Lo / Dual Organ | 共通 | ON/OFF（UI 上の区分） |  |  |
| 9 | Organ Enable | Organ | ON/OFF（UI 上の区分） |  |  |
| 12 | Organ Octave Shift | Organ |  |  |  |
| 47 | Organ Sustain Pedal | Organ | ON/OFF（UI 上の区分） |  |  |
| 48 | Organ Ctrl Pedal | Organ | ON/OFF（UI 上の区分） |  |  |
| 13 | Organ Level | Organ |  |  |  |
| 14 | Organ Model | Organ |  |  |  |
| 15 | Organ Preset | Organ | ON/OFF（UI 上の区分） |  |  |
| 25 | Organ Percussion Enable | Organ | ON/OFF（UI 上の区分） |  |  |
| 26 | Organ Vibrato Type | Organ |  |  |  |
| 27 | Organ Vibrato Enable | Organ | ON/OFF（UI 上の区分） |  |  |
| 28 | Organ Percussion Harmonic | Organ |  |  |  |
| 29 | Organ Percussion Speed | Organ |  |  |  |
| 30 | Organ Percussion Level | Organ |  |  |  |
| 8 | Organ Edit Lower Manual | Organ | ON/OFF（UI 上の区分） |  |  |
| 16 | Organ Drawbar 1 | Organ | ドローバー | 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: 段 0〜8 = 0, 16, 32, 48, 64, 80, 96, 112, 127 |  |
| 17 | Organ Drawbar 2 | Organ | ドローバー | 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: 段 0〜8 = 0, 16, 32, 48, 64, 80, 96, 112, 127 |  |
| 18 | Organ Drawbar 3 | Organ | ドローバー | 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: 段 0〜8 = 0, 16, 32, 48, 64, 80, 96, 112, 127 |  |
| 19 | Organ Drawbar 4 | Organ | ドローバー | 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: 段 0〜8 = 0, 16, 32, 48, 64, 80, 96, 112, 127 |  |
| 20 | Organ Drawbar 5 | Organ | ドローバー | 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: 段 0〜8 = 0, 16, 32, 48, 64, 80, 96, 112, 127 |  |
| 21 | Organ Drawbar 6 | Organ | ドローバー | 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: 段 0〜8 = 0, 16, 32, 48, 64, 80, 96, 112, 127 |  |
| 22 | Organ Drawbar 7 | Organ | ドローバー | 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: 段 0〜8 = 0, 16, 32, 48, 64, 80, 96, 112, 127 |  |
| 23 | Organ Drawbar 8 | Organ | ドローバー | 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: 段 0〜8 = 0, 16, 32, 48, 64, 80, 96, 112, 127 |  |
| 24 | Organ Drawbar 9 | Organ | ドローバー | 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: 段 0〜8 = 0, 16, 32, 48, 64, 80, 96, 112, 127 |  |
| 33 | Piano Enable | Piano | ON/OFF（UI 上の区分） |  |  |
| 34 | Piano Level | Piano |  |  |  |
| 35 | Piano Octave Shift | Piano |  |  |  |
| 49 | Piano Sustain Pedal | Piano | ON/OFF（UI 上の区分） |  |  |
| 50 | Piano Ctrl Pedal | Piano | ON/OFF（UI 上の区分） |  |  |
| 36 | Piano Type | Piano |  |  |  |
| 37 | Piano Model | Piano |  |  |  |
| 38 | Piano Variation | Piano |  |  |  |
| 40 | Piano EQ | Piano |  |  |  |
| 42 | Sample Synth Enable | Sample Synth | ON/OFF（UI 上の区分） |  |  |
| 43 | Sample Synth Level | Sample Synth |  |  |  |
| 44 | Sample Synth Octave Shift | Sample Synth |  |  |  |
| 45 | Sample Synth Sustain Pedal | Sample Synth | ON/OFF（UI 上の区分） |  |  |
| 46 | Sample Synth Ctrl Pedal | Sample Synth | ON/OFF（UI 上の区分） |  |  |
| 68 | Sample Synth Attack | Sample Synth |  |  |  |
| 69 | Sample Synth Decay/Release | Sample Synth |  |  |  |
| 72 | Sample Synth Dynamics | Sample Synth |  |  |  |
| 73 | Sample Synth Filter | Sample Synth | ON/OFF（UI 上の区分） |  |  |
| 82 | Effect 1 Enable | Effect 1 | ON/OFF（UI 上の区分） |  |  |
| 83 | Effect 1 Type | Effect 1 |  |  |  |
| 84 | Effect 1 Source | Effect 1 |  |  |  |
| 85 | Effect 1 Ctrl Ped | Effect 1 | ON/OFF（UI 上の区分） |  |  |
| 86 | Effect 1 Rate | Effect 1 |  |  |  |
| 87 | Effect 2 Type | Effect 2 |  |  |  |
| 88 | Effect 2 Source | Effect 2 |  |  |  |
| 89 | Effect 2 Deep | Effect 2 | ON/OFF（UI 上の区分） |  |  |
| 90 | Effect 2 Rate | Effect 2 |  |  |  |
| 91 | Effect 2 Enable | Effect 2 | ON/OFF（UI 上の区分） |  |  |
| 92 | Delay Source | Delay |  |  |  |
| 93 | Delay Amount | Delay |  |  |  |
| 94 | Delay Rate | Delay |  |  |  |
| 95 | Delay Feedback | Delay |  |  |  |
| 97 | Delay Enable | Delay | ON/OFF（UI 上の区分） |  |  |
| 98 | Delay Ping-pong | Delay | ON/OFF（UI 上の区分） |  |  |
| 100 | Amp/Spkr Type | Amp/Spkr |  |  |  |
| 117 | Amp/Spkr Drive | Amp/Spkr |  | 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: CC117 が届いた | 版違い amp-drive-cc（実測で EN が正しい（2026-12-03、OS v2.62）） |
| 118 | Amp/Spkr Enable | Amp/Spkr | ON/OFF（UI 上の区分） |  |  |
| 119 | Amp/Spkr Source | Amp/Spkr |  |  |  |
| 102 | EQ Bass | EQ |  |  |  |
| 103 | EQ Mid | EQ |  |  |  |
| 104 | EQ Treble | EQ |  |  |  |
| 105 | EQ Enable | EQ | ON/OFF（UI 上の区分） |  |  |
| 106 | EQ Source | EQ |  |  |  |
| 107 | EQ Mid Frequency | EQ |  |  |  |
| 108 | Rotary Speed | Rotary |  |  |  |
| 112 | Reverb Bright | Reverb | ON/OFF（UI 上の区分） |  |  |
| 113 | Reverb Amount | Reverb |  |  |  |
| 115 | Reverb Type | Reverb |  |  |  |
| 116 | Reverb Enable | Reverb | ON/OFF（UI 上の区分） |  |  |

## マニュアルの版による食い違い

| 項目 | EN | JP | 状態 |
|---|---|---|---|
| Amp/Spkr Drive の CC 番号 | CC117（EN p.33） | CC101（JP p.29） | 実測で EN が正しい（2026-12-03、OS v2.62） |
| プログラムの Bank LSB / PC の範囲 | LSB 0〜3、PC 0〜127（EN p.26） | LSB 0〜25、PC 0〜15（JP p.24） | 実測で EN が正しい（2026-12-03、OS v2.62。B:11 = LSB 0・PC 16） |
| ライブの Bank LSB / PC の範囲 | LSB 0、PC 0〜7（EN p.26） | LSB 0〜1、PC 0〜3（JP p.24） | 未実測 |

## プログラムチェンジの実測

| 日付 / 条件 | 表示 | MSB | LSB | PC | 出典 |
|---|---|---:|---:|---:|---|
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:11 | 0 | 0 | 0 | measurements/2026-12-03_program-pc-a11-a24.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:12 | 0 | 0 | 1 | measurements/2026-12-03_program-pc-a11-a24.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:13 | 0 | 0 | 2 | measurements/2026-12-03_program-pc-a11-a24.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:14 | 0 | 0 | 3 | measurements/2026-12-03_program-pc-a11-a24.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:21 | 0 | 0 | 4 | measurements/2026-12-03_program-pc-a11-a24.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:22 | 0 | 0 | 5 | measurements/2026-12-03_program-pc-a11-a24.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:23 | 0 | 0 | 6 | measurements/2026-12-03_program-pc-a11-a24.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:24 | 0 | 0 | 7 | measurements/2026-12-03_program-pc-a11-a24.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | B:11 | 0 | 0 | 16 | measurements/2026-12-03_program-pc-b11.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | I:11 | 0 | 1 | 0 | measurements/2026-12-03_program-pc-i11-z44-a31-a44.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | Z:44 | 0 | 3 | 31 | measurements/2026-12-03_program-pc-i11-z44-a31-a44.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:31 | 0 | 0 | 8 | measurements/2026-12-03_program-pc-i11-z44-a31-a44.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:32 | 0 | 0 | 9 | measurements/2026-12-03_program-pc-i11-z44-a31-a44.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:33 | 0 | 0 | 10 | measurements/2026-12-03_program-pc-i11-z44-a31-a44.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:34 | 0 | 0 | 11 | measurements/2026-12-03_program-pc-i11-z44-a31-a44.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:41 | 0 | 0 | 12 | measurements/2026-12-03_program-pc-i11-z44-a31-a44.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:42 | 0 | 0 | 13 | measurements/2026-12-03_program-pc-i11-z44-a31-a44.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:43 | 0 | 0 | 14 | measurements/2026-12-03_program-pc-i11-z44-a31-a44.md |
| 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1 | A:44 | 0 | 0 | 15 | measurements/2026-12-03_program-pc-i11-z44-a31-a44.md |

## 仮説

| id | 状態 | 内容 |
|---|---|---|
| drawbar-steps | 実測で否定 | ドローバーの 0〜8 段は、0〜127 を 8 等分して丸めた値（0, 16, 32, 48, 64, 79, 95, 111, 127）に対応する。→ 2026-12-03 の実測（OS v2.62）では 0, 16, 32, 48, 64, 80, 96, 112, 127 で、5〜7 段が 1 ずつ違った。UI は実測値を使う |
| toggle-0-127 | 未検証 | ON/OFF 系の CC は 0 で OFF、127 で ON になる。手動送信の「0 / 127」ボタンはこの仮定による |
| bank-select-msb | 未検証 | CC 表（JP p.29 / EN p.33）の Bank Select 行に印字された 0/6/3/4 は MSB の値（JP p.24 / EN p.26 の表と照合した解釈） |
| piano-lsb-category | 未検証 | ピアノの LSB 0〜5 は JP p.15 のカテゴリー 6 種に対応する（順序は未記載） |
| live-pc | 未検証 | ライブの PC 0〜7 は、ライブ・プログラム A:1〜4、B:1〜4 にこの順で対応する（EN p.9・p.26 からの推測。JP p.24 では LSB 0〜1・PC 0〜3） |
| program-pc-order | 実測で支持 | バンク内の PC 0〜15 は、表示番号 11, 12, 13, 14, 21, … 44 の順に対応する（EN p.26 はバンク単位の割り当てまでしか書いていない）。→ 2026-12-03 の実測（OS v2.62）で A:11〜A:44 = PC 0〜15 の 16 個すべてを確認。I:11（LSB 1・PC 0）と Z:44（LSB 3・PC 31）も一致 |

測定の件数: CC 10 件、プログラムチェンジ 3 件
