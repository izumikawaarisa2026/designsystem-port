"""spec/ の配布用ファイルを作る。
使い方: python3 spec/build_spec.py
  - DesignSystemPort_サイト仕様書.md  → DesignSystemPort_サイト仕様書.docx(Word)
  - sidebar-nav.jsx と各ページのLEAD → DesignSystemPort_ページURL一覧.xlsx(Excel)
必要なもの: pip3 install python-docx openpyxl
"""
import os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
sys.path.insert(0, os.path.join(ROOT, "preview-build"))

BASE = "https://izumikawaarisa2026.github.io/designsystem-port/"
FONT = "Noto Sans JP"


# ---------- Word(仕様書) ----------
def build_docx():
    from docx import Document
    from docx.shared import Pt, RGBColor
    from docx.oxml.ns import qn

    src = open(os.path.join(HERE, "DesignSystemPort_サイト仕様書.md"), encoding="utf8").read().splitlines()
    doc = Document()
    for name in ("Normal", "Heading 1", "Heading 2", "List Bullet", "List Number"):
        st = doc.styles[name]
        st.font.name = FONT
        st.element.rPr.rFonts.set(qn("w:eastAsia"), FONT)
    doc.styles["Normal"].font.size = Pt(10.5)
    for name in ("Heading 1", "Heading 2"):
        doc.styles[name].font.color.rgb = RGBColor(0x17, 0x1B, 0x36)

    def add_runs(p, text):
        # `code` と URL をそのまま、**太字** だけ反映
        for part in re.split(r"(`[^`]+`)", text):
            if part.startswith("`") and part.endswith("`"):
                r = p.add_run(part[1:-1])
                r.font.name = "Courier New"
            else:
                p.add_run(part)

    i = 0
    while i < len(src):
        line = src[i]
        if line.startswith("# "):
            doc.add_heading(line[2:], level=1)
        elif line.startswith("## "):
            doc.add_heading(line[3:], level=2)
        elif line.startswith("| "):
            rows = []
            while i < len(src) and src[i].startswith("|"):
                cells = [c.strip() for c in src[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r"-+", c) for c in cells):
                    rows.append(cells)
                i += 1
            t = doc.add_table(rows=len(rows), cols=len(rows[0]))
            t.style = "Table Grid"
            for r, cells in enumerate(rows):
                for c, val in enumerate(cells):
                    cell = t.cell(r, c)
                    cell.text = ""
                    add_runs(cell.paragraphs[0], val)
                    if r == 0:
                        for run in cell.paragraphs[0].runs:
                            run.bold = True
            doc.add_paragraph()
            continue
        elif line.startswith("- "):
            add_runs(doc.add_paragraph(style="List Bullet"), line[2:])
        elif re.match(r"\d+\. ", line):
            add_runs(doc.add_paragraph(style="List Number"), re.sub(r"^\d+\. ", "", line))
        elif line.strip():
            add_runs(doc.add_paragraph(), line)
        i += 1
    out = os.path.join(HERE, "DesignSystemPort_サイト仕様書.docx")
    doc.save(out)
    return out


# ---------- Excel(ページURL一覧) ----------
def build_xlsx():
    from openpyxl import Workbook
    from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
    from gen_tag_index import nav_items
    from gen_page_index import build_index

    src_dir = os.path.join(ROOT, "requestDetails")
    idx = build_index(src_dir)
    items = nav_items(open(os.path.join(src_dir, "sidebar-nav.jsx"), encoding="utf8").read())
    layer = {"思想レイヤー": "思想", "Foundation": "トークン/ファウンデーション",
             "Interaction": "トークン/ファウンデーション", "Sitemap": "横断ビュー"}
    rows = [("トップ", "—", "トップページ", "サイトの思想・読み方・注意点・運用ルール", "/", BASE, BASE + "pages/")]
    for g, label, path, built in items:
        if built:
            rows.append((layer.get(g, "コンポーネント"), g, label, idx[path]["lead"], path,
                         BASE + "#" + path, BASE + "pages" + path + "/"))

    wb = Workbook()
    ws = wb.active
    ws.title = "ページURL一覧"
    F = "Arial"
    ws["A1"] = "DesignSystem Port ページURL一覧"
    ws["A1"].font = Font(name=F, size=14, bold=True, color="171B36")
    ws["A2"] = (f"全{len(rows)}ページ(トップを含む)。並びはサイドバーの順。"
                "通常版=閲覧用、静的版=JavaScriptなしで本文が読める版。spec/build_spec.py で作り直せる")
    ws["A2"].font = Font(name=F, size=10, color="565D8A")
    thin = Side(style="thin", color="E1E3F0")
    hdr = ["No", "レイヤー", "サイドバーのグループ", "ページ名", "概要", "パス", "通常版URL", "静的版URL"]
    for c, h in enumerate(hdr, 1):
        cell = ws.cell(row=4, column=c, value=h)
        cell.font = Font(name=F, bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor="2C5578")
    for n, r in enumerate(rows, 1):
        for c, v in enumerate([n, *r], 1):
            cell = ws.cell(row=4 + n, column=c, value=v)
            cell.font = Font(name=F, size=10, color="2E3457")
            cell.alignment = Alignment(vertical="top", wrap_text=(c == 5))
            cell.border = Border(bottom=thin)
            if c in (7, 8):
                cell.hyperlink = v
                cell.font = Font(name=F, size=10, color="3A4FCF", underline="single")
    for col, w in zip("ABCDEFGH", [5, 22, 16, 30, 60, 40, 62, 66]):
        ws.column_dimensions[col].width = w
    ws.freeze_panes = "D5"
    ws.auto_filter.ref = f"A4:H{4 + len(rows)}"
    out = os.path.join(HERE, "DesignSystemPort_ページURL一覧.xlsx")
    wb.save(out)
    return out, len(rows)


if __name__ == "__main__":
    print(build_docx())
    print(*build_xlsx())
