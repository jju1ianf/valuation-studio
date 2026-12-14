#!/usr/bin/env python3
"""
Extracts damodaran-investment-valuation-schedule.xlsx into a deterministic,
versioned JSON curriculum file (src/curriculum/workbookData.json).
Preserves exact formulas, dates, reading modes, revisit flags, hyperlink targets,
separate week-assigned vs chapter-related lecture relationships, and all notes.
"""

import datetime
import json
import re
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
XLSX_PATH = ROOT / "source" / "damodaran-investment-valuation-schedule.xlsx"
OUT_PATH = ROOT / "src" / "curriculum" / "workbookData.json"

NS_MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
NS_REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
NS_PKG_REL = "http://schemas.openxmlformats.org/package/2006/relationships"


def excel_serial_to_iso(serial_str: str) -> str:
    base = datetime.date(1899, 12, 30)
    return (base + datetime.timedelta(days=int(float(serial_str)))).isoformat()


def read_workbook(path: Path):
    with zipfile.ZipFile(path) as z:
        wb = ET.fromstring(z.read("xl/workbook.xml"))
        wb_rels = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
        rel_map = {
            r.attrib["Id"]: r.attrib["Target"]
            for r in wb_rels.findall(f"{{{NS_PKG_REL}}}Relationship")
        }

        shared_strings = []
        if "xl/sharedStrings.xml" in z.namelist():
            ss = ET.fromstring(z.read("xl/sharedStrings.xml"))
            for si in ss.findall(f"{{{NS_MAIN}}}si"):
                shared_strings.append(
                    "".join(t.text or "" for t in si.iter(f"{{{NS_MAIN}}}t"))
                )

        sheets = {}
        for sheet in wb.findall(f".//{{{NS_MAIN}}}sheet"):
            name = sheet.attrib["name"]
            rid = sheet.attrib[f"{{{NS_REL}}}id"]
            raw_t = rel_map[rid].lstrip("/")
            target = raw_t if raw_t.startswith("xl/") else "xl/" + raw_t
            rels_path = target.replace("worksheets/", "worksheets/_rels/") + ".rels"
            s_rels = {}
            if rels_path in z.namelist():
                sr = ET.fromstring(z.read(rels_path))
                for r in sr.findall(f"{{{NS_PKG_REL}}}Relationship"):
                    s_rels[r.attrib["Id"]] = r.attrib["Target"]

            root = ET.fromstring(z.read(target))
            hyperlinks = {}
            for hl in root.findall(f".//{{{NS_MAIN}}}hyperlink"):
                ref = hl.attrib.get("ref")
                hl_rid = hl.attrib.get(f"{{{NS_REL}}}id")
                hyperlinks[ref] = s_rels.get(hl_rid, hl.attrib.get("location", ""))

            rows = {}
            for row in root.findall(f".//{{{NS_MAIN}}}row"):
                rnum = int(row.attrib["r"])
                cells = {}
                for c in row.findall(f"{{{NS_MAIN}}}c"):
                    ref = c.attrib["r"]
                    col = re.match(r"([A-Z]+)", ref).group(1)
                    t = c.attrib.get("t")
                    f_el = c.find(f"{{{NS_MAIN}}}f")
                    v_el = c.find(f"{{{NS_MAIN}}}v")
                    is_el = c.find(f"{{{NS_MAIN}}}is")
                    val = None
                    if t == "s" and v_el is not None:
                        val = shared_strings[int(v_el.text)]
                    elif t == "inlineStr" and is_el is not None:
                        val = "".join(x.text or "" for x in is_el.iter(f"{{{NS_MAIN}}}t"))
                    elif v_el is not None:
                        val = v_el.text
                    cells[col] = {
                        "ref": ref,
                        "v": val,
                        "f": f_el.text if (f_el is not None and f_el.text) else None,
                        "url": hyperlinks.get(ref),
                    }
                rows[rnum] = cells
            sheets[name] = rows
        return sheets


def parse_week_assigned_lectures(label: str):
    """Parse Schedule column F into structured visit records."""
    text = (label or "").strip()
    if not text or text.lower().startswith("none"):
        return []

    # Handle explicit structured cases from workbook faithfully
    # Example: "Sessions 2 and 3 (real options overview), 22"
    if "2 and 3 (real options overview)" in text:
        return [
            {"lectureId": "S2", "purpose": "Real options overview", "isReview": True},
            {"lectureId": "S3", "purpose": "Real options overview", "isReview": True},
            {"lectureId": "S22", "purpose": "Primary assigned viewing", "isReview": False},
        ]

    cleaned = re.sub(r"^Sessions?\s+", "", text, flags=re.IGNORECASE)
    parts = [p.strip() for p in cleaned.split(",") if p.strip()]
    visits = []
    for part in parts:
        m = re.match(r"^(\d+)(?:\s*\((.+)\))?$", part)
        if not m:
            raise ValueError(f"Unexpected assigned lecture token: {part!r} in {label!r}")
        num = int(m.group(1))
        note = m.group(2).strip() if m.group(2) else None
        is_review = bool(note and "review" in note.lower())
        purpose = (
            note[0].upper() + note[1:]
            if note
            else "Primary assigned viewing"
        )
        visits.append(
            {
                "lectureId": f"S{num}",
                "purpose": purpose,
                "isReview": is_review,
            }
        )
    return visits


