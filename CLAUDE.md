# Nord Electro 6 Web MIDI ラボ

Web MIDI API で Nord Electro 6 を操作・観測する実験用ツール。実機での実測結果を反映しながら改良する。

## ファイル
- `nord-electro6-web-midi.html` — 単一ページの UI（外部ライブラリなし）
- `cc-map.js` — CC 表と名前表（マニュアル p.29）、実測 `MEASURED`、仮説 `HYPOTHESES`。HTML から `<script src="cc-map.js">` で読み込む
- `measurements/` — 実測の生データ（CSV と条件メモ）。置き方は measurements/README.md
- `tests/` — jsdom + ダミー MIDIAccess のテスト（`npm test`）。jsdom はテスト専用
- `nord-electro6-midi-cc.xlsx` — CC リスト（p.29）、PC/バンク（p.24）、MIDI 設定メモ、実測 TODO
- マニュアル（日本語 PDF、本文は OS v1.18 版）: https://www.nordkeyboards.jp/wp-content/uploads/2023/10/Nord-Electro-6_User-Manual_v1.19_JP.pdf

## 進め方のルール
1. 情報を 3 つに区別して書く: 「マニュアル記載（ページ番号付き）」「実測」「仮説」。仮説を事実のように UI やスプレッドシートに書かない。
2. 実測値を反映するときは、日付と測定条件（OS バージョン、モデル、チャンネル）を残す。
3. HTML は file:// で開いて動くこと。外部ライブラリなし。fetch でローカルの JSON を読まない（file:// では読めない）。CC 表は `cc-map.js` に分け、`<script src>` で読み込む。
4. UI の文言は日本語。
5. xlsx は既存の数式を壊さない。黄色 + 青文字のセルが入力欄。フォントは Arial。
6. 小さな変更ごとに git commit する。
7. ユーザーは実機を操作できる環境にしか手元にいない。実機での確認が必要な点はユーザーに確認を依頼する。MIDIAccess のダミーを使った自動テストは構わない。

## xlsx の構造メモ
- シート: 使い方 / CCリスト / PC_バンク / MIDI設定 / 実測TODO
- 入力欄（黄色 + 青文字）: 使い方!B8, B9, B12、CCリスト!I5:I86（実測メモ）、実測TODO!D4:E12
- CCリストの D・F 列、使い方!B13・B16:B27 は数式

## 実測を反映する手順
1. 受け取った CSV / メモを `measurements/YYYY-MM-DD_内容.csv`（と同名の `.md`）として保存し、コミットする。
2. `cc-map.js` の `MEASURED` の末尾に 1 件ずつ追記する（日付・OS・モデル・ch・操作・source 必須）。古い測定は消さない。
3. 関係する `HYPOTHESES` の status を更新する（実測で支持 / 否定）。
4. xlsx は CCリスト!I 列と 実測TODO!D:E 列だけに、`uv run --with openpyxl python tools/xlsx_set.py "シート!セル=文" …` で書く（入力欄以外・既存値の上書き・数式や書式の変化を検出して止まる）。書式: `[日付 / OS / モデル / chN] 実測: …（measurements/…）`。書いたあと数式セルが残っていることを確認する。
5. `npm test` を通してからコミットする。
