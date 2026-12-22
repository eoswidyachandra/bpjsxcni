/* ===== KONFIGURASI & STATE ===== */
const DATA = {
  team_accounts: [
    { name: "Agung", code: "G5U2-223S-5RNE-J7ZW" },
    { name: "Rama", code: "CSY9-JQ43-P7Z7-7UXG" },
    { name: "Syahreza", code: "X6F6-RXUR-HGEB-9S33" },
    { name: "Eka", code: "X4A9-4JKW-UF4F-RXNW" },
    { name: "Auli", code: "MFU4-SZDA-W3XC-DPCQ" },
    { name: "Ade", code: "NCQ9-W26Y-UCYZ-U82U" },
    { name: "Aldy", code: "45VZ-3PAJ-RJ58-VY4Y" },
    { name: "Ausa", code: "DJ2C-VKMB-T5DT-FKGF" },
    { name: "Angga", code: "NXHD-3PKZ-RKXN-JD7Y" },
    { name: "Sigit", code: "83JP-P5S7-QJHD-4AUY" },
    { name: "Fahmi", code: "SDPU-C3QE-UWE6-WPUB" },
    { name: "Jeremi", code: "SDPU-C3QE-UWE6-WPUB" }
  ],
  tool_credentials: [
    { tool: "appman", username: "monitoring", password: "Itcc@2024" },
    { tool: "prtg", username: "itcc.monitor", password: "BPJSTK2024" },
    { tool: "elk", username: "itcc", password: "itcc2024" },
    { tool: "cloudera", username: "monitoring", password: "monitoring#2024" },
    { tool: "dynatrace", username: "admin", password: "P@ssw0rd123!" }
  ],
  pic_roles: {
    "ITCC Support": [
      "Eka Ari", "Syahreza", "Samuel S.", "Jeremi Hesekiel", "Rinaldy W.",
      "Fahmi Hidayat", "Hadi Angga", "Sigit Febrianto", "L. Akrama",
      "Ausha J.", "Agung", "Ade Jumanta", "A. Baihaqi", "Marcelino M."
    ],
    "ITCC Support Lead": [
      "Sigit Febrianto", "L. Akrama", "Ausha J.", "Agung",
      "Ade Jumanta", "A. Baihaqi", "Marcelino M."
    ],
    "Supervisor": ["Auli Stanza"]
  },
  templates: [
    { id: "open-1", status: "OPEN", source: "Eka 1.txt", category: "Elastic", title: "Elastic2 - jssipp_menu", target: "IT Specialist Support", pic: "Eka Ari - ITCC Support", note: "", content: `Dear IT Specialist Support BPJS Ketenagakerjaan,\n\nDapat kami infokan bahwa pada pukul 00:35 [jssipp_menu] terpantau DOWN dengan rincian sebagai :\n\njssipp_menu\nFunction Name\tRunning Count\t1% Baseline\n/GetDataKuisioner\t93\t100.00\n\nDemikian disampaikan, atas respon dan tindaklanjutnya diucapkan terimakasih.\n\nRegards,\nEka Ari - ITCC Support` },
    { id: "open-2", status: "OPEN", source: "Eka 1.txt", category: "Network", title: "Network - 103 KCP Manokwari Esau Sesa", target: "IT Specialist Support", pic: "Eka Ari - ITCC Support", note: "", content: `subjek : Pelaporan Network Monitoring 103 KCP Manokwari Esau Sesa\n\nDear IT Specialist Support BPJS Ketenagakerjaan,\n\nDapat kami infokan bahwa layanan di 103 KCP Manokwari Esau Sesa pada Pukul 23:03:00 PM terpantau DOWN.\n\nRegards,\nEka Ari - ITCC Support` },
    { id: "esc-1", status: "ESCALATED", source: "Eka 2.txt", category: "Elastic", title: "Elastic2 - jssipp_menu (Escalated)", target: "@ODD-APPLICATION OPERATION", pic: "Ausha J. - ITCC Support", note: "", content: `Dear All, @ODD-APPLICATION OPERATION\nDapat kami infokan bahwa pada pukul 00:35 [jssipp_menu] masih terpantau Down.\n\nRegards,\nAusha J. - ITCC Support` },
    { id: "res-1", status: "RESOLVED", source: "Eka 3.txt", category: "Network", title: "Network - N31 KCP Trenggalek Soekarno Hatta (UP)", target: "IT Specialist Support", pic: "Agung - ITCC Support Lead", note: "", content: `Dear IT Specialist Support BPJS Ketenagakerjaan,\n\nDapat kami infokan bahwa layanan N31 KCP Trenggalek Soekarno Hatta sudah terpantau UP.\n\nRegards,\nAgung - ITCC Support Lead` },
    { id: "war-1", status: "WARROOM", source: "Warrom-1 (2).txt", category: "Network", title: "WAG Warroom Network (PRTG) - DUKCAPIL ADMINDUK", target: "WAG Warroom", pic: "Ticket No: 1400971", note: "", content: `Dear IT Specialist Support BPJS Ketenagakerjaan,\n\nTicket No: 1400971\nIssue: DUKCAPIL ADMINDUK Terpantau Down.\n\nSeverity : 🔴\nSource: PRTG\nMonitoring Category: Network\nStatus: Open` }
  ]
};

