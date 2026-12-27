// Static Answer Key: UGC NET Dec 2026 — Computer Science & Applications (14/12/2026, 3:00 PM - 6:00 PM)
const STATIC_ANSWER_KEY = {
  '48180461656': '3',
  '48180461657': '1',
  '48180461658': '2',
  '48180461659': '2',
  '48180461660': '2',
  '48180461661': '4',
  '48180461662': '3',
  '48180461663': '4',
  '48180461664': '3',
  '48180461665': '3',
  '48180461666': '4',
  '48180461667': '1',
  '48180461668': '2',
  '48180461669': '3',
  '48180461670': '2',
  '48180461671': '2',
  '48180461672': '2',
  '48180461673': '2',
  '48180461674': '3',
  '48180461675': '2',
  '48180461676': '2',
  '48180461677': '3',
  '48180461678': '4',
  '48180461679': '1',
  '48180461680': '2',
  '48180461681': '3',
  '48180461682': '2',
  '48180461683': '1',
  '48180461684': '3',
  '48180461685': '1',
  '48180461686': '3',
  '48180461687': '4',
  '48180461688': '1',
  '48180461689': '3',
  '48180461690': '2',
  '48180461691': '3',
  '48180461692': '1',
  '48180461693': '1',
  '48180461694': '3',
  '48180461695': '1',
  '48180461696': '4',
  '48180461697': '2',
  '48180461698': '3',
  '48180461699': '3',
  '48180461700': '1',
  '48180461702': '4',
  '48180461703': '4',
  '48180461704': '2',
  '48180461705': '3',
  '48180461706': '1',
  '48180461707': '3',
  '48180461708': '4',
  '48180461709': '3',
  '48180461710': '3',
  '48180461711': '3',
  '48180461712': '3',
  '48180461713': '3',
  '48180461714': '1',
  '48180461715': '2',
  '48180461716': '3,4',
  '48180461717': '2,3',
  '48180461718': '3',
  '48180461719': '3',
  '48180461720': '4',
  '48180461721': '4',
  '48180461722': '2',
  '48180461723': '2',
  '48180461724': '2',
  '48180461725': '1',
  '48180461726': '3',
  '48180461727': '2',
  '48180461728': '2',
  '48180461729': '2,4',
  '48180461730': '3',
  '48180461731': '2',
  '48180461732': '2',
  '48180461733': '3',
  '48180461734': '3',
  '48180461735': '2',
  '48180461736': '1',
  '48180461737': '1',
  '48180461738': '4',
  '48180461739': '3',
  '48180461740': '1',
  '48180461741': '2',
  '48180461742': '3',
  '48180461743': '3',
  '48180461744': '2',
  '48180461745': '2',
  '48180461746': '2',
  '48180461747': '1',
  '48180461748': '1',
  '48180461749': '2',
  '48180461750': '4',
  '48180461751': '3',
  '48180461752': '3',
  '48180461753': '3',
  '48180461754': '3',
  '48180461755': '1',
  '48180461756': '1',
  '48180461757': '3',
  '48180461758': '2',
  '48180461759': '2',
  '48180461760': '4',
  '48180461761': '1',
  '48180461762': '1',
  '48180461763': '4',
  '48180461764': '3',
  '48180461765': '1,2',
  '48180461766': '2',
  '48180461767': '1',
  '48180461768': '1',
  '48180461769': '1',
  '48180461770': '3',
  '48180461771': '4',
  '48180461772': '4',
  '48180461773': '3',
  '48180461774': '4',
  '48180461775': '2',
  '48180461776': '4',
  '48180461777': '3',
  '48180461778': '3',
  '48180461779': '2',
  '48180461780': '2',
  '48180461781': '3',
  '48180461782': '4',
  '48180461783': '2',
  '48180461784': '2',
  '48180461785': '3',
  '48180461786': '2',
  '48180461787': '2',
  '48180461788': '4',
  '48180461789': '1,2,3,4',
  '48180461790': '3',
  '48180461791': '3',
  '48180461792': '2',
  '48180461793': '3',
  '48180461794': '4',
  '48180461795': '2',
  '48180461796': '3',
  '48180461798': '1',
  '48180461799': '1,2,3,4',
  '48180461800': '3',
  '48180461801': '2',
  '48180461802': '1',
  '48180461804': '2',
  '48180461805': '2',
  '48180461806': '4',
  '48180461807': '1,3',
  '48180461808': '4',
};

