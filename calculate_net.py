#!/usr/bin/env python3
"""Offline NTA / UGC NET Marks Calculator (zero pip dependencies).

Uses `pdftotext` (poppler-utils) for PDFs and Python stdlib for HTML/CSV/JSON/text.
Matches Response Sheet and Answer Key by Question ID (safe against shuffling).
"""

import argparse
import csv
import json
import re
import subprocess
import sys
from collections import OrderedDict
from html.parser import HTMLParser
from pathlib import Path

UNATTEMPTED = {"", "-", "--", "NA", "N/A", "NONE", "SKIP", "UNATTEMPTED", "X", "?"}
DROPPED = {"DROP", "DROPPED", "ALL", "BONUS", "CANCELLED", "NONE OF THESE"}


class TableExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.rows = []
        self._in_cell = False
        self._cur_row = None
        self._cur_cell = []

    def handle_starttag(self, tag, attrs):
        if tag == "tr":
            self._cur_row = []
        elif tag in ("td", "th") and self._cur_row is not None:
            self._in_cell = True
            self._cur_cell = []

    def handle_endtag(self, tag):
        if tag in ("td", "th") and self._in_cell:
            self._in_cell = False
            text = re.sub(r"\s+", " ", "".join(self._cur_cell)).strip()
            self._cur_row.append(text)
        elif tag == "tr" and self._cur_row is not None:
            if self._cur_row:
                self.rows.append(self._cur_row)
            self._cur_row = None

    def handle_data(self, data):
        if self._in_cell:
            self._cur_cell.append(data)


def read_pdf_text(path: Path) -> str:
    try:
        out = subprocess.check_output(
            ["pdftotext", "-layout", str(path), "-"],
            stderr=subprocess.DEVNULL,
        )
    except FileNotFoundError:
        sys.exit("Error: `pdftotext` not found. Install poppler-utils or pass .html/.txt files.")
    return out.decode("utf-8", errors="replace")


def normalize_token(val: str) -> str:
    s = (val or "").strip().upper()
    return "" if s in UNATTEMPTED else s


def parse_correct_value(raw: str):
    s = (raw or "").strip().upper()
    if not s:
        return {"dropped": False, "values": []}
    if s in DROPPED or "DROP" in s:
        return {"dropped": True, "values": ["DROP"]}
    parts = [
        p.replace("(", "").replace(")", "").strip()
        for p in re.split(r"[\s,&/]+", s)
    ]
    parts = [p for p in parts if p and p not in UNATTEMPTED]
    return {"dropped": False, "values": parts}


def parse_answer_key(path: Path) -> OrderedDict:
    suffix = path.suffix.lower()
    if suffix == ".pdf":
        text = read_pdf_text(path)
        if len(re.sub(r"\s+", "", text)) < 10:
            sys.exit(
                f"Error: {path.name} contains NO extractable text (looks like a 'Print to PDF' image).\n"
                "Save the NTA Answer Key page as .html (Ctrl+S in browser) or copy-paste the table into a .txt file."
            )
    else:
        text = path.read_text(encoding="utf-8", errors="replace")

    key_map = OrderedDict()

    # HTML table
    if suffix in (".html", ".htm") or re.search(r"<table|<tr|<td", text, re.I):
        parser = TableExtractor()
        parser.feed(text)
        for cells in parser.rows:
            qid_idx = next((i for i, c in enumerate(cells) if re.fullmatch(r"\d{7,}", c)), None)
            if qid_idx is not None and qid_idx + 1 < len(cells):
                parsed = parse_correct_value(cells[qid_idx + 1])
                if parsed["dropped"] or parsed["values"]:
                    key_map[cells[qid_idx]] = parsed
        if key_map:
            return key_map

    # JSON
    stripped = text.strip()
    if stripped.startswith("{") or stripped.startswith("["):
        try:
            data = json.loads(stripped)
            if isinstance(data, dict):
                for k, v in data.items():
                    key_map[str(k).strip()] = parse_correct_value(str(v))
                return key_map
            if isinstance(data, list):
                for item in data:
                    if isinstance(item, dict):
                        qid = str(item.get("questionId") or item.get("qid") or item.get("id") or "").strip()
                        ans = str(item.get("correctOption") or item.get("correct") or item.get("answer") or "")
                        if qid:
                            key_map[qid] = parse_correct_value(ans)
                if key_map:
                    return key_map
        except json.JSONDecodeError:
            pass

    # Text / CSV rows containing 7+ digit Question IDs
    pattern = re.compile(
        r"\b(\d{7,})\b[\s,:;\t|\-]+((?:DROP(?:PED)?|NONE OF THESE|[1-4](?:\s*[,&/]\s*[1-4])*|\d{7,}(?:\s*[,&/]\s*\d{7,})*|[A-D]))\b",
        re.I,
    )
    for line in text.splitlines():
        m = pattern.search(line)
        if m:
            key_map[m.group(1)] = parse_correct_value(m.group(2))
    return key_map


