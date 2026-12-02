# 実機で確かめること

マニュアルに書かれていないことや、版によって書かれていることが違うものを、実機で確かめるリストです。結果は `measurements/` に置き、`cc-map.js` の `MEASURED` に反映してから、ここにチェックを付けます。

- [ ] **ドローバーの CC 値と 0〜8 段の対応**
  - 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: 受信した値は 0, 16, 32, 48, 64, 80, 96, 112, 127 の 9 種でした。仮の 8 等分(5〜7 段が 79, 95, 111)とは違います([measurements/2026-12-03_drawbar-all-steps.csv](measurements/2026-12-03_drawbar-all-steps.csv))。
  - 残り: 値を小さい順に段へ当てた対応を確かめる(例: 3 段にして 48 が届くか)。
- [x] **Amp/Spkr Drive の CC 番号**(EN p.33 は 117、JP p.29 は 101)
  - 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: **CC117** が届いた。EN と一致([measurements/2026-12-03_amp-drive-cc.md](measurements/2026-12-03_amp-drive-cc.md))
- [x] **プログラムの Bank LSB / PC**(EN p.26 は LSB 0〜3・PC 0〜127、JP p.24 は LSB 0〜25・PC 0〜15)
  - 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: **B:11 = LSB 0・PC 16**。EN と一致し、JP からの予想(LSB 1・PC 0)とは違った([measurements/2026-12-03_program-pc-b11.md](measurements/2026-12-03_program-pc-b11.md))
- [x] **LSB 1 以上のバンク**: 2026-12-03、I:11 = LSB 1・PC 0、Z:44 = LSB 3・PC 31 で、EN p.26 と一致([measurements/2026-12-03_program-pc-i11-z44-a31-a44.md](measurements/2026-12-03_program-pc-i11-z44-a31-a44.md))
- [x] **バンク内の PC と表示番号 11〜44 の並び**
  - 2026-12-03 / OS v2.62 / Electro 6D 73 / ch1: A:11〜A:14 = PC 0〜3、A:21〜A:24 = PC 4〜7。切り替えごとに CC0 → CC32 → PC の順で届いた([measurements/2026-12-03_program-pc-a11-a24.md](measurements/2026-12-03_program-pc-a11-a24.md))
  - 2026-12-03: A:31〜A:44 = PC 8〜15。11, 12, 13, 14, 21, … 44 の順で 16 個すべて確認
- [ ] **ライブの LSB / PC**(EN p.26 は LSB 0・PC 0〜7、JP p.24 は LSB 0〜1・PC 0〜3)と、A:1〜4 / B:1〜4 の対応
- [ ] **ピアノの LSB 0〜5 とカテゴリー**(Grand / Upright / Electric / Clav/Hps / Digital / Layer)**の対応**: バンク・セレクト + PC を送って見る
- [ ] **ON/OFF 系 CC の閾値**(例: Organ Enable、Reverb Enable): ボタンを押して届く値を記録する。UI から 0 / 64 / 127 を送り、反応を比べる
- [ ] **Organ Model(CC14)の値**と B3 / Vox / Farf / Pipe1 / Pipe2 / B3 Bass の対応: モデルの切替ボタンを押して記録する
- [ ] **Rotary Speed(CC108)の値**と Slow / Fast / Stop の対応
- [ ] **Type 系 CC**(83, 87, 100, 115 など)**の値の対応**: セレクターを順に切り替えて記録する
- [ ] **マニュアル・オルガンがオンのとき、CC でドローバーが効くか**: マニュアル・オルガンのオンとオフで、UI から CC16〜24 を送って音を比べる
- [x] **実機の OS バージョン**: v2.62(2026-12-03 確認)。EN マニュアル(OS v2.6x、Edition J)が見つかり、JP(OS v1.18)との違いは [docs/manual-notes.md](docs/manual-notes.md) にまとめました
