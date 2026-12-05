"""Render the project page from the published aggregate tables."""
import csv
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
with (DOCS / "data/countries.csv").open() as source:
    countries = list(csv.DictReader(source))

def bars(metric):
    rows = []
    for country in countries:
        value = float(country[metric])
        rows.append(f'<div class="barrow"><span>{escape(country["country"])}</span>'
                    f'<span class="track"><i style="width:{value}%"></i></span>'
                    f'<strong>{value:.1f}%</strong></div>')
    return ''.join(rows)

def result_row(country):
    scores = [country[key] for key in ("design_auc", "local_auc", "transfer_auc")]
    gain = float(scores[1]) - float(scores[0])
    cells = "".join(f"<td>{score}</td>" for score in scores)
    return (f'<tr><th scope="row">{escape(country["country"])}</th>{cells}'
            f'<td class="{"positive" if gain > 0 else "negative"}">{gain:+.4f}</td></tr>')

page = (ROOT / "scripts/page.html").read_text()
for token, value in {
    "@SELECTION@": bars("selection_pct"),
    "@COMPLETION@": bars("completion_among_selected_pct"),
    "@RESULTS@": "".join(map(result_row, countries)),
    "@CITATION@": escape((DOCS / "citation.bib").read_text().strip()),
}.items():
    page = page.replace(token, value)
(DOCS / "index.html").write_text(page)