const MARKS_CORRECT = 2;
const MARKS_WRONG = 0;
const MARKS_UNATTEMPTED = 0;
const UNATTEMPTED_TOKENS = new Set(['', '-', '--', 'NA', 'N/A', 'NONE', 'SKIP', 'UNATTEMPTED', 'X', '?']);

const userAnswersInput = document.getElementById('userAnswersInput');
const userCountEl = document.getElementById('userCount');
const userAlertEl = document.getElementById('userAlert');
const resultsSection = document.getElementById('resultsSection');
const shiftWarning = document.getElementById('shiftWarning');
const candidateCard = document.getElementById('candidateCard');
const candidateGrid = document.getElementById('candidateGrid');
const sectionBody = document.getElementById('sectionBody');
const sectionFilter = document.getElementById('sectionFilter');
const sortSelect = document.getElementById('sortSelect');
const searchInput = document.getElementById('searchInput');
const breakdownBody = document.getElementById('breakdownBody');

let parsedResp = { meta: {}, questions: [] };
let lastRows = [];
let currentFilter = 'all';

function showAlert(el, message, type = 'info') {
  if (!message) {
    el.classList.add('hidden');
    el.textContent = '';
    return;
  }
  el.className = `alert alert-${type}`;
  el.textContent = message;
  el.classList.remove('hidden');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function normalizeToken(val) {
  if (val === null || val === undefined) return '';
  const cleaned = String(val).trim().toUpperCase();
  return UNATTEMPTED_TOKENS.has(cleaned) ? '' : cleaned;
}

function ensurePdfJs() {
  if (!window.pdfjsLib) {
    throw new Error('pdf.js failed to load. Check your internet connection or use calculate_net.py offline.');
  }
  if (!window.pdfjsLib.GlobalWorkerOptions.workerSrc) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }
  return window.pdfjsLib;
}

async function extractTextFromPdf(file, onProgress) {
  const pdfjsLib = ensurePdfJs();
  const data = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data }).promise;
  const pages = [];

  for (let p = 1; p <= pdf.numPages; p++) {
    if (onProgress) onProgress(p, pdf.numPages);
    const page = await pdf.getPage(p);
    const textContent = await page.getTextContent();
    // Sort items top-to-bottom (y desc), then left-to-right (x asc) so headers like
    // "Section : General Paper" always precede Q.1 regardless of PDF stream order.
    const items = textContent.items
      .filter((it) => 'str' in it && it.str.trim())
      .map((it) => ({
        str: it.str,
        x: it.transform[4],
        y: Math.round(it.transform[5] / 3) * 3,
      }))
      .sort((a, b) => (Math.abs(b.y - a.y) > 4 ? b.y - a.y : a.x - b.x));

    const lines = [];
    let currentY = null;
    let currentLine = [];

    for (const item of items) {
      if (currentY !== null && Math.abs(item.y - currentY) > 4) {
        lines.push(currentLine.join(' ').replace(/\s+/g, ' ').trim());
        currentLine = [];
      }
      currentLine.push(item.str);
      currentY = item.y;
    }
    if (currentLine.length) {
      lines.push(currentLine.join(' ').replace(/\s+/g, ' ').trim());
    }
    pages.push(lines.filter(Boolean).join('\n'));
  }

  return { numPages: pdf.numPages, text: pages.join('\n\n') };
}