def parse_chapter_related_lectures(label: str):
    """Parse Chapters column G into canonical lecture IDs."""
    text = (label or "").strip()
    if not text or text.lower() == "none":
        return []
    ids = []
    for m in re.finditer(r"Tools\s*#(\d+)|S(\d+)", text):
        if m.group(1):
            ids.append(f"Tools #{m.group(1)}")
        elif m.group(2):
            ids.append(f"S{m.group(2)}")
    return ids


def parse_int_list(text: str):
    if not text:
        return []
    return [int(x) for x in re.findall(r"\d+", text)]


def classify_resource(name: str, url: str):
    n = name.lower()
    if "spring 2025" in n:
        return "assigned-course"
    if "spring 2027" in n or "regular class list" in n:
        return "reference-course"
    if "class home page" in n:
        return "course-hub"
    if "spreadsheet" in n:
        return "spreadsheet"
    if "dataset" in n:
        return "dataset"
    if "wiley" in n:
        return "publisher"
    return "reference"


def map_resource_weeks(name: str):
    n = name.lower()
    if "spring 2025" in n or "class home page" in n or "wiley" in n:
        return list(range(1, 18))
    if "spring 2027" in n or "regular class list" in n:
        return []
    if "'right model'" in n:
        return [1, 8, 9]
    if "simple fcff" in n or "fcff ginzu" in n:
        return [5, 6, 7, 9, 17]
    if "fcfe ginzu" in n:
        return [5, 8]
    if "wacc calc" in n:
        return [3, 4, 9]
    if "synthetic rating" in n:
        return [4]
    if "bottom up beta" in n:
        return [4]
    if "datasets" in n:
        return [3, 4, 5, 6, 7, 10, 11]
    if n == "spreadsheets":
        return [1, 4, 5, 8, 9, 17]
    return []


