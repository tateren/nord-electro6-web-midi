# マニュアルの記載メモ

このファイルには**マニュアル記載**だけを書きます。実測は `cc-map.js` の `MEASURED` と `measurements/`、推測は `cc-map.js` の `HYPOTHESES` に書きます。

## 出典
ページ番号は、どちらの版も PDF のページ番号です(印刷されたページ番号と同じ)。

| 略号 | マニュアル | 対象 OS | 版 |
|---|---|---|---|
| EN | [Nord Electro 6 English User Manual](https://assets.nordkeyboards.com/media/documents/9TIwqOJC/Nord%20Electro%206%20English%20User%20Manual%20v2.6x%20Edition%20J.pdf) | v2.6x | Edition J(EN p.1。Edition の意味は記載なし) |
| JP | [Nord Electro 6 ユーザー・マニュアル 日本語版](https://www.nordkeyboards.jp/wp-content/uploads/2023/10/Nord-Electro-6_User-Manual_v1.19_JP.pdf) | v1.18 | 記載なし(PDF のファイル名は v1.19) |

実機の OS は v2.62(2026-12-03 にユーザーが確認)なので、EN のほうが実機に近い版です。

## CC 表(EN p.33 / JP p.29)
- 一覧は [cc-list.md](cc-list.md) を見てください(`cc-map.js` から生成)。
- 両版の 83 行を比べると、違うのは **Amp/Spkr Drive** だけです(EN: CC117、JP: CC101)。
- どちらの版の CC 表も、載っているのはパラメーター名と CC 番号の対応だけです。値の範囲、ON/OFF の閾値、モデルや Type の値との対応は載っていません。
- Bank Select 行に印字された 0 / 6 / 3 / 4 は、PC の表(EN p.26 / JP p.24)の MSB 値と一致します。MSB の値だと読むのは解釈で、`HYPOTHESES` の bank-select-msb にあたります。

## プログラムチェンジ / バンク・セレクト(EN p.26 / JP p.24)

| 種別 | Bank MSB(CC0) | Bank LSB(CC32)EN / JP | PC EN / JP |
|---|---|---|---|
| プログラム | 0 | 0〜3 / 0〜25 | 0〜127 / 0〜15 |
| ピアノ | 3 | 0〜5 / 0〜5 | 0〜X / 0〜X |
| サンプル | 4 | 0〜X / 0〜X | 0〜49 / 0〜49 |
| ライブ | 6 | 0 / 0〜1 | 0〜7 / 0〜3 |

- X は、メモリ内のピアノ数 / サンプル数によって決まります(両版)。
- EN p.26: LSB 1 つで 8 バンクを指します。LSB 0 なら、PC 0〜15 がバンク A、16〜31 がバンク B、… バンク H まで続きます。LSB 1 ではバンク I〜P を指します。
- プログラムは A〜Z の 26 バンクで、1 バンクは 16 プログラム(4 ページ × 4、表示番号 11〜44)。バンク内での PC と 11〜44 の並び順は、どちらの版にも書かれていません。
- ライブ・プログラムは 8 個です(A:1〜4、B:1〜4。EN p.9)。
- JP p.24 には、「バンク・セレクトを含まない PC は、現在選択中のプログラムまたはライブ・バンクに適用される」とあります。EN p.26 には、この文がありません。
- 本機でプログラム・ライブ・ピアノ・サンプルをロードすると、グローバル・チャンネルに PC が送信されます(EN p.26 / JP p.24)。

## MIDI の設定と仕様

| 項目 | 内容 | 出典 |
|---|---|---|
| グローバル・チャンネル | 1〜16 / Off、デフォルト 1。キーボード・ペダル・パネル操作の送受信に使う | EN p.30 / JP p.27 |
| External KBD チャンネル | 1〜16 / Off、デフォルト 16 | EN p.30 / JP p.27 |
| CC の送受信 | Off / Send / Receive / Send & Receive、デフォルト Send & Receive | EN p.30 / JP p.27 |
| PC の送受信 | Off / Send / Receive / Send & Receive、デフォルト Send & Receive | EN p.30 / JP p.27 |
| ローカル・コントロール | On / Off。電源を入れると必ず On に戻る | EN p.30 / JP p.26–27 |
| パネル操作の MIDI 化 | ほとんどのノブとボタンが CC として送受信される | EN p.26 / JP p.24 |
| ペダル | コントロール・ペダルは CC11、サスティン・ペダルは CC64 で送受信 | EN p.25 / JP p.23 |
| USB と 5 ピン MIDI | 同時に使え、切り替えは不要 | EN p.32 / JP p.28 |
| パニック | Shift + Reverb On。オール・ノート・オフを発生させ、受信した CC をリセットする | EN p.26 / JP p.24 |
| MIDI Out Velocity Curve | Heavy(デフォルト)/ Medium / Light。JP には記載なし | EN p.30 |
| MIDI Out Velocity Legacy | Off(デフォルト)/ On。On にすると、前の OS(v2.5x)のベロシティ・カーブを使う。JP には記載なし | EN p.30 |
| マニュアル・オルガン | オンの間は、ドローバーの実際の位置が使われる。CC での操作との関係は記載なし | EN p.11 / JP p.13 |

## ドローバー(EN p.11)
- 61 鍵と 73 鍵の D モデルは、機械式のドローバーです。HP 73 は LED 表示のデジタル・ドローバーです(EN p.6)。
- プログラムを読み込んだ直後は、物理ドローバーの位置と記憶されている値が、たいてい一致しません。ドローバーを動かすと、その位置の値に変わります。