function parseResponseSheetText(raw) {
  const text = (raw || '').trim();
  if (!text) return { meta: {}, questions: [] };

  const meta = {};
  const metaPatterns = [
    ['Application No', /Application\s*No\.?\s*:?\s*([A-Z0-9]+)/i],
    ['Candidate Name', /Candidate(?:'s)?\s*Name\s*:?\s*(.+?)(?=\s{2,}|\n|Roll\s*No|$)/i],
    ['Roll No.', /Roll\s*No\.?\s*:?\s*([A-Z0-9]+)/i],
    ['Test Date', /Test\s*Date\s*:?\s*([\d/\-]+)/i],
    ['Test Time', /Test\s*Time\s*:?\s*([\d:]+\s*[AP]M\s*-\s*[\d:]+\s*[AP]M)/i],
    ['Subject', /Subject\s*:?\s*(.+?)(?=\n|Section\s*:|$)/i],
  ];
  for (const [label, regex] of metaPatterns) {
    const m = text.match(regex);
    if (m) meta[label] = m[1].trim();
  }

  const questions = [];
  const seen = new Set();
  let currentSection = 'General';
  let lastQNum = null;
  let cur = null;

  const tokenRegex = /Section\s*:\s*([^\n]+)|Q\.(\d+)\b|Question\s*ID\s*:\s*(\d+)|Status\s*:\s*([^\n]+?)(?=\s+Chosen\s*Option|\n|$)|Chosen\s*Option\s*:\s*([^\s\n]+)/gi;
  let match;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match[1] !== undefined) {
      currentSection = match[1].replace(/\s+/g, ' ').trim();
    } else if (match[2] !== undefined) {
      lastQNum = Number(match[2]);
    } else if (match[3] !== undefined) {
      if (cur && !seen.has(cur.qid)) {
        seen.add(cur.qid);
        questions.push(cur);
      }
      cur = { section: currentSection, qNum: lastQNum, qid: match[3].trim(), status: '', chosen: '' };
    } else if (match[4] !== undefined && cur) {
      cur.status = match[4].replace(/\s+/g, ' ').trim();
    } else if (match[5] !== undefined && cur) {
      cur.chosen = normalizeToken(match[5]);
      if (!seen.has(cur.qid)) {
        seen.add(cur.qid);
        questions.push(cur);
      }
      cur = null;
    }
  }
  if (cur && !seen.has(cur.qid)) questions.push(cur);

  questions.forEach((q, idx) => {
    if (!q.qNum) q.qNum = idx + 1;
  });

  return { meta, questions };
}

function formatMarks(num) {
  return num > 0 ? `+${num}` : `${num}`;
}