def main():
    sheets = read_workbook(XLSX_PATH)

    # 1. Schedule metadata + 17 weeks
    sched = sheets["Schedule"]
    default_start_date = excel_serial_to_iso(sched[2]["C"]["v"])
    schedule_subtitle = sched[3]["A"]["v"]

    weeks = []
    phase_map = {}
    for r in range(6, 23):
        row = sched[r]
        week_num = int(row["A"]["v"])
        phase_raw = row["C"]["v"].strip()
        pm = re.match(r"^(\d+)\.\s*(.+)$", phase_raw)
        phase_num = int(pm.group(1))
        phase_title = pm.group(2).strip()
        phase_id = f"phase-{phase_num}"
        if phase_id not in phase_map:
            phase_map[phase_id] = {
                "id": phase_id,
                "number": phase_num,
                "label": phase_raw,
                "title": phase_title,
                "weekNumbers": [],
            }
        phase_map[phase_id]["weekNumbers"].append(week_num)

        ch_lines = [ln.strip() for ln in (row["D"]["v"] or "").splitlines() if ln.strip()]
        ch_nums = []
        for ln in ch_lines:
            cm = re.match(r"^Ch\s+(\d+):", ln)
            if not cm:
                raise ValueError(f"Could not parse chapter line {ln!r}")
            ch_nums.append(int(cm.group(1)))

        assigned_label = (row["F"]["v"] or "").strip()
        assigned_visits = parse_week_assigned_lectures(assigned_label)

        weeks.append(
            {
                "weekNumber": week_num,
                "phaseId": phase_id,
                "phaseLabel": phase_raw,
                "chapterNumbers": ch_nums,
                "readModeSummary": (row["E"]["v"] or "").strip(),
                "assignedLecturesLabel": assigned_label,
                "assignedLectures": assigned_visits,
                "modelMilestone": (row["G"]["v"] or "").strip(),
                "estimatedPomodoros": int(row["H"]["v"]),
                "workbookNotes": (row["J"]["v"] or "").strip(),
            }
        )

    phases = [phase_map[f"phase-{i}"] for i in sorted(int(k.split("-")[1]) for k in phase_map)]

    # 2. Chapters (34 chapters)
    ch_sheet = sheets["Chapters"]
    ch_header_note = ch_sheet[1]["A"]["v"]
    raw_chapters = []
    for r in range(4, 38):
        row = ch_sheet[r]
        ch_num = int(row["A"]["v"])
        start_page = int(row["C"]["v"])
        formula_f = row["F"]["f"] or ""
        wm = re.match(r"^(\d+)&", formula_f)
        week_assigned = int(wm.group(1))
        rel_label = (row["G"]["v"] or "None").strip()
        revisit_val = (row.get("H", {}).get("v") or "").strip()
        notes_val = (row.get("I", {}).get("v") or "").strip()
        raw_chapters.append(
            {
                "chapterNumber": ch_num,
                "title": row["B"]["v"].strip(),
                "startPage": start_page,
                "readMode": row["E"]["v"].strip(),
                "weekAssigned": week_assigned,
                "relatedLecturesLabel": rel_label,
                "relatedLectureIds": parse_chapter_related_lectures(rel_label),
                "revisitLater": revisit_val.lower() == "yes",
                "workbookNotes": notes_val,
            }
        )

    # Compute estimatedPages faithfully matching Excel formula C(n+1) - C(n)
    for i, ch in enumerate(raw_chapters):
        if i + 1 < len(raw_chapters):
            ch["estimatedPages"] = raw_chapters[i + 1]["startPage"] - ch["startPage"]
            ch["pageCountIsEstimate"] = True
        else:
            ch["estimatedPages"] = None
            ch["pageCountIsEstimate"] = True

    # 3. Lectures (26 Spring 2025 sessions + 6 optional Tools webcasts)
    lec_sheet = sheets["Lectures"]
    playlist_url = lec_sheet[2]["A"]["url"]

    # Build lookup of week visits per lecture from Schedule
    visits_by_lecture = {}
    for w in weeks:
        for v in w["assignedLectures"]:
            visits_by_lecture.setdefault(v["lectureId"], []).append(
                {
                    "weekNumber": w["weekNumber"],
                    "purpose": v["purpose"],
                    "isReview": v["isReview"],
                }
            )

    lectures = []
    for r in range(5, 31):
        row = lec_sheet[r]
        snum = int(row["A"]["v"])
        lid = f"S{snum}"
        date_iso = excel_serial_to_iso(row["B"]["v"])
        title = row["C"]["v"].strip()
        topics = row["D"]["v"].strip()
        url = row["E"]["url"] or row["E"]["v"].strip()
        maps_ch = parse_int_list(row["F"]["v"] or "")
        wks_assigned = parse_int_list(row["G"]["v"] or "")
        notes = (row.get("H", {}).get("v") or "").strip()
        lectures.append(
            {
                "id": lid,
                "kind": "session",
                "sessionNumber": snum,
                "date": date_iso,
                "title": title,
                "topicsCovered": topics,
                "url": url,
                "mapsToChapters": maps_ch,
                "weeksAssignedInLectureSheet": wks_assigned,
                "scheduleVisits": visits_by_lecture.get(lid, []),
                "notes": notes,
                "isUndergradRecording": snum == 19,
                "alternateUrl": "https://youtu.be/V6-suY_Ur4w" if snum == 26 else None,
                "alternateLabel": "Closing Thoughts (second Session 26 playlist upload)" if snum == 26 else None,
            }
        )

    for r in range(33, 39):
        row = lec_sheet[r]
        lid = row["A"]["v"].strip()
        title = row["C"]["v"].strip()
        url = row["E"]["url"] or row["E"]["v"].strip()
        maps_ch = parse_int_list(row["F"]["v"] or "")
        lectures.append(
            {
                "id": lid,
                "kind": "tools",
                "sessionNumber": None,
                "date": None,
                "title": title,
                "topicsCovered": f"Optional Valuation Tools Webcast: {title}",
                "url": url,
                "mapsToChapters": maps_ch,
                "weeksAssignedInLectureSheet": [],
                "scheduleVisits": [],
                "notes": "Optional tools webcast listed on the Spring 2025 course page.",
                "isUndergradRecording": False,
                "alternateUrl": None,
                "alternateLabel": None,
            }
        )

    # 4. Resources (15 links)
    res_sheet = sheets["Resources"]
    resources = []
    for r in range(2, 17):
        row = res_sheet[r]
        name = row["A"]["v"].strip()
        url = row["B"]["url"] or row["B"]["v"].strip()
        desc = row["C"]["v"].strip()
        checked = row["D"]["v"].strip()
        resources.append(
            {
                "id": f"res-{r - 1}",
                "name": name,
                "url": url,
                "description": desc,
                "checkedDate": checked,
                "role": classify_resource(name, url),
                "isPrimaryCourse": "spring 2025" in name.lower(),
                "isReferenceYear": "spring 2027" in name.lower() or "regular class list" in name.lower(),
                "relevantWeeks": map_resource_weeks(name),
            }
        )

    output = {
        "curriculumVersion": "1.0.0",
        "workbookFileName": "damodaran-investment-valuation-schedule.xlsx",
        "bookCitation": ch_header_note,
        "courseSubtitle": schedule_subtitle,
        "playlistUrl": playlist_url,
        "defaultStartDate": default_start_date,
        "totalWeeks": len(weeks),
        "totalPomodoros": sum(w["estimatedPomodoros"] for w in weeks),
        "phases": phases,
        "weeks": weeks,
        "chapters": raw_chapters,
        "lectures": lectures,
        "resources": resources,
    }

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(OUT_PATH, "w", encoding="utf-8") as fp:
        json.dump(output, fp, indent=2, ensure_ascii=False)
        fp.write("\n")

    print(
        f"Wrote {OUT_PATH} -> {len(phases)} phases, {len(weeks)} weeks, "
        f"{len(raw_chapters)} chapters, {len(lectures)} lectures, {len(resources)} resources, "
        f"total pomodoros={output['totalPomodoros']}, defaultStartDate={default_start_date}"
    )


if __name__ == "__main__":
    main()