const SAMPLE_LOGS = {
  network: `001 Kacab Ternate\nSDWAN 3 Mbps\nDate time\tStatus\tSub Status\tResponse Time\tCPU Usage\n11/28/2026, 2:59:45 PM\tdown\tcritical\tNormal ( 0s )\tNormal ( 0% )`,
  server: `Dec 7, 2026 9:00:12 AM\tHealth of DC-M12-HA-NODE1 is critical.\nRoot Cause :\n1. dcrac01.bpjsketenagakerjaan.go.id.:DiskUtilization-/backup --> Disk Utilization 96 > 95 % (threshold).`,
  url: `Dec 7, 2026 9:05:10 AM\tHealth of EPS is critical.\nRoot Cause :\n1. Response Time 127872 > 65000 ms (threshold).`,
  elastic: `[wslhk2] Failure Count by Channel\nSource\tValidation/ Input Errrors\tApplication Runtime Errors\tRate (1% Baseline)\nWWW\t0\t2\t100.00%`,
  bank: `JSAGEN BNI\n100.00%\n10%`,
  dynatrace: `overview service (JMO-Pengkinian)\nFailure Rate : 51.02%`,
  cloudera: `NameNode Health Bad\n1 Became Bad\nThe health test result for HDFS_HA_NAMENODE_HEALTH has become bad: cldr-master01.bpjsketenagakerjaan.go.id (Availability: Active, Health: Bad).`
};

const CATEGORIES = ['Semua', 'Elastic', 'Network', 'AppMan / Server', 'URL Monitoring', 'Cloudera', 'Dynatrace', 'Trend Vision'];

let currentTab = 'GENERATOR';
let currentCategory = 'Semua';
let searchQuery = '';
let showPasswords = false;
const editingState = {};
let editedContents = {};
try { editedContents = JSON.parse(localStorage.getItem('itcc_edited_templates') || '{}'); } catch (e) {}

// Generator State
let genStatus = 'OPEN';
let genCategory = 'AUTO';
let genTicketNo = '';
let genWarroomSource = 'AUTO';
let genWarroomSeverity = 'AUTO';
let genWarroomAlertTime = '';
let genRawInput = SAMPLE_LOGS.network;
let genCustomTime = '';

const savedRole = localStorage.getItem('itcc_selected_role');
let genRole = (savedRole && DATA.pic_roles[savedRole]) ? savedRole : 'ITCC Support';
const savedPicName = localStorage.getItem('itcc_selected_pic_name');
let genPicName = (savedPicName && DATA.pic_roles[genRole].includes(savedPicName)) ? savedPicName : DATA.pic_roles[genRole][0];