function evaluate() {
  parsedResp = parseResponseSheetText(userAnswersInput.value);
  userCountEl.textContent = `${parsedResp.questions.length} question${parsedResp.questions.length === 1 ? '' : 's'} detected`;

  if (parsedResp.questions.length === 0) {
    resultsSection.classList.add('hidden');
    showAlert(userAlertEl, 'Could not find any Digialm Question ID blocks in the input.', 'warn');
    return;
  }

  let correct = 0;
  let wrong = 0;
  let unattempted = 0;
  let missing = 0;
  const secStats = new Map();
  lastRows = [];

  for (const q of parsedResp.questions) {
    if (!secStats.has(q.section)) {
      secStats.set(q.section, { section: q.section, total: 0, correct: 0, wrong: 0, unattempted: 0, score: 0 });
    }
    const sec = secStats.get(q.section);
    sec.total += 1;

    const rawKey = STATIC_ANSWER_KEY[q.qid];
    if (!rawKey) {
      missing += 1;
      lastRows.push({
        qNum: q.qNum,
        section: q.section,
        qid: q.qid,
        expected: 'N/A',
        isMulti: false,
        selected: q.chosen || '—',
        sheetStatus: q.status || '—',
        result: 'missing',
        marks: 0,
      });
      continue;
    }

    const validOptions = rawKey.split(',').map((s) => s.trim());
    const isMulti = validOptions.length > 1;

    if (!q.chosen) {
      unattempted += 1;
      sec.unattempted += 1;
      lastRows.push({
        qNum: q.qNum,
        section: q.section,
        qid: q.qid,
        expected: rawKey,
        isMulti,
        selected: '—',
        sheetStatus: q.status || 'Not Answered',
        result: 'unattempted',
        marks: MARKS_UNATTEMPTED,
      });
    } else if (validOptions.includes(q.chosen)) {
      correct += 1;
      sec.correct += 1;
      sec.score += MARKS_CORRECT;
      lastRows.push({
        qNum: q.qNum,
        section: q.section,
        qid: q.qid,
        expected: rawKey,
        isMulti,
        selected: q.chosen,
        sheetStatus: q.status || 'Answered',
        result: 'correct',
        marks: MARKS_CORRECT,
      });
    } else {
      wrong += 1;
      sec.wrong += 1;
      lastRows.push({
        qNum: q.qNum,
        section: q.section,
        qid: q.qid,
        expected: rawKey,
        isMulti,
        selected: q.chosen,
        sheetStatus: q.status || 'Answered',
        result: 'wrong',
        marks: MARKS_WRONG,
      });
    }
  }

  const totalQs = parsedResp.questions.length;
  const matchedQs = totalQs - missing;
  const attempted = correct + wrong;
  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 1000) / 10 : 0;
  const netMarks = correct * MARKS_CORRECT;

  if (missing > 0) {
    shiftWarning.innerHTML = `<strong>Shift Mismatch Warning:</strong> Only <strong>${matchedQs} / ${totalQs}</strong> Question IDs matched the built-in UGC NET Dec 2026 CS (14/12/2026, 3–6 PM) key. Make sure you uploaded a response sheet for that exact subject and shift.`;
    shiftWarning.classList.remove('hidden');
  } else {
    shiftWarning.classList.add('hidden');
  }

  const metaEntries = Object.entries(parsedResp.meta || {});
  if (metaEntries.length > 0) {
    candidateGrid.innerHTML = metaEntries
      .map(([k, v]) => `<div class="cand-item"><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`)
      .join('');
    candidateCard.classList.remove('hidden');
  } else {
    candidateCard.classList.add('hidden');
  }

  document.getElementById('netMarksValue').textContent = netMarks;
  document.getElementById('maxMarksValue').textContent = `out of ${matchedQs * MARKS_CORRECT}`;
  document.getElementById('correctCountValue').textContent = correct;
  document.getElementById('correctScoreSub').textContent = `+${netMarks} marks`;
  document.getElementById('wrongCountValue').textContent = wrong;
  document.getElementById('unattemptedCountValue').textContent = unattempted;
  document.getElementById('accuracyValue').textContent = `Accuracy: ${accuracy}%`;

  const sections = Array.from(secStats.values());
  sectionBody.innerHTML = sections
    .map(
      (s) => `
      <tr>
        <td><strong>${escapeHtml(s.section)}</strong></td>
        <td>${s.total}</td>
        <td class="text-green">${s.correct}</td>
        <td class="text-red">${s.wrong}</td>
        <td class="text-muted">${s.unattempted}</td>
        <td><strong>${s.score}</strong> / ${s.total * MARKS_CORRECT}</td>
      </tr>`
    )
    .join('');

  sectionFilter.innerHTML =
    '<option value="all">All Sections</option>' +
    sections.map((s) => `<option value="${escapeHtml(s.section)}">${escapeHtml(s.section)}</option>`).join('');

  resultsSection.classList.remove('hidden');
  renderTable();
}

function renderTable() {
  const secVal = sectionFilter.value;
  const query = searchInput.value.trim().toLowerCase();
  const sortBy = sortSelect.value;

  const filtered = lastRows.filter((r) => {
    if (currentFilter === 'multi' && !r.isMulti) return false;
    if (currentFilter !== 'all' && currentFilter !== 'multi' && r.result !== currentFilter) return false;
    if (secVal !== 'all' && r.section !== secVal) return false;
    if (query && !`${r.qNum} ${r.qid} ${r.section}`.toLowerCase().includes(query)) return false;
    return true;
  });

  filtered.sort((a, b) => (sortBy === 'qid' ? Number(a.qid) - Number(b.qid) : a.qNum - b.qNum));

  if (filtered.length === 0) {
    breakdownBody.innerHTML = '<tr><td colspan="8" class="text-muted" style="text-align:center;padding:24px;">No matching questions.</td></tr>';
    return;
  }

  const labelMap = {
    correct: 'Correct',
    wrong: 'Wrong',
    unattempted: 'Unattempted',
    missing: 'Not in Key',
  };

  breakdownBody.innerHTML = filtered
    .map(
      (r) => `
      <tr>
        <td>Q.${escapeHtml(r.qNum)}</td>
        <td>${escapeHtml(r.section)}</td>
        <td class="mono">${escapeHtml(r.qid)}</td>
        <td><strong>${escapeHtml(r.expected)}</strong></td>
        <td>${escapeHtml(r.selected)}</td>
        <td class="text-muted">${escapeHtml(r.sheetStatus)}</td>
        <td><span class="badge badge-${r.result}">${labelMap[r.result] || r.result}</span></td>
        <td>${formatMarks(r.marks)}</td>
      </tr>`
    )
    .join('');
}

