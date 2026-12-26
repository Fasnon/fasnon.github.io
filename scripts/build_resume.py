"""Build the public one-page resume from the current portfolio details."""

from pathlib import Path
from shutil import copyfile

from reportlab.lib import colors
from reportlab.lib.enums import TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "resume.pdf"
SECONDARY = ROOT / "public" / "resume" / "resume.pdf"

dark = colors.HexColor("#303D34")
green = colors.HexColor("#507257")
muted = colors.HexColor("#5E685F")

name_style = ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=22, leading=26, textColor=dark)
contact_style = ParagraphStyle("contact", fontName="Helvetica", fontSize=8.8, leading=12, textColor=muted)
section_style = ParagraphStyle("section", fontName="Helvetica-Bold", fontSize=11, leading=14, textColor=green, spaceBefore=13, spaceAfter=5)
heading_style = ParagraphStyle("heading", fontName="Helvetica-Bold", fontSize=9.5, leading=12.5, textColor=dark)
date_style = ParagraphStyle("date", fontName="Helvetica", fontSize=8.8, leading=12.5, textColor=muted, alignment=TA_RIGHT)
body_style = ParagraphStyle("body", fontName="Helvetica", fontSize=9, leading=12, textColor=dark)
small_style = ParagraphStyle("small", fontName="Helvetica", fontSize=8.7, leading=11.5, textColor=dark)

story = [
    Paragraph("Tan Kai Xun Dave", name_style),
    Paragraph("Singapore  |  +65 9679 7951  |  davetankx@gmail.com  |  linkedin.com/in/tan-kai-xun-dave  |  github.com/Fasnon", contact_style),
    Spacer(1, 5),
    HRFlowable(width="100%", thickness=1.2, color=green),
]


def section(title):
    story.append(Paragraph(title.upper(), section_style))


def heading(title, date):
    row = Table([[Paragraph(title, heading_style), Paragraph(date, date_style)]], colWidths=[118 * mm, 55 * mm])
    row.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 2),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
    ]))
    story.append(row)


def line(text, small=False):
    story.append(Paragraph(text, small_style if small else body_style))


def bullet(text):
    line("- " + text)


section("Education")
heading("National University of Singapore | BComp in Computer Science", "2026 - present")
line("NUS Merit Scholarship; NUS College")
heading("NUS High School of Mathematics and Science | Diploma with High Distinction", "2018 - 2023")
line("CAP 4.9/5.0. Majors: Chemistry (Honours), Mathematics (Honours), Computer Science and Physics. Mathematics Interest Group ExCo.", small=True)
line("Gold - Singapore Chemistry Olympiad; Silver - Singapore Mathematical Olympiad.", small=True)

section("Experience")
heading("Research Engineer | Pragnition Labs", "Apr 2026 - present")
bullet("Building agentic solutions across healthcare, financial services and education.")
bullet("Presented a healthcare AI solution to Mr Ong Ye Kung at NCS Impact 2026.")
heading("Cyber Operator, Cyber Threat Intelligence | Digital and Intelligence Service", "Apr 2024 - Apr 2026")
bullet("Assessed cyber threats and produced daily intelligence reports for dissemination.")
bullet("Improved intelligence data pipelines for faster, more accurate and deeper indicator triage; identified AI optimisation opportunities.")
bullet("Awarded Best in Knowledge and Top Trainee in the Cyber Defence Operator Course.")
heading("Project Intern, Data & Analytics Enablement | Temasek Holdings", "Oct 2023 - Mar 2024")
bullet("Developed a process discovery framework and web frontend on production databases.")
bullet("Optimised automated workflows, reducing runtime and memory usage by 70%; improved service account migration.")
bullet("Prepared technical documentation and product showcases for key stakeholders.")
heading("Research Attachment, C4NGP | National University of Singapore", "Jun - Dec 2021")
bullet("Modelled robust berth allocation and quay crane scheduling with linear programming.")

section("Selected Projects")
heading("Singapore Informatics League | Full-stack developer", "2025 - present")
bullet("Built UI, live scoreboard and registration flows; inaugural event served 620 players across 150 teams and 14,788 submissions.")
heading("FiggleSpeak | AI pronunciation feedback", "2024")
bullet("Integrated live-audio AI inference with backend APIs and Docker-based cloud infrastructure.")
heading("NUS High Tours | Vue, Firebase", "2022 - 2023")
bullet("Built real-time booking and authentication for an open house app used by more than 3,000 visitors.")
heading("Capture-the-Flag challenges | Cybersecurity", "2022 - present")
bullet("Solved AI/ML, reverse engineering, cryptography and web exploitation challenges; published technical write-ups.")

section("Additional")
line("<b>CTFs:</b> 1st BlahajCTF 2023; 2nd Lag n Crash 2024; 3rd Cyberthon 2023.", small=True)
line("<b>Technical:</b> Python, Java, SQL, JavaScript, Vue, React, Firebase, Docker, SageMath, Ghidra, data analysis, machine learning and cybersecurity.", small=True)

doc = SimpleDocTemplate(
    str(OUTPUT), pagesize=A4, rightMargin=18 * mm, leftMargin=18 * mm,
    topMargin=13 * mm, bottomMargin=12 * mm,
    title="Tan Kai Xun Dave - Resume", author="Tan Kai Xun Dave",
)
doc.build(story)
copyfile(OUTPUT, SECONDARY)
print(OUTPUT)