function getFullPicSignature() { return `${genPicName} - ${genRole}`; }

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

async function copyText(text, label = 'Teks berhasil disalin!') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(label);
  } catch (err) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(label);
  }
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* ===== NAVIGASI & AKSI TEMPLATE (Bugfix fungsi yang hilang) ===== */
function setTab(tab) {
  currentTab = tab;
  renderStats();
  renderTabs();
  if (tab === 'GENERATOR') renderGeneratorView();
  else if (tab === 'ACCOUNTS') renderAccountsView();
  else if (tab === 'KPI_VENDOR') renderKpiView();
  else renderTemplatesView();
}

function setCategory(cat) {
  currentCategory = cat;
  renderTabs();
  renderTemplatesView();
}

function toggleEdit(id) {
  editingState[id] = !editingState[id];
  renderTemplatesView();
}

function updateTemplateText(id, val) {
  editedContents[id] = val;
  try { localStorage.setItem('itcc_edited_templates', JSON.stringify(editedContents)); } catch (e) {}
}

function resetTemplate(id) {
  delete editedContents[id];
  try { localStorage.setItem('itcc_edited_templates', JSON.stringify(editedContents)); } catch (e) {}
  showToast('Template dikembalikan ke teks asli');
  renderTemplatesView();
}

function copyTemplate(id) {
  const tpl = DATA.templates.find(t => t.id === id);
  if (!tpl) return;
  copyText(editedContents[id] ?? tpl.content, `Template "${tpl.title}" disalin!`);
}

function togglePasswords() {
  showPasswords = !showPasswords;
  renderAccountsView();
}

function copyAllTeamAccounts() {
  const text = DATA.team_accounts.map(a => `${a.name}: ${a.code}`).join('\n');
  copyText(text, 'Semua ID akun team disalin!');
}