function exportCsv() {
  if (!lastRows.length) return;
  const roll = parsedResp.meta['Roll No.'] || 'result';
  const headers = ['Q#', 'Section', 'Question ID', 'Answer Key', 'Your Answer', 'Sheet Status', 'Result', 'Marks'];
  const lines = [headers.join(',')];
  for (const r of [...lastRows].sort((a, b) => a.qNum - b.qNum)) {
    lines.push([r.qNum, r.section, r.qid, r.expected, r.selected, r.sheetStatus, r.result, r.marks]
      .map((v) => `"${String(v).replace(/"/g, '""')}"`)
      .join(','));
  }
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ugc-net-cs-${roll}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

async function handleFileUpload(file) {
  if (!file) return;
  const name = file.name.toLowerCase();
  showAlert(userAlertEl, `Reading ${file.name}...`, 'info');

  try {
    if (name.endsWith('.pdf')) {
      const { numPages, text } = await extractTextFromPdf(file, (p, total) => {
        showAlert(userAlertEl, `Parsing PDF page ${p} of ${total}...`, 'info');
      });
      if (text.replace(/\s+/g, '').length < 10) {
        showAlert(userAlertEl, 'This PDF has no extractable text (Print-to-PDF image). Use the original Digialm PDF or HTML file.', 'warn');
        return;
      }
      userAnswersInput.value = text;
      showAlert(userAlertEl, `Parsed ${file.name} (${numPages} pages).`, 'info');
    } else if (name.endsWith('.html') || name.endsWith('.htm')) {
      const raw = await file.text();
      const doc = new DOMParser().parseFromString(raw, 'text/html');
      userAnswersInput.value = doc.body ? doc.body.innerText || doc.body.textContent || raw : raw;
      showAlert(userAlertEl, `Loaded ${file.name}.`, 'info');
    } else {
      userAnswersInput.value = await file.text();
      showAlert(userAlertEl, `Loaded ${file.name}.`, 'info');
    }
    evaluate();
  } catch (err) {
    showAlert(userAlertEl, err.message || 'Failed to read file.', 'warn');
  }
}

// Event listeners
const dz = document.getElementById('userDropzone');
const fileInput = document.getElementById('userFile');

dz.addEventListener('click', () => fileInput.click());
dz.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    fileInput.click();
  }
});
dz.addEventListener('dragover', (e) => {
  e.preventDefault();
  dz.classList.add('dragover');
});
dz.addEventListener('dragleave', () => dz.classList.remove('dragover'));
dz.addEventListener('drop', (e) => {
  e.preventDefault();
  dz.classList.remove('dragover');
  const file = e.dataTransfer?.files?.[0];
  if (file) handleFileUpload(file);
});
fileInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (file) handleFileUpload(file);
});

userAnswersInput.addEventListener('input', () => {
  const parsed = parseResponseSheetText(userAnswersInput.value);
  userCountEl.textContent = `${parsed.questions.length} question${parsed.questions.length === 1 ? '' : 's'} detected`;
});

document.getElementById('calculateBtn').addEventListener('click', evaluate);
document.getElementById('exportCsvBtn').addEventListener('click', exportCsv);
sectionFilter.addEventListener('change', renderTable);
sortSelect.addEventListener('change', renderTable);
searchInput.addEventListener('input', renderTable);

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTable();
  });
});

document.getElementById('clearAllBtn').addEventListener('click', () => {
  userAnswersInput.value = '';
  fileInput.value = '';
  lastRows = [];
  resultsSection.classList.add('hidden');
  showAlert(userAlertEl, '');
  userCountEl.textContent = '0 questions detected';
});
