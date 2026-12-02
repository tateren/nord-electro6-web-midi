# Nord Electro 6 Web MIDI ラボ

Web MIDI API で Nord Electro 6 を操作・観測する実験用ツール。実機での実測結果を反映しながら改良する。

## ファイル
- `nord-electro6-web-midi.html` — 単一ページの UI（外部ライブラリなし）
- `cc-map.js` — **唯一の元データ**。出典 `SOURCES`、CC 表 `GROUPS` / `NAMES`、PC 表 `PC_TYPES`、版の食い違い `MANUAL_DIFFS`、実測 `MEASURED`、仮説 `HYPOTHESES`。HTML から `<script src="cc-map.js">` で読み込む
- `docs/cc-list.md` — `cc-map.js` から生成する CC 一覧（`npm run gen`）。直接編集しない
- `docs/manual-notes.md` — マニュアル記載のメモ（EN / JP 対照、ページ番号付き）
- `TODO.md` — 実機で確かめることのチェックリスト
- `measurements/` — 実測の生データ（CSV と条件メモ）。置き方は measurements/README.md
- `tests/` — jsdom + ダミー MIDIAccess のテスト（`npm test`）。jsdom はテスト専用

## 出典（マニュアル）
- EN: 英語版 User Manual、OS v2.6x、Edition J — https://assets.nordkeyboards.com/media/documents/9TIwqOJC/Nord%20Electro%206%20English%20User%20Manual%20v2.6x%20Edition%20J.pdf
- JP: 日本語版ユーザー・マニュアル、OS v1.18（PDF 名は v1.19）— https://www.nordkeyboards.jp/wp-content/uploads/2023/10/Nord-Electro-6_User-Manual_v1.19_JP.pdf
- 実機は OS v2.62（Electro 6D 73）。EN が実機に近い。ページは「EN p.33 / JP p.29」のように版を付けて書く（PDF のページ番号）。
- EN の PDF は 13 MB あり、WebFetch では読めない。curl でスクラッチパッドに落とし、`uv run --with pypdf` でテキストを取り出す。

## 進め方のルール
1. 情報を 3 つに区別して書く: 「マニュアル記載（版とページ番号付き）」「実測」「仮説」。仮説を事実のように UI やドキュメントに書かない。版によって記載が違うものは `MANUAL_DIFFS` に両方を書き、実測で決める。
2. 実測値を反映するときは、日付と測定条件（OS バージョン、モデル、チャンネル）を残す。
3. HTML は file:// で開いて動くこと。外部ライブラリなし。fetch でローカルの JSON を読まない（file:// では読めない）。CC 表は `cc-map.js` に分け、`<script src>` で読み込む。
4. UI の文言は日本語。
5. 記録は Markdown と `cc-map.js` で行う（2026-12-03 に xlsx から移行。xlsx は git の履歴にある）。同じ情報を 2 か所に手で書かない。一覧が要るときは `cc-map.js` から生成する。
6. 小さな変更ごとに git commit する。
7. ユーザーは実機を操作できる環境にしか手元にいない。実機での確認が必要な点はユーザーに確認を依頼する。MIDIAccess のダミーを使った自動テストは構わない。

## 実測を反映する手順
1. 受け取った CSV / メモを `measurements/YYYY-MM-DD_内容.csv`（と同名の `.md`）として保存し、コミットする。
2. `cc-map.js` の `MEASURED` の末尾に追記する（日付・OS・モデル・ch・操作・source 必須）。古い測定は消さない。
3. 関係する `HYPOTHESES` の status（実測で支持 / 否定）や `MANUAL_DIFFS` の status を更新する。
4. `TODO.md` に結果の要約を書き、終わった項目にチェックを付ける。
5. `npm run gen` で docs/cc-list.md を作り直し、`npm test` を通してからコミットする。

## 公開
- GitHub: https://github.com/tateren/nord-electro6-web-midi（公開リポジトリ）
- GitHub Pages: https://tateren.github.io/nord-electro6-web-midi/（main ブランチのルートをそのまま配信。`.nojekyll` あり。`index.html` は本体 HTML へ転送するだけ）
- main にプッシュすると Pages に反映される。プッシュはユーザーに確認してから行う。
- コミットのメールはこのリポジトリのローカル設定で GitHub の noreply アドレスにしてある。個人のメールアドレスをコミットやファイルに入れない。
