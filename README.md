# Nord Electro 6 Web MIDI ラボ

Web MIDI API で Nord Electro 6 に CC やプログラムチェンジを送り、実機から届く値を記録するための実験用ページです。マニュアルに載っていない値の対応を、実機で測って調べるために作っています。

**ページを開く:** https://tateren.github.io/nord-electro6-web-midi/

Nord Keyboards / Clavia DMI AB の公式ツールではありません。

## できること
- MIDI の入出力ポートとチャンネルを選んで接続する
- オルガン・ドローバー 9 本(CC16〜24)をスライダーで送る(実測した 0〜8 段の値でスナップ)
- バンク・セレクト + プログラムチェンジを送る
- マニュアルの CC 表にある CC を手で送る
- 受信ログ、CC の集計(CSV 保存)、受信したプログラムチェンジの表(Markdown でコピー)

## 動作環境
- Chrome / Edge: 初回に MIDI の使用許可を求められます
- Firefox 108 以降: 許可を求めるときに、サイト権限のアドオンを入れるよう案内されます
- Safari は Web MIDI に対応していません
- ローカルの `nord-electro6-web-midi.html` を file:// で開いても動きます。外部ライブラリは使っていません

## 情報の区別
このリポジトリでは、情報を次の 3 つに分けて書いています。

| 区分 | どこにあるか |
|---|---|
| マニュアル記載(版とページ番号付き) | [docs/manual-notes.md](docs/manual-notes.md)、`cc-map.js` の `GROUPS` / `PC_TYPES` / `MANUAL_DIFFS` |
| 実測(日付・OS・モデル・チャンネル付き) | [measurements/](measurements/)、`cc-map.js` の `MEASURED` / `MEASURED_PC` |
| 仮説(未検証の推測) | `cc-map.js` の `HYPOTHESES`。画面では「仮」と表示 |

一覧は [docs/cc-list.md](docs/cc-list.md)、まだ確かめていないことは [TODO.md](TODO.md) にあります。

参照しているマニュアルは次の 2 つです。

- 英語版 User Manual(OS v2.6x、Edition J)
- 日本語版ユーザー・マニュアル(OS v1.18)

測定した実機は OS v2.62 です。2 つの版で記載が違うところは、実測で確かめています。たとえば Amp/Spkr Drive の CC 番号と、プログラムチェンジの範囲は英語版が正しいと分かりました。

## 開発
- `cc-map.js` が元データです。HTML は `<script src>` で読み込みます(file:// で動かすため、fetch は使いません)
- `npm test`: jsdom とダミーの MIDIAccess を使ったテスト(jsdom はテスト専用)
- `npm run gen`: `cc-map.js` から docs/cc-list.md を作り直す