def parse_response_sheet(path: Path):
    suffix = path.suffix.lower()
    if suffix == ".pdf":
        text = read_pdf_text(path)
    else:
        raw = path.read_text(encoding="utf-8", errors="replace")
        if suffix in (".html", ".htm"):
            text = re.sub(r"<[^>]+>", "\n", raw)
        else:
            text = raw

    meta = {}
    for label, regex in [
        ("Application No", r"Application\s*No\.?\s*:?\s*([A-Z0-9]+)"),
        ("Candidate Name", r"Candidate(?:'s)?\s*Name\s*:?\s*(.+?)(?=\s{2,}|\n|Roll\s*No|$)"),
        ("Roll No.", r"Roll\s*No\.?\s*:?\s*([A-Z0-9]+)"),
        ("Test Date", r"Test\s*Date\s*:?\s*([\d/\-]+)"),
        ("Test Time", r"Test\s*Time\s*:?\s*([\d:]+\s*[AP]M\s*-\s*[\d:]+\s*[AP]M)"),
        ("Subject", r"Subject\s*:?\s*(.+?)(?=\n|Section\s*:|$)"),
    ]:
        m = re.search(regex, text, re.I)
        if m:
            meta[label] = m.group(1).strip()

    questions = []
    seen = set()
    section = "General"
    q_num = None
    cur = None

    token_re = re.compile(
        r"Section\s*:\s*([^\n]+)"
        r"|Q\.(\d+)\b"
        r"|Question\s*ID\s*:\s*(\d+)"
        r"|Option\s*([1-4])\s*ID\s*:\s*(\d+)"
        r"|Status\s*:\s*([^\n]+?)(?=\s+Chosen\s*Option|\n|$)"
        r"|Chosen\s*Option\s*:\s*([^\s\n]+)",
        re.I,
    )

    for m in token_re.finditer(text):
        if m.group(1) is not None:
            section = re.sub(r"\s+", " ", m.group(1)).strip()
        elif m.group(2) is not None:
            q_num = int(m.group(2))
        elif m.group(3) is not None:
            if cur and cur["qid"] not in seen:
                seen.add(cur["qid"])
                questions.append(cur)
            cur = {
                "section": section,
                "q_num": q_num,
                "qid": m.group(3).strip(),
                "option_ids": {},
                "status": "",
                "chosen": "",
            }
        elif m.group(4) is not None and cur is not None:
            cur["option_ids"][m.group(4)] = m.group(5).strip()
        elif m.group(6) is not None and cur is not None:
            cur["status"] = re.sub(r"\s+", " ", m.group(6)).strip()
        elif m.group(7) is not None and cur is not None:
            cur["chosen"] = normalize_token(m.group(7))
            if cur["qid"] not in seen:
                seen.add(cur["qid"])
                questions.append(cur)
            cur = None

    if cur and cur["qid"] not in seen:
        questions.append(cur)

    for i, q in enumerate(questions, 1):
        if q["q_num"] is None:
            q["q_num"] = i

    return meta, questions


