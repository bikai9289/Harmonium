"""Generate the printable Sargam & 23-key Harmonium cheat sheet PDF."""
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import (
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

NOTE_KEYS = [
    ("Pa (low)", "G3", "White", "`", 55),
    ("Dha flat (low)", "G#3", "Black", "1", 56),
    ("Dha (low)", "A3", "White", "Q", 57),
    ("Ni flat (low)", "A#3", "Black", "2", 58),
    ("Ni (low)", "B3", "White", "W", 59),
    ("Sa", "C4", "White", "E", 60),
    ("Komal Re", "C#4", "Black", "4", 61),
    ("Re", "D4", "White", "R", 62),
    ("Komal Ga", "D#4", "Black", "5", 63),
    ("Ga", "E4", "White", "T", 64),
    ("Ma", "F4", "White", "Y", 65),
    ("Tivra Ma", "F#4", "Black", "7", 66),
    ("Pa", "G4", "White", "U", 67),
    ("Komal Dha", "G#4", "Black", "8", 68),
    ("Dha", "A4", "White", "I", 69),
    ("Komal Ni", "A#4", "Black", "9", 70),
    ("Ni", "B4", "White", "O", 71),
    ("Sa' (upper)", "C5", "White", "P", 72),
    ("Komal Re' (upper)", "C#5", "Black", "-", 73),
    ("Re' (upper)", "D5", "White", "[", 74),
    ("Komal Ga' (upper)", "D#5", "Black", "=", 75),
    ("Ga' (upper)", "E5", "White", "]", 76),
    ("Ma' (upper)", "F5", "White", "\\", 77),
]

ALANKARS = [
    ("Alankar 1 (Basic Scale)", "Sa Re Ga Ma Pa Dha Ni Sa'", "Sa' Ni Dha Pa Ma Ga Re Sa"),
    ("Alankar 2 (Double Notes)", "SaSa ReRe GaGa MaMa PaPa DhaDha NiNi Sa'Sa'", "Sa'Sa' NiNi DhaDha PaPa MaMa GaGa ReRe SaSa"),
    ("Alankar 3 (3-Note Step)", "SaReGa ReGaMa GaMaPa MaPaDha PaDhaNi DhaNiSa'", "Sa'NiDha NiDhaPa DhaPaMa PaMaGa MaGaRe GaReSa"),
    ("Alankar 4 (4-Note Step)", "SaReGaMa ReGaMaPa GaMaPaDha MaPaDhaNi PaDhaNiSa'", "Sa'NiDhaPa NiDhaPaMa DhaPaMaGa PaMaGaRe MaGaReSa"),
    ("Alankar 5 (Skip One Note)", "SaGa ReMa GaPa MaDha PaNi DhaSa'", "Sa'Dha NiPa DhaMa PaGa MaRe GaSa"),
]

THAATS = [
    ("Bilawal", "Sa Re Ga Ma Pa Dha Ni (All Shuddha / C Major)"),
    ("Kalyan", "Sa Re Ga Ma# Pa Dha Ni (Tivra Ma)"),
    ("Khamaj", "Sa Re Ga Ma Pa Dha Ni-flat (Komal Ni)"),
    ("Bhairav", "Sa Re-flat Ga Ma Pa Dha-flat Ni (Komal Re, Dha)"),
    ("Kafi", "Sa Re Ga-flat Ma Pa Dha Ni-flat (Komal Ga, Ni)"),
    ("Asavari", "Sa Re Ga-flat Ma Pa Dha-flat Ni-flat (Komal Ga, Dha, Ni)"),
]

out = Path("public/sheets")
out.mkdir(parents=True, exist_ok=True)
target = out / "harmonium-sargam-notes-cheat-sheet.pdf"

styles = getSampleStyleSheet()
styles["Normal"].fontSize = 8.5
styles["Normal"].leading = 11
styles["Title"].fontSize = 17
styles["Title"].leading = 20
styles["Title"].spaceAfter = 4
styles["Title"].textColor = colors.HexColor("#8b2e2e")
styles["Heading2"].fontSize = 11
styles["Heading2"].leading = 13.5
styles["Heading2"].textColor = colors.HexColor("#8b2e2e")
styles["Heading2"].spaceBefore = 7
styles["Heading2"].spaceAfter = 4

cell_style = styles["Normal"].clone("TableCell")
cell_style.fontSize = 7.8
cell_style.leading = 9.5


def para(text: str, style: str = "Normal"):
    return Paragraph(escape(text), styles[style])


def cell(text: str):
    return Paragraph(escape(text), cell_style)


def build_table(rows, col_widths):
    tbl = Table(rows, colWidths=col_widths, repeatRows=1, hAlign="LEFT")
    tbl.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#f3e8dc")),
                ("TEXTCOLOR", (0, 0), (-1, -1), colors.HexColor("#2a1f1a")),
                ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
                ("FONTSIZE", (0, 0), (-1, -1), 8),
                ("LEADING", (0, 0), (-1, -1), 9.5),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("TOPPADDING", (0, 0), (-1, -1), 2),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
                ("LEFTPADDING", (0, 0), (-1, -1), 4),
                ("RIGHTPADDING", (0, 0), (-1, -1), 4),
                ("LINEBELOW", (0, 0), (-1, 0), 0.7, colors.HexColor("#8b2e2e")),
                ("LINEBELOW", (0, 1), (-1, -1), 0.25, colors.HexColor("#e2d6c8")),
            ]
        )
    )
    return tbl