/* ===== AUTO PARSER ENGINE ===== */
function extractTicketFromRaw(raw) {
  const m = raw.match(/\bTicket(?:\s*No)?\s*[:#]?\s*(\d{5,12})\b/i);
  return m ? m[1].trim() : '';
}

function cleanRawAlertText(raw) {
  return raw.split(/\r?\n/).filter(line => !/^\s*Ticket(?:\s*No)?\s*[:#]?\s*\d{5,12}\s*$/i.test(line)).join('\n').trim();
}

function detectCategory(raw) {
  if (/cloudera|cldr-|hdfs|namenode|datanode|host_clock_offset|became\s+(?:bad|good)/i.test(raw)) return 'Cloudera';
  if (/dynatrace|overview\s+service|failure\s+rate(?:\s+overview)?\s*[:=]|jmo-/i.test(raw)) return 'Dynatrace';
  if (/trend\s*vision|executive\s+dashboard|\b(?:low|medium|high|critical)\s+risk\b/i.test(raw)) return 'Trend Vision';
  if (/bank\s*partner|\bjsagen\b/i.test(raw)) return 'Bank Partner';
  if (/wslhk\d*|jssipp_menu|otp_failure|sms\s*otp|baseline|failure\s+count\s+by\s+channel/i.test(raw)) return 'Elastic';
  if (/health\s+of\s+(?:dc-|drc-|echa-)|diskutilization|wls_|linux\s+linux/i.test(raw)) return 'AppMan / Server';
  if (/urlmonitor|availability\s+of|response\s+time\s+\d+\s*[<>]\s*\d+\s*ms|resource\s+.+\s+is\s+(?:down|up)/i.test(raw)) return 'URL Monitoring';
  return 'Network';
}

function extractTimestamps(raw) {
  const m = [...raw.matchAll(/\b(\d{1,2}:\d{2}(?::\d{2})?\s*(?:AM|PM)?)\b/gi)];
  if (m.length > 0) {
    return { latest: m[0][1].trim(), earliest: m[m.length - 1][1].trim(), fullEarliest: m[m.length - 1][1].trim() };
  }
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const fallback = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  return { latest: fallback, earliest: fallback, fullEarliest: fallback };
}

function generateReport(rawText, status, catOverride, customTime, pic) {
  const cleanedRaw = cleanRawAlertText(rawText);
  if (!cleanedRaw) return { category: 'Network', detectedTime: '', earliestTime: '', latestTime: '', fullAlertTime: '', subject: '', body: '', warroomBody: '', warDefaults: { source: 'PRTG', severity: '🔴', statusLabel: 'Open' } };
  const category = catOverride === 'AUTO' ? detectCategory(cleanedRaw) : catOverride;
  const times = extractTimestamps(cleanedRaw);
  const activeTime = customTime.trim() || times.earliest;
  const lines = cleanedRaw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const targetTitle = lines[0] || category;
  const greeting = status === 'ESCALATED' ? 'Dear All, @ODD-OPERATION' : 'Dear IT Specialist Support BPJS Ketenagakerjaan,';
  const stateWord = status === 'RESOLVED' ? 'sudah terpantau UP / Normal' : status === 'ESCALATED' ? 'masih terpantau alert / DOWN' : 'terpantau alert / DOWN';
  const statusLabel = status === 'RESOLVED' ? 'Resolved' : status === 'ESCALATED' ? 'Escalated' : 'Open';
  const severity = genWarroomSeverity === 'AUTO' ? (status === 'RESOLVED' ? '🟢' : '🔴') : genWarroomSeverity;
  const source = genWarroomSource === 'AUTO' ? category : genWarroomSource;

  const subject = `Pelaporan ${category} - ${targetTitle}${status === 'RESOLVED' ? ' (UP)' : ''}`;
  const body = `${greeting}\n\nDapat kami infokan bahwa pada Pukul ${activeTime} layanan ${targetTitle} ${stateWord} dengan rincian:\n\n${cleanedRaw}\n\nDemikian disampaikan, atas respon dan tindaklanjutnya diucapkan terimakasih.\n\nRegards,\n${pic}`;
  const warroomBody = `Dear IT Specialist Support BPJS Ketenagakerjaan,\n\nTicket No: ${genTicketNo.trim() || '-'}\nIssue: Pada pukul ${activeTime} ${targetTitle} ${stateWord}.\n\n${cleanedRaw}\n\nSeverity : ${severity}\nSource: ${source}\nMonitoring Category: ${category}\nAlert Time: ${genWarroomAlertTime.trim() || times.fullEarliest}\nStatus: ${statusLabel}`;

  return { category, detectedTime: activeTime, earliestTime: times.earliest, latestTime: times.latest, fullAlertTime: times.fullEarliest, subject, body, warroomBody, warDefaults: { source, severity, statusLabel } };
}

/* ===== RENDER VIEWS ===== */
function renderStats() {
  const openCount = DATA.templates.filter(t => t.status === 'OPEN').length;
  const escCount = DATA.templates.filter(t => t.status === 'ESCALATED').length;
  const resCount = DATA.templates.filter(t => t.status === 'RESOLVED').length;
  const warCount = DATA.templates.filter(t => t.status === 'WARROOM').length;
  const cards = [
    { key: 'GENERATOR', label: 'Auto Generator', value: '⚡ Instan', sub: 'Email/Grup + WAG Warroom', badge: 'OTOMATIS', badgeClass: 'badge-cat' },
    { key: 'OPEN', label: 'Template OPEN', value: openCount, sub: 'Target Reporting ≤ 4 Menit', badge: 'OPEN', badgeClass: 'badge-OPEN' },
    { key: 'ESCALATED', label: 'Template ESCALATED', value: escCount, sub: 'Setelah Open Langsung Escalated', badge: 'ESCALATED', badgeClass: 'badge-ESCALATED' },
    { key: 'RESOLVED', label: 'Template RESOLVED', value: resCount, sub: 'Target Response ≤ 13 Menit', badge: 'RESOLVED', badgeClass: 'badge-RESOLVED' },
    { key: 'WARROOM', label: 'Template WARROOM', value: warCount, sub: 'Broadcast ke WAG Warroom', badge: 'WARROOM', badgeClass: 'badge-WARROOM' },
    { key: 'KPI_VENDOR', label: 'KPI SLA Vendor', value: '🎯 Target 95%', sub: 'Upload CSV SIMFONI & Event', badge: 'CSV → XLSX', badgeClass: 'badge-RESOLVED' },
    { key: 'ACCOUNTS', label: 'Akun & Tools', value: DATA.team_accounts.length + DATA.tool_credentials.length, sub: '12 Tim ITCC & 5 Tools', badge: 'AKSES', badgeClass: 'badge-cat' }
  ];
  document.getElementById('statsGrid').innerHTML = cards.map(c => `
    <div class="stat-card ${currentTab === c.key ? 'active' : ''}" onclick="setTab('${c.key}')">
      <div>
        <div class="stat-label">${c.label}</div>
        <div class="stat-value">${c.value}</div>
        <div class="stat-sub">${c.sub}</div>
      </div>
      <span class="stat-badge ${c.badgeClass}">${c.badge}</span>
    </div>`).join('');
}

function renderTabs() {
  const tabs = [
    { key: 'GENERATOR', label: '⚡ Generator Otomatis', count: null },
    { key: 'ALL', label: 'Semua Template', count: DATA.templates.length },
    { key: 'OPEN', label: '🔴 OPEN', count: DATA.templates.filter(t => t.status === 'OPEN').length },
    { key: 'ESCALATED', label: '🟠 ESCALATED', count: DATA.templates.filter(t => t.status === 'ESCALATED').length },
    { key: 'RESOLVED', label: '🟢 RESOLVED', count: DATA.templates.filter(t => t.status === 'RESOLVED').length },
    { key: 'WARROOM', label: '💬 WARROOM', count: DATA.templates.filter(t => t.status === 'WARROOM').length },
    { key: 'KPI_VENDOR', label: '🎯 KPI SLA Vendor', count: null },
    { key: 'ACCOUNTS', label: '🔐 Akun & Kredensial', count: DATA.team_accounts.length + DATA.tool_credentials.length }
  ];
  document.getElementById('statusTabs').innerHTML = tabs.map(t => `
    <button class="tab-btn ${currentTab === t.key ? 'active' : ''}" onclick="setTab('${t.key}')">
      ${t.label}${t.count !== null ? `<span class="tab-count">${t.count}</span>` : ''}
    </button>`).join('');

  const showFilter = ['ALL', 'OPEN', 'ESCALATED', 'RESOLVED', 'WARROOM'].includes(currentTab);
  document.getElementById('categoryBar').style.display = showFilter ? 'flex' : 'none';
  document.getElementById('searchContainer').style.display = showFilter ? 'block' : 'none';
  if (showFilter) {
    document.getElementById('categoryBar').innerHTML = `<span class="category-label">Filter Sistem:</span>` +
      CATEGORIES.map(cat => `<button class="cat-pill ${currentCategory === cat ? 'active' : ''}" onclick="setCategory('${cat}')">${cat}</button>`).join('');
  }
}

function renderGeneratorView() {
  const result = generateReport(genRawInput, genStatus, genCategory, genCustomTime, getFullPicSignature());
  const roleMembers = DATA.pic_roles[genRole] || [];
  document.getElementById('mainContent').innerHTML = `
    <div class="gen-grid">
      <div class="panel-card">
        <div class="panel-header">
          <h2>📥 1. Paste Data Alert / Monitoring</h2>
          <button class="btn" onclick="genRawInput='';genTicketNo='';renderGeneratorView();">🗑️ Kosongkan</button>
        </div>
        <div class="panel-body">
          <div>
            <label class="form-label">Pilih Status Laporan</label>
            <div class="status-switcher">
              ${['OPEN', 'ESCALATED', 'RESOLVED'].map(st => `<button type="button" class="status-option ${genStatus === st ? 'active-' + st : ''}" onclick="genStatus='${st}';renderGeneratorView();">${st === 'OPEN' ? '🔴 OPEN' : st === 'ESCALATED' ? '🟠 ESCALATED' : '🟢 RESOLVED'}</button>`).join('')}
            </div>
          </div>
          <div class="form-row-3">
            <div>
              <label class="form-label">Kategori</label>
              <select class="select-ctrl" onchange="genCategory=this.value;renderGeneratorView();">
                <option value="AUTO" ${genCategory === 'AUTO' ? 'selected' : ''}>✨ Auto (${result.category})</option>
                ${CATEGORIES.slice(1).map(c => `<option value="${c}" ${genCategory === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="form-label">Role</label>
              <select class="select-ctrl" onchange="genRole=this.value;genPicName=DATA.pic_roles[this.value][0];localStorage.setItem('itcc_selected_role',this.value);renderGeneratorView();">
                ${Object.keys(DATA.pic_roles).map(r => `<option value="${r}" ${genRole === r ? 'selected' : ''}>${r}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="form-label">PIC / Pengirim</label>
              <select class="select-ctrl" onchange="genPicName=this.value;localStorage.setItem('itcc_selected_pic_name',this.value);refreshGen();">
                ${roleMembers.map(n => `<option value="${escapeHtml(n)}" ${genPicName === n ? 'selected' : ''}>${escapeHtml(n)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
              <label class="form-label" style="margin:0;">Log Alert</label>
              <div class="sample-bar">
                ${Object.keys(SAMPLE_LOGS).map(k => `<button type="button" class="sample-chip" onclick="genRawInput=SAMPLE_LOGS['${k}'];renderGeneratorView();">${k}</button>`).join('')}
              </div>
            </div>
            <textarea id="genRawTextarea" class="raw-textarea" oninput="genRawInput=this.value;const t=extractTicketFromRaw(this.value);if(t)genTicketNo=t;refreshGen();">${escapeHtml(genRawInput)}</textarea>
            <div class="meta-counter" id="inputCounter">${genRawInput.length} karakter</div>
          </div>
        </div>
      </div>

      <div class="output-stack">
        <div class="panel-card">
          <div class="panel-header">
            <div class="detected-pills">
              <h2>📧 2A. Hasil Email / Grup</h2>
              <span class="badge badge-${genStatus}">${genStatus}</span>
              <span class="badge badge-cat">${escapeHtml(result.category)}</span>
            </div>
            <button type="button" class="btn btn-primary" onclick="copyText('Subject : '+document.getElementById('genSubjectOutput').value+'\\n\\n'+document.getElementById('genBodyOutput').value,'Subject + Isi disalin!')">📋 Copy Subject + Isi (Ctrl+Enter)</button>
          </div>
          <div class="panel-body">
            <div class="subject-box">
              <input id="genSubjectOutput" class="subject-input" value="${escapeHtml(result.subject)}" />
              <button type="button" class="btn btn-primary" onclick="copyText(document.getElementById('genSubjectOutput').value,'Subject disalin!')">📋 Copy</button>
            </div>
            <textarea id="genBodyOutput" class="output-textarea">${escapeHtml(result.body)}</textarea>
          </div>
        </div>

        <div class="panel-card" style="border-color:var(--war-border);">
          <div class="panel-header">
            <div class="detected-pills">
              <h2>💬 2B. Hasil WAG Warroom</h2>
              <span class="badge badge-WARROOM">WAG WARROOM</span>
            </div>
            <button type="button" class="btn btn-warroom" onclick="copyText(document.getElementById('genWarroomOutput').value,'Pesan WAG Warroom disalin!')">📋 Copy Warroom</button>
          </div>
          <div class="panel-body">
            <div class="warroom-fields-box">
              <div class="form-row-3">
                <input class="input-ctrl" placeholder="Ticket No (cth: 1402494)" value="${escapeHtml(genTicketNo)}" oninput="genTicketNo=this.value;refreshGen();" />
                <input class="input-ctrl" placeholder="Alert Time (opsional)" value="${escapeHtml(genWarroomAlertTime)}" oninput="genWarroomAlertTime=this.value;refreshGen();" />
                <select class="select-ctrl" onchange="genWarroomSeverity=this.value;refreshGen();">
                  <option value="AUTO" ${genWarroomSeverity === 'AUTO' ? 'selected' : ''}>✨ Auto (${result.warDefaults.severity})</option>
                  <option value="🔴">🔴 Critical</option>
                  <option value="🟠">🟠 Warning</option>
                  <option value="🟢">🟢 Clear</option>
                </select>
              </div>
            </div>
            <textarea id="genWarroomOutput" class="output-textarea warroom-box">${escapeHtml(result.warroomBody)}</textarea>
          </div>
        </div>
      </div>
    </div>`;
}

function refreshGen() {
  const r = generateReport(genRawInput, genStatus, genCategory, genCustomTime, getFullPicSignature());
  const subj = document.getElementById('genSubjectOutput');
  const body = document.getElementById('genBodyOutput');
  const war = document.getElementById('genWarroomOutput');
  const cnt = document.getElementById('inputCounter');
  if (subj) subj.value = r.subject;
  if (body) body.value = r.body;
  if (war) war.value = r.warroomBody;
  if (cnt) cnt.textContent = `${genRawInput.length} karakter`;
}

function renderTemplatesView() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = DATA.templates.filter(t => {
    if (currentTab !== 'ALL' && t.status !== currentTab) return false;
    if (currentCategory !== 'Semua' && t.category !== currentCategory) return false;
    if (!q) return true;
    return [t.title, t.category, t.target, t.pic, editedContents[t.id] ?? t.content].some(s => s.toLowerCase().includes(q));
  });
  if (!filtered.length) {
    document.getElementById('mainContent').innerHTML = `<div class="empty-state"><h3>Tidak ada template yang cocok</h3><p>Ubah kata kunci pencarian atau filter kategori.</p></div>`;
    return;
  }
  document.getElementById('mainContent').innerHTML = `<div class="templates-grid">${filtered.map(t => {
    const val = editedContents[t.id] ?? t.content;
    const isEditing = !!editingState[t.id];
    const isMod = editedContents[t.id] !== undefined && editedContents[t.id] !== t.content;
    return `<article class="tpl-card">
      <div class="tpl-header">
        <div>
          <div class="tpl-badges">
            <span class="badge badge-${t.status}">${t.status}</span>
            <span class="badge badge-cat">${escapeHtml(t.category)}</span>
            ${isMod ? '<span class="badge badge-ESCALATED">Diedit</span>' : ''}
          </div>
          <div class="tpl-title">${escapeHtml(t.title)}</div>
          <div class="tpl-meta">Target: <strong>${escapeHtml(t.target)}</strong> &bull; ${escapeHtml(t.pic)}</div>
        </div>
        <div class="tpl-actions">
          ${isMod ? `<button class="btn" onclick="resetTemplate('${t.id}')">↺ Reset</button>` : ''}
          <button class="btn" onclick="toggleEdit('${t.id}')">${isEditing ? '✅ Selesai' : '✏️ Edit'}</button>
          <button class="btn ${t.status === 'WARROOM' ? 'btn-warroom' : 'btn-primary'}" onclick="copyTemplate('${t.id}')">📋 Copy</button>
        </div>
      </div>
      <div class="tpl-body">${isEditing ? `<textarea class="tpl-textarea" oninput="updateTemplateText('${t.id}',this.value)">${escapeHtml(val)}</textarea>` : `<pre class="tpl-pre">${escapeHtml(val)}</pre>`}</div>
    </article>`;
  }).join('')}</div>`;
}

function renderAccountsView() {
  document.getElementById('mainContent').innerHTML = `
    <div class="accounts-grid">
      <div class="panel-card">
        <div class="panel-header">
          <h2>👥 Akun Team ITCC</h2>
          <button class="btn" onclick="copyAllTeamAccounts()">Salin Semua</button>
        </div>
        <table class="data-table">
          <thead><tr><th>No</th><th>Nama</th><th>Kode Akun</th><th>Aksi</th></tr></thead>
          <tbody>${DATA.team_accounts.map((a, i) => `<tr><td>${i + 1}</td><td><strong>${escapeHtml(a.name)}</strong></td><td><span class="mono-pill">${escapeHtml(a.code)}</span></td><td><button class="btn" onclick="copyText('${a.code}','ID ${a.name} disalin!')">Salin</button></td></tr>`).join('')}</tbody>
        </table>
      </div>
      <div class="panel-card">
        <div class="panel-header">
          <h2>🔑 Kredensial Monitoring Tools</h2>
          <button class="btn" onclick="togglePasswords()">${showPasswords ? '🙈 Sembunyikan' : '👁️ Tampilkan'}</button>
        </div>
        <table class="data-table">
          <thead><tr><th>Tool</th><th>Username</th><th>Password</th><th>Aksi</th></tr></thead>
          <tbody>${DATA.tool_credentials.map(i => `<tr><td><strong>${escapeHtml(i.tool)}</strong></td><td><span class="mono-pill">${escapeHtml(i.username)}</span></td><td><span class="mono-pill">${showPasswords ? escapeHtml(i.password) : '••••••••'}</span></td><td><button class="btn btn-primary" onclick="copyText('${i.password}','Password ${i.tool} disalin!')">Pass</button></td></tr>`).join('')}</tbody>
        </table>
      </div>
    </div>`;
}

function renderKpiView() {
  document.getElementById('mainContent').innerHTML = `
    <div class="panel-card">
      <div class="panel-header"><h2>🎯 Perhitungan KPI SLA Vendor</h2></div>
      <div class="panel-body"><p>Silakan gunakan fitur upload CSV SIMFONI &amp; Event Management (membutuhkan pustaka SheetJS).</p></div>
    </div>`;
}

/* ===== INISIALISASI GLOBAL & SHORTCUT ===== */
document.addEventListener('DOMContentLoaded', () => {
  // Restore tema
  const savedTheme = localStorage.getItem('itcc_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  const themeBtn = document.getElementById('themeToggle');
  const updateThemeBtn = () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.textContent = isDark ? '☀️ Mode Terang' : '🌓 Mode Gelap';
  };
  updateThemeBtn();
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('itcc_theme', next);
    updateThemeBtn();
  });

  // Search box
  const searchInput = document.getElementById('searchInput');
  const clearSearch = document.getElementById('clearSearch');
  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    clearSearch.style.display = searchQuery ? 'block' : 'none';
    renderTemplatesView();
  });
  clearSearch.addEventListener('click', () => {
    searchQuery = '';
    searchInput.value = '';
    clearSearch.style.display = 'none';
    renderTemplatesView();
  });

  // Live clock WIB
  const clockEl = document.getElementById('liveClock');
  const tick = () => {
    const now = new Date().toLocaleTimeString('id-ID', { timeZone: 'Asia/Jakarta', hour12: false });
    if (clockEl) clockEl.textContent = `${now} WIB`;
  };
  tick();
  setInterval(tick, 1000);

  // Scroll to top button
  const scrollBtn = document.getElementById('scrollTopBtn');
  window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('show', window.scrollY > 300);
  });
  scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (document.getElementById('searchContainer').style.display !== 'none') {
        searchInput.focus();
      }
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && currentTab === 'GENERATOR') {
      const s = document.getElementById('genSubjectOutput')?.value || '';
      const b = document.getElementById('genBodyOutput')?.value || '';
      if (s || b) copyText(`Subject : ${s}\n\n${b}`, 'Subject + Isi disalin!');
    }
  });

  setTab('GENERATOR');
});