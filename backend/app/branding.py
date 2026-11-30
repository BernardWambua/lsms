"""LSMS brand colours and the logo mark for generated PDF and Excel documents.

Matches the web app's theme (frontend/src/brand/theme.js): Slate Blue for headings and table headers,
Teal for the mark's last bar, Cool Gray for row bands.
"""

PRIMARY = '#1D4ED8'
SECONDARY = '#0D9488'
INK = '#0F172A'
MUTED = '#475569'
BORDER = '#CBD5E1'
BAND = '#F1F5F9'

# For openpyxl, which wants hex without the '#'.
XLSX_HEADER_FILL = PRIMARY.lstrip('#')


def draw_mark(canvas, x, y, size):
    """Draw the LSMS mark (three rising bars) with its bottom-left corner at (x, y), `size` points square."""
    from reportlab.lib import colors

    unit = size / 40  # the mark is drawn on a 40 x 40 grid, as in frontend/public/brand/lsms-mark.svg
    bars = ((4, 22, 14, PRIMARY, 0.4), (16, 14, 22, PRIMARY, 1), (28, 4, 32, SECONDARY, 1))
    canvas.saveState()
    for left, top, height, colour, alpha in bars:
        canvas.setFillColor(colors.HexColor(colour), alpha=alpha)
        canvas.roundRect(x + left * unit, y + (40 - top - height) * unit, 8 * unit, height * unit, 2 * unit, stroke=0, fill=1)
    canvas.restoreState()


def draw_footer_brand(canvas, page_width, margin, y):
    """A thin rule above the footer and a small 'Prepared with LSMS' mark centred under it."""
    from reportlab.lib import colors

    canvas.saveState()
    canvas.setStrokeColor(colors.HexColor(BORDER))
    canvas.setLineWidth(0.5)
    canvas.line(margin, y + 9, page_width - margin, y + 9)
    label = 'Prepared with LSMS'
    canvas.setFont('Helvetica', 7.5)
    text_width = canvas.stringWidth(label, 'Helvetica', 7.5)
    mark = 8
    left = (page_width - (mark + 3 + text_width)) / 2
    draw_mark(canvas, left, y - 1.5, mark)
    canvas.setFillColor(colors.HexColor(MUTED))
    canvas.drawString(left + mark + 3, y, label)
    canvas.restoreState()
