# UGC NET Dec 2026 — Computer Science Marks Calculator

Instant, privacy-friendly marks calculator for **UGC NET December 2026 — Computer Science & Applications (Subject 87, 14/12/2026, 3:00 PM – 6:00 PM)**.

## Features
- **Static Official Answer Key Built In** (all 150 Question IDs, including multi-option keys)
- **Shuffled-Order Safe** — matches strictly by `Question ID`
- **UGC NET Marking** — `+2` Correct, `0` Wrong, `0` Unattempted
- **100% Client-Side & Private** — your Response Sheet PDF is parsed directly in your browser and is never uploaded to any server
- **Paper-wise Breakdown** — General Paper (Paper 1: `/100`), Computer Science (Paper 2: `/200`), Total (`/300`)
- **Filter, Search & CSV Export** — filter by Correct, Wrong, Unattempted, or Multi-Option Key, and export your full breakdown

## How to Use Online
1. Open the GitHub Pages link.
2. Drop or upload your Digialm Response Sheet (`.pdf`, `.html`, or `.txt`), or paste the text manually.
3. Your score and breakdown appear instantly.

## Offline CLI (Optional)
```bash
python3 calculate_net.py --response "<your-response-sheet.pdf>" --csv result.csv
```
Requires `pdftotext` (`poppler-utils`) and Python 3 (no extra packages).
