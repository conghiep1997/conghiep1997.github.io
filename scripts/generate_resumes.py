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
    story = []
    add_paragraph(story, common["name"], styles["name"])
    add_paragraph(story, variant["title"], styles["headline"])
    add_paragraph(story, f"{common['location']} | {common['email']}", styles["body"])
    links = ' | '.join(f'<link href={quoteattr(link["url"])} color="#242424">{escape(link["url"].replace("https://", "").rstrip("/"))}</link>' for link in common["links"])
    story.append(Paragraph(links, styles["body"]))

    def heading(title):
        story.append(Spacer(1, 2 * mm))
        add_paragraph(story, title, styles["section"])

    heading("Professional Summary")
    add_paragraph(story, variant["summary"], styles["body"])

    heading("Experience")
    for job in [common["splus"], experience]:
        add_paragraph(story, f"{job['title']} | {job['company']} | {job['period']}", styles["role"])
        for bullet in job["bullets"]:
            add_paragraph(story, "- " + bullet["en"], styles["body"])

    heading("Technical Skills")
    add_paragraph(story, ", ".join(variant["skills"]), styles["body"])

    heading("Selected Personal Projects (AI-assisted)")
    for project in common["selectedProjects"]:
        link = f'<link href={quoteattr(project["source"])} color="#242424"><b>{escape(project["name"])}</b></link>'
        site = f' | <link href={quoteattr(project["site"])} color="#242424">Live website</link>' if project.get("site") else ""
        story.append(Paragraph(f'{link}: {escape(plain_text(project["en"]))}{site}', styles["body"]))

    heading("Education & Languages")
    add_paragraph(story, common["education"], styles["body"])
    add_paragraph(story, common["languages"]["en"], styles["body"])

    def draw_footer(canvas, document):
        canvas.saveState()
        canvas.setFont("Helvetica", 8)
        canvas.setFillColor(colors.HexColor("#555555"))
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
        subject="Software engineering resume",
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
            fontSize=22, leading=25, alignment=TA_LEFT, textColor=colors.HexColor("#151515"),
            spaceAfter=3,
        ),
        "headline": ParagraphStyle(
            "ResumeHeadline", parent=base_styles["Normal"], fontName="Helvetica",
            fontSize=12, leading=15, textColor=colors.HexColor("#202020"), spaceAfter=8,
        ),
        "role": ParagraphStyle(
            "ResumeRole", parent=base_styles["BodyText"], fontName="Helvetica-Bold",
            fontSize=10, leading=13, textColor=colors.HexColor("#151515"),
            spaceBefore=4, spaceAfter=3,
        ),
        "section": ParagraphStyle(
            "ResumeSection", parent=base_styles["Heading2"], fontName="Helvetica-Bold",
            fontSize=11, leading=14, textColor=colors.HexColor("#151515"),
            spaceBefore=4, spaceAfter=5,
        ),
        "body": ParagraphStyle(
            "ResumeBody", parent=base_styles["BodyText"], fontName="Helvetica",
            fontSize=10, leading=13, textColor=colors.HexColor("#242424"), spaceAfter=3,
        ),
    }
    build_resume("backend", "backend-software-engineer.pdf", source, source["variants"]["backend"], styles)
    build_resume("ai-ready", "ai-ready-software-engineer.pdf", source, source["variants"]["aiReady"], styles)
    # Preserve older inbound download URLs without serving stale personal data.
    # The original source remains in Git history.
    shutil.copyfile(OUTPUT / "backend-software-engineer.pdf", OUTPUT / "Nguyen_Cong_Hiep_CV_Black.pdf")


if __name__ == "__main__":
    main()