def main():
    default_key = Path(__file__).resolve().parent / "answer_key_dec2026_cs.txt"
    ap = argparse.ArgumentParser(description="Calculate UGC NET Dec 2026 CS (14/12/2026, 3-6 PM) net marks.")
    ap.add_argument("--response", required=True, type=Path, help="Response sheet (.pdf, .html, or .txt)")
    ap.add_argument("--key", type=Path, default=default_key, help="Answer key path (defaults to built-in Dec 2026 CS key)")
    ap.add_argument("--correct", type=float, default=2.0, help="Marks per correct answer (default: 2)")
    ap.add_argument("--wrong", type=float, default=0.0, help="Marks per wrong answer (default: 0)")
    ap.add_argument("--unattempted", type=float, default=0.0, help="Marks per unattempted question (default: 0)")
    ap.add_argument("--dropped", choices=("all", "attempted", "ignore"), default="all", help="Dropped question rule")
    ap.add_argument("--csv", type=Path, help="Optional path to export full CSV breakdown")
    args = ap.parse_args()

    key_map = parse_answer_key(args.key)
    if not key_map:
        sys.exit(f"Error: No Question ID entries found in {args.key}")

    meta, questions = parse_response_sheet(args.response)
    if not questions:
        sys.exit(f"Error: No questions found in {args.response}")

    rows = []
    sec_stats = OrderedDict()
    totals = {"correct": 0, "wrong": 0, "unattempted": 0, "dropped": 0, "missing": 0, "score": 0.0}

    for q in questions:
        sec = sec_stats.setdefault(
            q["section"],
            {"total": 0, "matched": 0, "correct": 0, "wrong": 0, "unattempted": 0, "dropped": 0, "missing": 0, "score": 0.0},
        )
        sec["total"] += 1

        entry = key_map.get(q["qid"])
        if entry is None:
            totals["missing"] += 1
            sec["missing"] += 1
            rows.append((q["q_num"], q["section"], q["qid"], "-", q["chosen"] or "-", q["status"], "MISSING", 0.0))
            continue

        sec["matched"] += 1
        if entry["dropped"]:
            marks = args.correct if (args.dropped == "all" or (args.dropped == "attempted" and q["chosen"])) else 0.0
            totals["dropped"] += 1
            sec["dropped"] += 1
            totals["score"] += marks
            sec["score"] += marks
            rows.append((q["q_num"], q["section"], q["qid"], "DROP", q["chosen"] or "-", q["status"], "DROPPED", marks))
            continue

        exp_str = ",".join(entry["values"])
        if not q["chosen"]:
            totals["unattempted"] += 1
            sec["unattempted"] += 1
            totals["score"] += args.unattempted
            sec["score"] += args.unattempted
            rows.append((q["q_num"], q["section"], q["qid"], exp_str, "-", q["status"], "UNATTEMPTED", args.unattempted))
            continue

        chosen_opt_id = q["option_ids"].get(q["chosen"], "")
        is_ok = any(v == q["chosen"] or (chosen_opt_id and v == chosen_opt_id) for v in entry["values"])
        if is_ok:
            totals["correct"] += 1
            sec["correct"] += 1
            totals["score"] += args.correct
            sec["score"] += args.correct
            rows.append((q["q_num"], q["section"], q["qid"], exp_str, q["chosen"], q["status"], "CORRECT", args.correct))
        else:
            totals["wrong"] += 1
            sec["wrong"] += 1
            totals["score"] += args.wrong
            sec["score"] += args.wrong
            rows.append((q["q_num"], q["section"], q["qid"], exp_str, q["chosen"], q["status"], "WRONG", args.wrong))

    if meta:
        print("=== Candidate Details ===")
        for k, v in meta.items():
            print(f"  {k:<15}: {v}")
        print()

    matched = len(questions) - totals["missing"]
    attempted = totals["correct"] + totals["wrong"]
    acc = (totals["correct"] / attempted * 100) if attempted else 0.0

    print("=== Overall Result ===")
    print(f"  Net Marks      : {totals['score']:g} / {matched * args.correct:g} matched ({len(questions) * args.correct:g} total)")
    print(f"  Correct        : {totals['correct']} ({totals['correct'] * args.correct:+g})")
    print(f"  Wrong          : {totals['wrong']} ({totals['wrong'] * args.wrong:+g})")
    print(f"  Unattempted    : {totals['unattempted']}")
    print(f"  Dropped        : {totals['dropped']}")
    print(f"  Missing in Key : {totals['missing']}")
    print(f"  Accuracy       : {acc:.1f}%")

    if totals["missing"] > 0:
        print(f"\n  [WARNING] Partial Answer Key: {totals['missing']} of {len(questions)} questions missing from key.")

    print("\n=== Section-wise Breakdown ===")
    for name, s in sec_stats.items():
        print(
            f"  {name:<36} | Score: {s['score']:g}/{s['matched'] * args.correct:g} "
            f"| C:{s['correct']} W:{s['wrong']} U:{s['unattempted']} M:{s['missing']}"
        )

    if args.csv:
        with args.csv.open("w", newline="", encoding="utf-8") as f:
            w = csv.writer(f)
            w.writerow(["Q#", "Section", "Question ID", "Answer Key", "Your Answer", "Sheet Status", "Result", "Marks"])
            w.writerows(sorted(rows, key=lambda r: r[0]))
        print(f"\nExported breakdown to {args.csv}")


if __name__ == "__main__":
    main()
