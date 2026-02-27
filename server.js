const http = require('http');
const PORT = 3465;

const HTML = `<!DOCTYPE html>
<html lang="sv">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AI Offertgenerator</title>
<style>
/* ===== RESET & BASE ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #1a1a2e;
  --surface: #16213e;
  --surface2: #0f3460;
  --accent: #e94560;
  --accent2: #533483;
  --text: #eee;
  --text-dim: #aaa;
  --border: #2a2a4a;
  --input-bg: #1e2a4a;
  --success: #4ade80;
  --white: #fff;
  --radius: 8px;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
  min-height: 100vh;
}

/* ===== LAYOUT ===== */
.app-header {
  background: linear-gradient(135deg, var(--surface) 0%, var(--surface2) 100%);
  padding: 1.5rem 2rem;
  border-bottom: 2px solid var(--accent);
  display: flex;
  align-items: center;
  gap: 1rem;
}
.app-header h1 { font-size: 1.6rem; font-weight: 700; }
.app-header h1 span { color: var(--accent); }
.app-header .subtitle { color: var(--text-dim); font-size: 0.9rem; }

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

/* ===== TABS ===== */
.tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}
.tab-btn {
  padding: 0.6rem 1.5rem;
  background: var(--surface);
  color: var(--text-dim);
  border: 1px solid var(--border);
  border-radius: var(--radius) var(--radius) 0 0;
  cursor: pointer;
  font-size: 0.95rem;
  transition: all 0.2s;
}
.tab-btn.active, .tab-btn:hover {
  background: var(--surface2);
  color: var(--white);
  border-color: var(--accent);
}

/* ===== FORM ===== */
.form-section {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
  margin-bottom: 1.5rem;
}
.form-section h2 {
  font-size: 1.1rem;
  color: var(--accent);
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border);
}
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}
.form-group { display: flex; flex-direction: column; gap: 0.3rem; }
.form-group.full { grid-column: 1 / -1; }
.form-group label {
  font-size: 0.85rem;
  color: var(--text-dim);
  font-weight: 500;
}
.form-group input, .form-group select, .form-group textarea {
  background: var(--input-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 0.6rem 0.8rem;
  color: var(--text);
  font-size: 0.95rem;
  transition: border-color 0.2s;
}
.form-group input:focus, .form-group select:focus, .form-group textarea:focus {
  outline: none;
  border-color: var(--accent);
}
.form-group textarea { resize: vertical; min-height: 80px; }

/* ===== LINE ITEMS TABLE ===== */
.line-items-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 0.5rem;
}
.line-items-table th {
  text-align: left;
  font-size: 0.8rem;
  color: var(--text-dim);
  padding: 0.5rem;
  border-bottom: 1px solid var(--border);
  font-weight: 600;
}
.line-items-table td { padding: 0.3rem; }
.line-items-table input {
  background: var(--input-bg);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 0.5rem;
  color: var(--text);
  font-size: 0.9rem;
  width: 100%;
}
.line-items-table input:focus { outline: none; border-color: var(--accent); }
.line-items-table .col-desc { width: 40%; }
.line-items-table .col-qty { width: 10%; }
.line-items-table .col-unit { width: 12%; }
.line-items-table .col-price { width: 15%; }
.line-items-table .col-total { width: 15%; text-align: right; }
.line-items-table .col-action { width: 8%; text-align: center; }
.row-total {
  padding: 0.5rem;
  text-align: right;
  font-weight: 600;
  color: var(--success);
  font-size: 0.95rem;
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: var(--radius);
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s;
}
.btn-add {
  background: var(--surface2);
  color: var(--text);
  border: 1px dashed var(--border);
  margin-top: 0.5rem;
}
.btn-add:hover { border-color: var(--accent); color: var(--accent); }
.btn-remove {
  background: transparent;
  color: var(--accent);
  border: 1px solid var(--accent);
  padding: 0.3rem 0.6rem;
  font-size: 0.8rem;
  border-radius: 4px;
}
.btn-remove:hover { background: var(--accent); color: var(--white); }

/* ===== TOTALS ===== */
.totals-box {
  background: var(--input-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1rem;
  margin-top: 1rem;
  max-width: 350px;
  margin-left: auto;
}
.totals-row {
  display: flex;
  justify-content: space-between;
  padding: 0.3rem 0;
  font-size: 0.95rem;
}
.totals-row.grand {
  border-top: 2px solid var(--accent);
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--success);
}

/* ===== REVERSE CHARGE TOGGLE ===== */
.toggle-row {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  margin-top: 0.5rem;
}
.toggle-row label { font-size: 0.9rem; color: var(--text-dim); cursor: pointer; }
.toggle-row input[type="checkbox"] { accent-color: var(--accent); width: 18px; height: 18px; }

/* ===== ACTION BUTTONS ===== */
.actions {
  display: flex;
  gap: 0.8rem;
  flex-wrap: wrap;
  margin-top: 1.5rem;
}
.btn-primary {
  background: var(--accent);
  color: var(--white);
  padding: 0.7rem 2rem;
  font-size: 1rem;
  font-weight: 600;
}
.btn-primary:hover { filter: brightness(1.15); }
.btn-secondary {
  background: var(--surface2);
  color: var(--text);
  padding: 0.7rem 1.5rem;
}
.btn-secondary:hover { filter: brightness(1.2); }

/* ===== SAVED QUOTES ===== */
.saved-list { list-style: none; }
.saved-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.8rem 1rem;
  background: var(--input-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  margin-bottom: 0.5rem;
  cursor: pointer;
  transition: border-color 0.2s;
}
.saved-list li:hover { border-color: var(--accent); }
.saved-list .quote-info { display: flex; flex-direction: column; }
.saved-list .quote-nr { font-weight: 600; }
.saved-list .quote-customer { font-size: 0.85rem; color: var(--text-dim); }
.saved-list .quote-actions { display: flex; gap: 0.5rem; }

/* ===== PREVIEW / PRINT ===== */
.preview-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.85);
  z-index: 1000;
  overflow-y: auto;
  padding: 2rem;
}
.preview-overlay.active { display: flex; justify-content: center; align-items: flex-start; }
.preview-close {
  position: fixed;
  top: 1rem;
  right: 1.5rem;
  background: var(--accent);
  color: var(--white);
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  font-size: 1.3rem;
  cursor: pointer;
  z-index: 1001;
}
.preview-actions {
  position: fixed;
  top: 1rem;
  left: 1.5rem;
  display: flex;
  gap: 0.5rem;
  z-index: 1001;
}

/* ===== QUOTE DOCUMENT (A4) ===== */
.quote-doc {
  background: var(--white);
  color: #222;
  width: 210mm;
  min-height: 297mm;
  padding: 20mm 25mm 25mm 25mm;
  font-family: 'Georgia', 'Times New Roman', serif;
  font-size: 10pt;
  line-height: 1.5;
  position: relative;
}
.quote-doc .qd-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8mm;
  padding-bottom: 5mm;
  border-bottom: 3px solid #333;
}
.quote-doc .qd-company h2 { font-size: 16pt; color: #111; margin-bottom: 2mm; }
.quote-doc .qd-company p { font-size: 8.5pt; color: #555; line-height: 1.4; }
.quote-doc .qd-logo {
  width: 50mm;
  height: 20mm;
  background: #f0f0f0;
  border: 1px solid #ddd;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  font-size: 8pt;
  border-radius: 4px;
}
.quote-doc .qd-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8mm;
}
.quote-doc .qd-meta-block h3 {
  font-size: 11pt;
  color: #333;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 2mm;
  font-weight: 700;
}
.quote-doc .qd-meta-block p { font-size: 9.5pt; color: #444; line-height: 1.5; }
.quote-doc .qd-quote-title {
  font-size: 18pt;
  font-weight: 700;
  color: #111;
  margin-bottom: 6mm;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 1px;
}
.quote-doc .qd-description {
  background: #fafafa;
  border-left: 3px solid #333;
  padding: 3mm 5mm;
  margin-bottom: 6mm;
  font-size: 9.5pt;
  color: #444;
}
.quote-doc table.qd-items {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 6mm;
}
.quote-doc table.qd-items th {
  background: #333;
  color: #fff;
  text-align: left;
  padding: 2.5mm 3mm;
  font-size: 8.5pt;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}
.quote-doc table.qd-items th:last-child { text-align: right; }
.quote-doc table.qd-items td {
  padding: 2.5mm 3mm;
  border-bottom: 1px solid #e0e0e0;
  font-size: 9.5pt;
  vertical-align: top;
}
.quote-doc table.qd-items td:last-child { text-align: right; }
.quote-doc table.qd-items tr:nth-child(even) { background: #fafafa; }
.quote-doc .qd-totals {
  margin-left: auto;
  width: 55%;
  margin-bottom: 8mm;
}
.quote-doc .qd-totals-row {
  display: flex;
  justify-content: space-between;
  padding: 1.5mm 0;
  font-size: 9.5pt;
}
.quote-doc .qd-totals-row.grand {
  border-top: 2px solid #333;
  margin-top: 2mm;
  padding-top: 3mm;
  font-size: 13pt;
  font-weight: 700;
  color: #111;
}
.quote-doc .qd-terms {
  margin-top: 8mm;
  padding-top: 5mm;
  border-top: 1px solid #ddd;
}
.quote-doc .qd-terms h3 {
  font-size: 10pt;
  font-weight: 700;
  margin-bottom: 2mm;
  color: #333;
}
.quote-doc .qd-terms p, .quote-doc .qd-terms li {
  font-size: 8.5pt;
  color: #555;
  line-height: 1.6;
}
.quote-doc .qd-terms ul { padding-left: 5mm; margin-bottom: 3mm; }
.quote-doc .qd-footer {
  position: absolute;
  bottom: 15mm;
  left: 25mm;
  right: 25mm;
  text-align: center;
  font-size: 7.5pt;
  color: #999;
  border-top: 1px solid #e0e0e0;
  padding-top: 3mm;
}

/* ===== NOTIFICATION ===== */
.notification {
  position: fixed;
  top: 1rem;
  right: 1rem;
  background: var(--success);
  color: #111;
  padding: 0.8rem 1.5rem;
  border-radius: var(--radius);
  font-weight: 600;
  transform: translateX(120%);
  transition: transform 0.3s;
  z-index: 2000;
}
.notification.show { transform: translateX(0); }

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .form-grid { grid-template-columns: 1fr; }
  .app-header { flex-direction: column; align-items: flex-start; }
  .container { padding: 1rem; }
  .quote-doc { width: 100%; padding: 10mm; min-height: auto; }
  .actions { flex-direction: column; }
  .btn-primary, .btn-secondary { width: 100%; text-align: center; }
}

/* ===== PRINT ===== */
@media print {
  body { background: white; }
  .app-header, .container, .preview-close, .preview-actions, .notification { display: none !important; }
  .preview-overlay {
    display: block !important;
    position: static;
    background: none;
    padding: 0;
  }
  .quote-doc {
    width: 100%;
    padding: 15mm 20mm;
    box-shadow: none;
    min-height: auto;
  }
  .quote-doc .qd-footer { position: relative; bottom: auto; left: auto; right: auto; margin-top: 10mm; }
}

/* ===== HIDDEN PANES ===== */
.pane { display: none; }
.pane.active { display: block; }
</style>
</head>
<body>

<header class="app-header">
  <div>
    <h1><span>AI</span> Offertgenerator</h1>
    <div class="subtitle">Professionella offerter for hantverkare &amp; konsulter</div>
  </div>
</header>

<div class="container">
  <div class="tabs">
    <button class="tab-btn active" data-tab="editor">Ny offert</button>
    <button class="tab-btn" data-tab="saved">Sparade offerter</button>
  </div>

  <!-- EDITOR PANE -->
  <div id="pane-editor" class="pane active">

    <!-- Company Info -->
    <div class="form-section">
      <h2>Foretagsuppgifter</h2>
      <div class="form-grid">
        <div class="form-group"><label>Foretagsnamn</label><input id="companyName" placeholder="AB Byggarna"></div>
        <div class="form-group"><label>Organisationsnummer</label><input id="companyOrg" placeholder="556123-4567"></div>
        <div class="form-group"><label>Adress</label><input id="companyAddress" placeholder="Storgatan 1, 111 22 Stockholm"></div>
        <div class="form-group"><label>Telefon</label><input id="companyPhone" placeholder="08-123 45 67"></div>
        <div class="form-group"><label>E-post</label><input id="companyEmail" placeholder="info@foretagsnamn.se"></div>
        <div class="form-group"><label>Webbplats</label><input id="companyWeb" placeholder="www.foretagsnamn.se"></div>
      </div>
    </div>

    <!-- Customer Info -->
    <div class="form-section">
      <h2>Kunduppgifter</h2>
      <div class="form-grid">
        <div class="form-group"><label>Kundnamn / Foretag</label><input id="custName" placeholder="Kund AB / Anna Andersson"></div>
        <div class="form-group"><label>Kontaktperson</label><input id="custContact" placeholder="Anna Andersson"></div>
        <div class="form-group"><label>Adress</label><input id="custAddress" placeholder="Lillvagen 5, 222 33 Goteborg"></div>
        <div class="form-group"><label>Telefon / E-post</label><input id="custPhone" placeholder="070-123 45 67 / anna@kund.se"></div>
      </div>
    </div>

    <!-- Job Type & Description -->
    <div class="form-section">
      <h2>Uppdragsbeskrivning</h2>
      <div class="form-grid">
        <div class="form-group">
          <label>Typ av uppdrag</label>
          <select id="jobType">
            <option value="">Valj typ...</option>
            <option value="Renovering">Renovering</option>
            <option value="Malning">Malning</option>
            <option value="VVS">VVS</option>
            <option value="El">El</option>
            <option value="Bygg">Bygg</option>
            <option value="Tradgard">Tradgard</option>
            <option value="IT-konsult">IT-konsult</option>
            <option value="Managementkonsult">Managementkonsult</option>
            <option value="Design">Design</option>
            <option value="Ovrigt">Ovrigt</option>
          </select>
        </div>
        <div class="form-group">
          <label>Betalningsvillkor</label>
          <select id="payTerms">
            <option value="10">10 dagar netto</option>
            <option value="15">15 dagar netto</option>
            <option value="30" selected>30 dagar netto</option>
          </select>
        </div>
        <div class="form-group">
          <label>Offertens giltighet</label>
          <select id="validDays">
            <option value="30" selected>30 dagar</option>
            <option value="60">60 dagar</option>
            <option value="90">90 dagar</option>
          </select>
        </div>
        <div class="form-group">
          <label>Offertnummer</label>
          <input id="quoteNumber" readonly>
        </div>
        <div class="form-group full">
          <label>Detaljerad beskrivning av uppdraget</label>
          <textarea id="jobDesc" rows="3" placeholder="Beskriv uppdraget i detalj..."></textarea>
        </div>
      </div>
    </div>

    <!-- Line Items -->
    <div class="form-section">
      <h2>Offertrader</h2>
      <table class="line-items-table">
        <thead>
          <tr>
            <th class="col-desc">Beskrivning</th>
            <th class="col-qty">Antal</th>
            <th class="col-unit">Enhet</th>
            <th class="col-price">A-pris (kr)</th>
            <th class="col-total">Summa</th>
            <th class="col-action"></th>
          </tr>
        </thead>
        <tbody id="lineItemsBody"></tbody>
      </table>
      <button class="btn btn-add" onclick="addLineItem()">+ Lagg till rad</button>

      <div class="toggle-row">
        <input type="checkbox" id="reverseCharge">
        <label for="reverseCharge">Omvand skattskyldighet (ingen moms pa fakturan)</label>
      </div>

      <div class="totals-box">
        <div class="totals-row"><span>Netto:</span><span id="totalNet">0 kr</span></div>
        <div class="totals-row" id="momsRow"><span>Moms (25%):</span><span id="totalMoms">0 kr</span></div>
        <div class="totals-row grand"><span>Totalt:</span><span id="totalGrand">0 kr</span></div>
      </div>
    </div>

    <!-- Notes -->
    <div class="form-section">
      <h2>Ovriga noteringar</h2>
      <div class="form-group full">
        <textarea id="notes" rows="3" placeholder="Valfria tilllagg, kommentarer eller sarskilda overenskommelser..."></textarea>
      </div>
    </div>

    <!-- Actions -->
    <div class="actions">
      <button class="btn btn-primary" onclick="previewQuote()">Forhandsgranska offert</button>
      <button class="btn btn-secondary" onclick="saveQuote()">Spara offert</button>
      <button class="btn btn-secondary" onclick="fillSuggestions()">Forslag for vald jobbtyp</button>
      <button class="btn btn-secondary" onclick="resetForm()">Rensa formularet</button>
    </div>
  </div>

  <!-- SAVED PANE -->
  <div id="pane-saved" class="pane">
    <div class="form-section">
      <h2>Sparade offerter</h2>
      <ul class="saved-list" id="savedList"></ul>
      <p id="noSaved" style="color:var(--text-dim); text-align:center; padding:2rem;">Inga sparade offerter annu.</p>
    </div>
  </div>
</div>

<!-- PREVIEW OVERLAY -->
<div class="preview-overlay" id="previewOverlay">
  <button class="preview-close" onclick="closePreview()">X</button>
  <div class="preview-actions">
    <button class="btn btn-primary" onclick="window.print()">Skriv ut / PDF</button>
    <button class="btn btn-secondary" onclick="copyAsText()">Kopiera som text</button>
  </div>
  <div id="quoteDocument"></div>
</div>

<div class="notification" id="notification"></div>

<script>
// ===== STATE =====
let lineItems = [];
let editingQuoteId = null;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  generateQuoteNumber();
  addLineItem();
  addLineItem();
  addLineItem();
  loadSavedList();
  document.getElementById('reverseCharge').addEventListener('change', recalc);
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.pane').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('pane-' + btn.dataset.tab).classList.add('active');
      if (btn.dataset.tab === 'saved') loadSavedList();
    });
  });
});

// ===== QUOTE NUMBER =====
function generateQuoteNumber() {
  const year = new Date().getFullYear();
  const saved = JSON.parse(localStorage.getItem('offertgenerator_quotes') || '[]');
  const thisYear = saved.filter(q => q.number && q.number.startsWith(year + '-'));
  const next = thisYear.length + 1;
  document.getElementById('quoteNumber').value = year + '-' + String(next).padStart(4, '0');
}

// ===== LINE ITEMS =====
function addLineItem(desc, qty, unit, price) {
  const id = Date.now() + Math.random();
  lineItems.push({ id, desc: desc || '', qty: qty || 1, unit: unit || 'st', price: price || 0 });
  renderLineItems();
}

function removeLineItem(id) {
  lineItems = lineItems.filter(i => i.id !== id);
  renderLineItems();
}

function renderLineItems() {
  const tbody = document.getElementById('lineItemsBody');
  tbody.innerHTML = '';
  lineItems.forEach((item, idx) => {
    const total = item.qty * item.price;
    const tr = document.createElement('tr');
    tr.innerHTML =
      '<td class="col-desc"><input value="' + esc(item.desc) + '" data-idx="' + idx + '" data-field="desc" oninput="updateItem(this)"></td>' +
      '<td class="col-qty"><input type="number" min="0" step="0.5" value="' + item.qty + '" data-idx="' + idx + '" data-field="qty" oninput="updateItem(this)"></td>' +
      '<td class="col-unit"><input value="' + esc(item.unit) + '" data-idx="' + idx + '" data-field="unit" oninput="updateItem(this)"></td>' +
      '<td class="col-price"><input type="number" min="0" step="1" value="' + item.price + '" data-idx="' + idx + '" data-field="price" oninput="updateItem(this)"></td>' +
      '<td class="row-total">' + fmt(total) + '</td>' +
      '<td class="col-action">' + (lineItems.length > 1 ? '<button class="btn btn-remove" onclick="removeLineItem(' + item.id + ')">Ta bort</button>' : '') + '</td>';
    tbody.appendChild(tr);
  });
  recalc();
}

function updateItem(el) {
  const idx = parseInt(el.dataset.idx);
  const field = el.dataset.field;
  if (field === 'qty' || field === 'price') {
    lineItems[idx][field] = parseFloat(el.value) || 0;
  } else {
    lineItems[idx][field] = el.value;
  }
  recalc();
  // Update row total
  const tr = el.closest('tr');
  const total = lineItems[idx].qty * lineItems[idx].price;
  tr.querySelector('.row-total').textContent = fmt(total);
}

function recalc() {
  const net = lineItems.reduce((s, i) => s + i.qty * i.price, 0);
  const rc = document.getElementById('reverseCharge').checked;
  const moms = rc ? 0 : net * 0.25;
  const grand = net + moms;
  document.getElementById('totalNet').textContent = fmt(net);
  document.getElementById('totalMoms').textContent = fmt(moms);
  document.getElementById('totalGrand').textContent = fmt(grand);
  document.getElementById('momsRow').style.display = rc ? 'none' : 'flex';
}

// ===== SUGGESTIONS =====
const suggestions = {
  'Renovering': {
    items: [
      { desc: 'Rivning och bortforsling', qty: 1, unit: 'pauschal', price: 15000 },
      { desc: 'Material (kakel, fog, tatskikt)', qty: 1, unit: 'pauschal', price: 25000 },
      { desc: 'Arbete renovering', qty: 80, unit: 'tim', price: 450 },
      { desc: 'Slutstadning', qty: 1, unit: 'st', price: 3000 }
    ],
    terms: 'Bygggaranti 10 ar enligt AB 04. ROT-avdrag kan tillkomma.'
  },
  'Malning': {
    items: [
      { desc: 'Forarbete (slipning, spackling, grundning)', qty: 1, unit: 'pauschal', price: 5000 },
      { desc: 'Farg och material', qty: 1, unit: 'pauschal', price: 8000 },
      { desc: 'Malningsarbete', qty: 40, unit: 'tim', price: 420 }
    ],
    terms: 'Garanti 5 ar pa utfort arbete. Fargen ar av hogsta kvalitet.'
  },
  'VVS': {
    items: [
      { desc: 'VVS-material (ror, kopplingar, blandare)', qty: 1, unit: 'pauschal', price: 12000 },
      { desc: 'Installationsarbete', qty: 20, unit: 'tim', price: 550 },
      { desc: 'Tathetsprovning och kontroll', qty: 1, unit: 'st', price: 3000 }
    ],
    terms: 'Auktoriserad VVS-installatorer. 10 ars garanti pa ledningsdragning.'
  },
  'El': {
    items: [
      { desc: 'Elmaterial (kabel, centraler, uttag)', qty: 1, unit: 'pauschal', price: 8000 },
      { desc: 'Elinstallation', qty: 16, unit: 'tim', price: 580 },
      { desc: 'Besiktning och protokoll', qty: 1, unit: 'st', price: 2500 }
    ],
    terms: 'Behorig elinstallatorer. Installationen uppfyller gaellande elsaekerhetsnormer.'
  },
  'Bygg': {
    items: [
      { desc: 'Byggmaterial', qty: 1, unit: 'pauschal', price: 50000 },
      { desc: 'Byggarbete', qty: 120, unit: 'tim', price: 480 },
      { desc: 'Projektering och ritningar', qty: 1, unit: 'st', price: 15000 },
      { desc: 'Byggstadning', qty: 1, unit: 'st', price: 5000 }
    ],
    terms: 'Bygggaranti 10 ar enligt AB 04. Bygganmalan/bygglov ingas ej.'
  },
  'Tradgard': {
    items: [
      { desc: 'Vaxtmaterial och jord', qty: 1, unit: 'pauschal', price: 8000 },
      { desc: 'Tradgardsarbete', qty: 24, unit: 'tim', price: 380 },
      { desc: 'Borttransport av avfall', qty: 1, unit: 'st', price: 3000 }
    ],
    terms: 'Vaxtgaranti 1 ar vid korrekt skotsel. ROT-avdrag kan tillkomma.'
  },
  'IT-konsult': {
    items: [
      { desc: 'Analysrapport och kravspecifikation', qty: 1, unit: 'st', price: 15000 },
      { desc: 'Utveckling/implementering', qty: 80, unit: 'tim', price: 950 },
      { desc: 'Testning och kvalitetssaekring', qty: 20, unit: 'tim', price: 950 },
      { desc: 'Dokumentation', qty: 8, unit: 'tim', price: 850 }
    ],
    terms: 'Garanterad support 6 manader efter leverans. Kallkod tillfaller kunden.'
  },
  'Managementkonsult': {
    items: [
      { desc: 'Forstudie och nulaagesanalys', qty: 24, unit: 'tim', price: 1200 },
      { desc: 'Strategiutveckling och workshop', qty: 16, unit: 'tim', price: 1400 },
      { desc: 'Slutrapport med rekommendationer', qty: 1, unit: 'st', price: 25000 }
    ],
    terms: 'Konfidentialitet garanteras. Rapporten tillfaller kunden.'
  },
  'Design': {
    items: [
      { desc: 'Konceptutveckling och moodboard', qty: 8, unit: 'tim', price: 750 },
      { desc: 'Designarbete', qty: 40, unit: 'tim', price: 750 },
      { desc: 'Revisionsrundor (max 3)', qty: 3, unit: 'st', price: 3000 },
      { desc: 'Slutleverans i alla format', qty: 1, unit: 'st', price: 2000 }
    ],
    terms: 'Upphovsraett overfors vid slutbetalning. Max 3 revisionsrundor ingas.'
  },
  'Ovrigt': {
    items: [
      { desc: 'Konsultation', qty: 1, unit: 'tim', price: 500 },
      { desc: 'Utforande', qty: 1, unit: 'pauschal', price: 10000 }
    ],
    terms: ''
  }
};

function fillSuggestions() {
  const type = document.getElementById('jobType').value;
  if (!type || !suggestions[type]) { notify('Valj en jobbtyp forst!'); return; }
  const s = suggestions[type];
  lineItems = [];
  s.items.forEach(i => lineItems.push({ id: Date.now() + Math.random(), ...i }));
  renderLineItems();
  if (s.terms) document.getElementById('notes').value = s.terms;
  notify('Forslag inlagda for ' + type);
}

// ===== PREVIEW =====
function previewQuote() {
  const data = gatherData();
  if (!data.companyName) { notify('Fyll i foretagsnamn!'); return; }
  const doc = buildQuoteHTML(data);
  document.getElementById('quoteDocument').innerHTML = doc;
  document.getElementById('previewOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closePreview() {
  document.getElementById('previewOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

function gatherData() {
  const net = lineItems.reduce((s, i) => s + i.qty * i.price, 0);
  const rc = document.getElementById('reverseCharge').checked;
  const moms = rc ? 0 : net * 0.25;
  const today = new Date();
  const validDays = parseInt(document.getElementById('validDays').value);
  const validDate = new Date(today);
  validDate.setDate(validDate.getDate() + validDays);
  return {
    companyName: val('companyName'),
    companyOrg: val('companyOrg'),
    companyAddress: val('companyAddress'),
    companyPhone: val('companyPhone'),
    companyEmail: val('companyEmail'),
    companyWeb: val('companyWeb'),
    custName: val('custName'),
    custContact: val('custContact'),
    custAddress: val('custAddress'),
    custPhone: val('custPhone'),
    jobType: document.getElementById('jobType').value,
    jobDesc: val('jobDesc'),
    quoteNumber: val('quoteNumber'),
    payTerms: document.getElementById('payTerms').value,
    validDays: validDays,
    date: fmtDate(today),
    validDate: fmtDate(validDate),
    reverseCharge: rc,
    lineItems: lineItems.filter(i => i.desc.trim()),
    net: net,
    moms: moms,
    grand: net + moms,
    notes: val('notes')
  };
}

function buildQuoteHTML(d) {
  let itemsHTML = '';
  d.lineItems.forEach(i => {
    const t = i.qty * i.price;
    itemsHTML += '<tr><td>' + esc(i.desc) + '</td><td>' + i.qty + '</td><td>' + esc(i.unit) + '</td><td>' + fmt(i.price) + '</td><td>' + fmt(t) + '</td></tr>';
  });

  const defaultTerms = getDefaultTerms(d.jobType);

  return '<div class="quote-doc">' +
    '<div class="qd-header">' +
      '<div class="qd-company">' +
        '<h2>' + esc(d.companyName) + '</h2>' +
        '<p>' + esc(d.companyOrg) + '<br>' + esc(d.companyAddress) + '<br>' + esc(d.companyPhone) + '<br>' + esc(d.companyEmail) + (d.companyWeb ? '<br>' + esc(d.companyWeb) : '') + '</p>' +
      '</div>' +
      '<div class="qd-logo">LOGOTYP</div>' +
    '</div>' +
    '<div class="qd-quote-title">OFFERT</div>' +
    '<div class="qd-meta">' +
      '<div class="qd-meta-block">' +
        '<h3>Kund</h3>' +
        '<p>' + esc(d.custName) + (d.custContact ? '<br>Att: ' + esc(d.custContact) : '') + '<br>' + esc(d.custAddress) + '<br>' + esc(d.custPhone) + '</p>' +
      '</div>' +
      '<div class="qd-meta-block" style="text-align:right">' +
        '<h3>Offertdetaljer</h3>' +
        '<p>Offertnummer: <strong>' + esc(d.quoteNumber) + '</strong><br>' +
        'Datum: ' + d.date + '<br>' +
        'Giltig t.o.m.: ' + d.validDate + '<br>' +
        'Betalningsvillkor: ' + d.payTerms + ' dagar netto' +
        (d.jobType ? '<br>Uppdragstyp: ' + esc(d.jobType) : '') + '</p>' +
      '</div>' +
    '</div>' +
    (d.jobDesc ? '<div class="qd-description"><strong>Uppdragsbeskrivning:</strong> ' + esc(d.jobDesc) + '</div>' : '') +
    '<table class="qd-items"><thead><tr><th>Beskrivning</th><th>Antal</th><th>Enhet</th><th>A-pris</th><th>Summa</th></tr></thead><tbody>' + itemsHTML + '</tbody></table>' +
    '<div class="qd-totals">' +
      '<div class="qd-totals-row"><span>Netto:</span><span>' + fmt(d.net) + '</span></div>' +
      (d.reverseCharge ?
        '<div class="qd-totals-row"><span>Moms:</span><span>Omvand skattskyldighet</span></div>' :
        '<div class="qd-totals-row"><span>Moms (25%):</span><span>' + fmt(d.moms) + '</span></div>') +
      '<div class="qd-totals-row grand"><span>Totalt att betala:</span><span>' + fmt(d.grand) + '</span></div>' +
    '</div>' +
    (d.notes ? '<div class="qd-terms"><h3>Ovriga villkor</h3><p>' + esc(d.notes) + '</p></div>' : '') +
    '<div class="qd-terms"><h3>Allmanna villkor</h3><ul>' + defaultTerms + '</ul></div>' +
    '<div class="qd-footer">' + esc(d.companyName) + ' | ' + esc(d.companyOrg) + ' | ' + esc(d.companyAddress) + ' | ' + esc(d.companyEmail) + '</div>' +
  '</div>';
}

function getDefaultTerms(type) {
  const common = '<li>Offerten ar giltig under angiven giltighetstid.</li>' +
    '<li>Priser anges exklusive moms om ej annat anges.</li>' +
    '<li>Andringar utover offerens omfattning debiteras enligt lopande rakning.</li>';
  const specific = {
    'Renovering': '<li>Bygggaranti 10 ar enligt AB 04.</li><li>ROT-avdrag kan tillampa om forutsattningar uppfylls.</li>',
    'Malning': '<li>5 ars garanti pa utfort arbete.</li><li>ROT-avdrag kan tillampa om forutsattningar uppfylls.</li>',
    'VVS': '<li>10 ars garanti pa ledningsdragning.</li><li>Auktoriserad VVS-firma.</li>',
    'El': '<li>Arbete utfors av behorig elinstallatorer.</li><li>Elsakerhetsintyg ingar.</li>',
    'Bygg': '<li>Bygggaranti 10 ar enligt AB 04.</li><li>Bygganmalan/bygglov ingas ej i offerten.</li>',
    'Tradgard': '<li>Vaxtgaranti 1 ar vid korrekt skotsel.</li><li>ROT-avdrag kan tillampa om forutsattningar uppfylls.</li>',
    'IT-konsult': '<li>Kallkod tillfaller kunden efter slutbetalning.</li><li>6 manaders support ingar.</li>',
    'Managementkonsult': '<li>Konfidentialitet garanteras.</li><li>Resultaten tillfaller kunden.</li>',
    'Design': '<li>Upphovsraett overfors vid slutbetalning.</li><li>Max 3 revisionsrundor ingar.</li>',
    'Ovrigt': ''
  };
  return common + (specific[type] || '');
}

// ===== COPY AS TEXT =====
function copyAsText() {
  const d = gatherData();
  let text = '=== OFFERT ===\\n\\n';
  text += d.companyName + '\\n';
  text += d.companyOrg + '\\n';
  text += d.companyAddress + '\\n';
  text += d.companyPhone + ' | ' + d.companyEmail + '\\n\\n';
  text += 'Offertnummer: ' + d.quoteNumber + '\\n';
  text += 'Datum: ' + d.date + '\\n';
  text += 'Giltig t.o.m.: ' + d.validDate + '\\n';
  text += 'Betalningsvillkor: ' + d.payTerms + ' dagar netto\\n\\n';
  text += 'KUND:\\n';
  text += d.custName + '\\n';
  if (d.custContact) text += 'Att: ' + d.custContact + '\\n';
  text += d.custAddress + '\\n';
  text += d.custPhone + '\\n\\n';
  if (d.jobDesc) text += 'UPPDRAGSBESKRIVNING:\\n' + d.jobDesc + '\\n\\n';
  text += 'POSTER:\\n';
  text += '-'.repeat(60) + '\\n';
  d.lineItems.forEach(i => {
    const t = i.qty * i.price;
    text += i.desc + ' | ' + i.qty + ' ' + i.unit + ' x ' + fmt(i.price) + ' = ' + fmt(t) + '\\n';
  });
  text += '-'.repeat(60) + '\\n';
  text += 'Netto: ' + fmt(d.net) + '\\n';
  if (d.reverseCharge) {
    text += 'Moms: Omvand skattskyldighet\\n';
  } else {
    text += 'Moms (25%): ' + fmt(d.moms) + '\\n';
  }
  text += 'TOTALT: ' + fmt(d.grand) + '\\n';
  if (d.notes) text += '\\nOVRIGT:\\n' + d.notes + '\\n';

  // Fix escaped newlines
  text = text.replace(/\\\\n/g, '\\n');

  navigator.clipboard.writeText(text).then(() => notify('Offerten kopierad till urklipp!'));
}

// ===== SAVE / LOAD =====
function saveQuote() {
  const data = gatherData();
  if (!data.companyName && !data.custName) { notify('Fyll i nagra uppgifter forst!'); return; }
  let quotes = JSON.parse(localStorage.getItem('offertgenerator_quotes') || '[]');
  const existing = editingQuoteId ? quotes.findIndex(q => q.id === editingQuoteId) : -1;
  const entry = {
    id: editingQuoteId || Date.now(),
    number: data.quoteNumber,
    customerName: data.custName,
    companyName: data.companyName,
    total: data.grand,
    date: data.date,
    formData: {
      companyName: data.companyName,
      companyOrg: data.companyOrg,
      companyAddress: data.companyAddress,
      companyPhone: data.companyPhone,
      companyEmail: data.companyEmail,
      companyWeb: data.companyWeb,
      custName: data.custName,
      custContact: data.custContact,
      custAddress: data.custAddress,
      custPhone: data.custPhone,
      jobType: data.jobType,
      jobDesc: data.jobDesc,
      quoteNumber: data.quoteNumber,
      payTerms: data.payTerms,
      validDays: data.validDays,
      reverseCharge: data.reverseCharge,
      lineItems: lineItems,
      notes: data.notes
    }
  };
  if (existing >= 0) {
    quotes[existing] = entry;
  } else {
    quotes.push(entry);
  }
  localStorage.setItem('offertgenerator_quotes', JSON.stringify(quotes));
  editingQuoteId = null;
  notify('Offerten sparad!');
  generateQuoteNumber();
}

function loadSavedList() {
  const quotes = JSON.parse(localStorage.getItem('offertgenerator_quotes') || '[]');
  const list = document.getElementById('savedList');
  const noSaved = document.getElementById('noSaved');
  list.innerHTML = '';
  if (quotes.length === 0) { noSaved.style.display = 'block'; return; }
  noSaved.style.display = 'none';
  quotes.slice().reverse().forEach(q => {
    const li = document.createElement('li');
    li.innerHTML =
      '<div class="quote-info" onclick="loadQuote(' + q.id + ')">' +
        '<span class="quote-nr">' + esc(q.number) + ' - ' + esc(q.customerName || 'Ingen kund') + '</span>' +
        '<span class="quote-customer">' + esc(q.date) + ' | ' + fmt(q.total) + '</span>' +
      '</div>' +
      '<div class="quote-actions">' +
        '<button class="btn btn-secondary" onclick="loadQuote(' + q.id + ')">Oppna</button>' +
        '<button class="btn btn-remove" onclick="deleteQuote(' + q.id + ')">Radera</button>' +
      '</div>';
    list.appendChild(li);
  });
}

function loadQuote(id) {
  const quotes = JSON.parse(localStorage.getItem('offertgenerator_quotes') || '[]');
  const q = quotes.find(q => q.id === id);
  if (!q) return;
  const fd = q.formData;
  document.getElementById('companyName').value = fd.companyName || '';
  document.getElementById('companyOrg').value = fd.companyOrg || '';
  document.getElementById('companyAddress').value = fd.companyAddress || '';
  document.getElementById('companyPhone').value = fd.companyPhone || '';
  document.getElementById('companyEmail').value = fd.companyEmail || '';
  document.getElementById('companyWeb').value = fd.companyWeb || '';
  document.getElementById('custName').value = fd.custName || '';
  document.getElementById('custContact').value = fd.custContact || '';
  document.getElementById('custAddress').value = fd.custAddress || '';
  document.getElementById('custPhone').value = fd.custPhone || '';
  document.getElementById('jobType').value = fd.jobType || '';
  document.getElementById('jobDesc').value = fd.jobDesc || '';
  document.getElementById('quoteNumber').value = fd.quoteNumber || '';
  document.getElementById('payTerms').value = fd.payTerms || '30';
  document.getElementById('validDays').value = fd.validDays || 30;
  document.getElementById('reverseCharge').checked = fd.reverseCharge || false;
  document.getElementById('notes').value = fd.notes || '';
  lineItems = fd.lineItems || [];
  editingQuoteId = id;
  renderLineItems();
  // Switch to editor tab
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.pane').forEach(p => p.classList.remove('active'));
  document.querySelector('[data-tab="editor"]').classList.add('active');
  document.getElementById('pane-editor').classList.add('active');
  notify('Offert ' + fd.quoteNumber + ' laddad');
}

function deleteQuote(id) {
  let quotes = JSON.parse(localStorage.getItem('offertgenerator_quotes') || '[]');
  quotes = quotes.filter(q => q.id !== id);
  localStorage.setItem('offertgenerator_quotes', JSON.stringify(quotes));
  loadSavedList();
  notify('Offerten raderad');
}

function resetForm() {
  ['companyName','companyOrg','companyAddress','companyPhone','companyEmail','companyWeb',
   'custName','custContact','custAddress','custPhone','jobDesc','notes'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('jobType').value = '';
  document.getElementById('payTerms').value = '30';
  document.getElementById('validDays').value = '30';
  document.getElementById('reverseCharge').checked = false;
  editingQuoteId = null;
  lineItems = [];
  addLineItem(); addLineItem(); addLineItem();
  generateQuoteNumber();
  notify('Formularet rensat');
}

// ===== UTILS =====
function val(id) { return document.getElementById(id).value.trim(); }
function esc(s) { return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
function fmt(n) { return Number(n).toLocaleString('sv-SE', { minimumFractionDigits: 0, maximumFractionDigits: 0 }) + ' kr'; }
function fmtDate(d) { return d.toISOString().slice(0, 10); }
function notify(msg) {
  const el = document.getElementById('notification');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2500);
}
</script>
</body>
</html>`;

// ===== SERVER =====
const server = http.createServer((req, res) => {
  if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(HTML);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
  }
});

server.listen(PORT, () => {
  console.log('AI Offertgenerator running on http://localhost:' + PORT);
});
