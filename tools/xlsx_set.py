"""xlsx の入力欄（黄色 + 青文字）だけに値を書き込み、数式と書式が変わっていないことを確かめる。

使い方:
  uv run --with openpyxl python tools/xlsx_set.py 'CCリスト!I22=テキスト' '実測TODO!D4=テキスト' ...
既に値があるセルは上書きせず止まる（--overwrite で上書き）。
"""
import sys
import openpyxl

PATH = "nord-electro6-midi-cc.xlsx"


def snapshot(wb):
    """全セルの数式・フォント・塗りを記録（入力値の比較は除く）"""
    snap = {}
    for ws in wb:
        for row in ws.iter_rows():
            for c in row:
                v = c.value
                formula = v if isinstance(v, str) and v.startswith("=") else None
                snap[(ws.title, c.coordinate)] = (
                    formula, c.font.name, c.font.color.rgb if c.font.color else None,
                    c.fill.fgColor.rgb if c.fill.fill_type else None, c.alignment.wrap_text,
                )
    return snap


def is_input(c):
    return (c.fill.fill_type and c.fill.fgColor.rgb == "00FFFF00"
            and c.font.color is not None and c.font.color.rgb == "000000FF")


def main(args):
    overwrite = "--overwrite" in args
    items = [a for a in args if a != "--overwrite"]
    wb = openpyxl.load_workbook(PATH)
    before = snapshot(wb)
    for item in items:
        ref, _, text = item.partition("=")
        sheet, _, coord = ref.partition("!")
        c = wb[sheet][coord]
        if not is_input(c):
            sys.exit(f"{ref} は入力欄（黄色 + 青文字）ではありません。中止します")
        if c.value not in (None, "") and not overwrite:
            sys.exit(f"{ref} には既に値があります: {c.value!r}（上書きするなら --overwrite）")
        c.value = text
    wb.save(PATH)

    after = snapshot(openpyxl.load_workbook(PATH))
    diff = [k for k in before if before[k] != after.get(k)]
    if diff:
        sys.exit(f"数式または書式が変わりました: {diff[:10]}")
    # 値のあるセルだけ（空セルには元から Calibri のものがある）
    wb2 = openpyxl.load_workbook(PATH)
    fonts = {c.font.name for ws in wb2 for row in ws.iter_rows() for c in row if c.value not in (None, "")}
    if fonts != {"Arial"}:
        sys.exit(f"Arial 以外のフォントがあります: {fonts}")
    print(f"{len(items)} セルを書き込みました。数式 {sum(1 for v in after.values() if v[0])} 個と書式は変わっていません")


if __name__ == "__main__":
    main(sys.argv[1:])
