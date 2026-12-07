"""Generate five printable practice excerpts from the player's source data."""
import json
import sys
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, KeepTogether

payload = json.load(sys.stdin)
notes = {note['id']: note for note in payload['notes']}
swaras = ['Sa', 'komal Re', 'Re', 'komal Ga', 'Ga', 'Ma', 'tivra Ma', 'Pa', 'komal Dha', 'Dha', 'komal Ni', 'Ni']
out = Path('public/sheets/songs')
out.mkdir(parents=True, exist_ok=True)
styles = getSampleStyleSheet()
styles['Normal'].fontSize = 9
styles['Normal'].leading = 12
styles['Title'].fontSize = 20
styles['Title'].leading = 24
styles['Heading2'].fontSize = 12
styles['Heading2'].leading = 15
styles['Heading2'].spaceBefore = 8
styles['Heading2'].spaceAfter = 6
styles['Title'].textColor = colors.HexColor('#8b2e2e')

def para(text, style='Normal'):
    return Paragraph(escape(text), styles[style])

for song in payload['songs']:
    flow = [para(song['title'] + ' Harmonium Notes', 'Title'),
            para('Sargam practice excerpts - not a complete song score'), Spacer(1, 8),
            para('Reference: middle Sa = C4; transpose = 0. Durations are milliseconds at 1x playback. These phrases reproduce the website practice demo, not an independently verified transcription of the original recording.'),
            Spacer(1, 8)]
    for line in song['lines']:
        heading = para(line['label'], 'Heading2')
        rows = [['Sargam', 'Pitch', 'Laptop key', 'Duration (ms)']]
        for step in line['steps']:
            note = notes[step['noteId']]
            octave = note['midi'] // 12 - 1
            register = 'lower ' if octave < 4 else 'upper ' if octave > 4 else ''
            rows.append([register + swaras[note['midi'] % 12], note['western'] + str(octave), note['keycap'], str(step['durationMs'])])
        table = Table(rows, colWidths=[185, 80, 90, 120], repeatRows=1, hAlign='LEFT')
        table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#f3e8dc')),
            ('TEXTCOLOR', (0, 0), (-1, -1), colors.HexColor('#2a1f1a')),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, -1), 9),
            ('LEADING', (0, 0), (-1, -1), 10),
            ('TOPPADDING', (0, 0), (-1, -1), 2),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
            ('LINEBELOW', (0, 0), (-1, 0), 0.5, colors.HexColor('#8b2e2e')),
        ]))
        flow += [KeepTogether([heading, table, Spacer(1, 8)])]
    url = 'https://playharmonium.com/songs/' + song['slug']
    flow += [para('Play the matching demo: ' + url), Spacer(1, 8),
             para('Keyboard reference and notation guide: https://playharmonium.com/harmonium-notes')]
    def footer(canvas, doc):
        canvas.setFont('Helvetica', 9)
        canvas.drawString(50, 25, 'Play Harmonium | Practice excerpt | Sa = C4')
        canvas.drawRightString(A4[0] - 50, 25, str(doc.page))
    target = out / (song['slug'] + '-harmonium-notes.pdf')
    SimpleDocTemplate(str(target), pagesize=A4, rightMargin=50, leftMargin=50,
                      topMargin=40, bottomMargin=45, title=song['title'] + ' Harmonium Notes',
                      author='Play Harmonium', invariant=1).build(flow, onFirstPage=footer, onLaterPages=footer)
    print(target)
