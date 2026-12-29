from __future__ import annotations

import json
import shutil
from pathlib import Path
from xml.sax.saxutils import escape, quoteattr

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "src" / "data" / "resumes.json"
OUTPUT = ROOT / "public" / "resume"


def plain_text(value: str) -> str:
    replacements = {
        "—": "-",
        "–": "-",
        "·": "|",
        "’": "'",
        "“": '"',
        "”": '"',
        "…": "...",
    }
    for source, target in replacements.items():
        value = value.replace(source, target)
    return value


def add_paragraph(story: list, value: str, style: ParagraphStyle) -> None:
    story.append(Paragraph(escape(plain_text(value)), style))


def build_resume(variant_key: str, filename: str, source: dict, variant: dict, styles: dict) -> None:
    common = source["common"]
    experience = common["experience"]
    personal_project = common["personalProject"]
    story = []
    add_paragraph(story, common["name"], styles["name"])
    add_paragraph(story, variant["title"], styles["headline"])
    add_paragraph(story, f"{common['location']} | {common['email']}", styles["body"])
    add_paragraph(story, common["sourceNote"], styles["draft"])

    for heading, paragraphs in [
        ("Professional Summary", [variant["summary"]]),
        (
            "Experience",
            [
                f"{common['splus']['title']} | {common['splus']['company']}",
                common["splus"]["period"],
                common["splus"]["summary"],
                f"{experience['title']} | {experience['company']}",
                experience["period"],
                experience["summary"],
                experience["project"],
                experience["projectDetails"],
                f"Technologies: {experience['technology']}",
            ],
        ),
        ("Technical Skills", [", ".join(variant["skills"])]),
        ("Education", [common["education"]]),
        ("Personal Project (AI-assisted)", [f"{personal_project['name']} | {personal_project['summary']}"]),
    ]:
        story.append(Spacer(1, 3 * mm))
        add_paragraph(story, heading, styles["section"])
        for paragraph in paragraphs:
            add_paragraph(story, paragraph, styles["body"])

    for label, url in [("Source", personal_project["source"]), ("Website", personal_project["site"])]:
        story.append(Paragraph(f'{label}: <link href={quoteattr(url)} color="#27656c">{escape(url)}</link>', styles["body"]))

    def draw_footer(canvas, document):
        canvas.saveState()
        canvas.setFont("Helvetica", 8)
        canvas.setFillColor(colors.HexColor("#536568"))
        canvas.drawString(16 * mm, 9 * mm, f"{variant_key} resume | Source: supplied CV and confirmed education")
        canvas.drawRightString(194 * mm, 9 * mm, str(document.page))
        canvas.restoreState()

    path = OUTPUT / filename
    document = SimpleDocTemplate(
        str(path),
        pagesize=A4,
        rightMargin=16 * mm,
        leftMargin=16 * mm,
        topMargin=15 * mm,
        bottomMargin=16 * mm,
        title=variant["title"],
        author=common["name"],
        subject="ATS-friendly resume generated from verified profile data",
    )
    document.build(story, onFirstPage=draw_footer, onLaterPages=draw_footer)
    print(path)


def main() -> None:
    with SOURCE.open(encoding="utf-8") as handle:
        source = json.load(handle)
    OUTPUT.mkdir(parents=True, exist_ok=True)

    base_styles = getSampleStyleSheet()
    styles = {
        "name": ParagraphStyle(
            "ResumeName", parent=base_styles["Title"], fontName="Helvetica-Bold",
            fontSize=22, leading=25, alignment=TA_LEFT, textColor=colors.HexColor("#183033"),
            spaceAfter=3,
        ),
        "headline": ParagraphStyle(
            "ResumeHeadline", parent=base_styles["Normal"], fontName="Helvetica",
            fontSize=12, leading=15, textColor=colors.HexColor("#27656c"), spaceAfter=8,
        ),
        "draft": ParagraphStyle(
            "ResumeDraft", parent=base_styles["Normal"], fontName="Helvetica",
            fontSize=8.5, leading=11, textColor=colors.HexColor("#536568"),
            borderColor=colors.HexColor("#aa5427"), borderWidth=0.6,
            borderPadding=6, spaceAfter=6,
        ),
        "section": ParagraphStyle(
            "ResumeSection", parent=base_styles["Heading2"], fontName="Helvetica-Bold",
            fontSize=11, leading=14, textColor=colors.HexColor("#183033"),
            spaceBefore=4, spaceAfter=5,
        ),
        "body": ParagraphStyle(
            "ResumeBody", parent=base_styles["BodyText"], fontName="Helvetica",
            fontSize=9.5, leading=13, textColor=colors.HexColor("#263c3e"), spaceAfter=5,
        ),
    }
    build_resume("backend", "backend-software-engineer.pdf", source, source["variants"]["backend"], styles)
    build_resume("ai-ready", "ai-ready-software-engineer.pdf", source, source["variants"]["aiReady"], styles)
    # Preserve older inbound download URLs without serving stale personal data.
    # The original source remains in Git history.
    shutil.copyfile(OUTPUT / "backend-software-engineer.pdf", OUTPUT / "Nguyen_Cong_Hiep_CV_Black.pdf")


if __name__ == "__main__":
    main()