flow = [
    para("Harmonium Sargam Notes & Keyboard Cheat Sheet", "Title"),
    para(
        "Complete 23-key Sa Re Ga Ma to Western pitch & laptop QWERTY map, 5 daily Alankar drills, and essential Hindustani Thaats. Reference tonic: Middle Sa = C4 (Transpose = 0)."
    ),
    Spacer(1, 4),
    para("1. 23-Key Harmonium Sargam, Western & Laptop Keyboard Chart", "Heading2"),
    build_table(
        [["Sargam Note", "Western", "Key Type", "Laptop Key", "MIDI"]]
        + [[s, w, k, key, str(m)] for s, w, k, key, m in NOTE_KEYS],
        [155, 80, 80, 100, 90],
    ),
    Spacer(1, 6),
    KeepTogether(
        [
            para("2. Five Daily Alankar Practice Patterns (Bilawal Thaat)", "Heading2"),
            build_table(
                [["Pattern", "Aroha (Ascending)", "Avaroha (Descending)"]]
                + [[cell(n), cell(a), cell(d)] for n, a, d in ALANKARS],
                [115, 195, 195],
            ),
        ]
    ),
    Spacer(1, 6),
    KeepTogether(
        [
            para("3. Essential Hindustani Thaat Scale Formulas", "Heading2"),
            build_table(
                [["Thaat", "Swara Formula (Relative to Sa = C)"]]
                + [[name, cell(notes)] for name, notes in THAATS],
                [105, 400],
            ),
        ]
    ),
    Spacer(1, 6),
    para("Interactive chart: https://playharmonium.com/harmonium-notes  |  Free Web Harmonium: https://playharmonium.com/"),
]


def footer(canvas, doc):
    canvas.setFont("Helvetica", 8)
    canvas.setFillColor(colors.HexColor("#5d4a40"))
    canvas.drawString(45, 18, "Play Harmonium | Free Sargam Notes Cheat Sheet | Sa = C4")
    canvas.drawRightString(A4[0] - 45, 18, f"Page {doc.page}")


SimpleDocTemplate(
    str(target),
    pagesize=A4,
    rightMargin=45,
    leftMargin=45,
    topMargin=28,
    bottomMargin=32,
    title="Harmonium Sargam Notes & Keyboard Cheat Sheet",
    author="Play Harmonium",
    invariant=1,
).build(flow, onFirstPage=footer, onLaterPages=footer)

print(target)
