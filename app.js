/* ===== KONFIGURASI GOOGLE DRIVE (Apps Script Web App) ===== */
const DEFAULT_GAS_DRIVE_URL = "https://script.google.com/macros/s/AKfycbzejGLcTFymAUZN4uim3YRKSlb9Uv0lPDkwVBV3NBWVMpXg9wwaiaDRwd0pVJoUF1aOWQ/exec";

function getGasDriveUrl() {
  return localStorage.getItem('itcc_gas_drive_url') || DEFAULT_GAS_DRIVE_URL;
}

/* ===== DAFTAR PERSONEL & JABATAN RESMI ITCC ===== */
const HO_PERSONNEL = [
  { name: "Auli Stanza", role: "SPV" },
  { name: "Sigit Febrianto", role: "ITCC Support Lead" },
  { name: "L. Akrama", role: "ITCC Support Lead" },
  { name: "Ausha J.", role: "ITCC Support Lead" },
  { name: "Agung", role: "ITCC Support Lead (Backup)" },
  { name: "Ade Jumanta", role: "ITCC Support Lead (Backup)" },
  { name: "A. Baihaqi", role: "ITCC Support Lead (Backup)" },
  { name: "Marcelino M.", role: "ITCC Support Lead (Backup)" },
  { name: "Samuel S.", role: "ITCC Support" },
  { name: "Jeremi Hesekiel", role: "ITCC Support" },
  { name: "Rinaldy W.", role: "ITCC Support" },
  { name: "Fahmi Hidayat", role: "ITCC Support (Backup)" },
  { name: "Hadi Angga", role: "ITCC Support (Backup)" },
  { name: "Eka Ari", role: "ITCC Support (Backup)" },
  { name: "Syahreza", role: "ITCC Support (Backup)" }
];

/* ===== 3 SHIFT RESMI ===== */
const HO_SHIFTS = [
  { id: "PAGI", label: "Shift Pagi (06:00 - 15:00)" },
  { id: "SIANG", label: "Shift Siang (14:00 - 23:00)" },
  { id: "MALAM", label: "Shift Malam (22:00 - 07:00)" }
];

function detectCurrentShift() {
  const h = new Date().getHours();
  if (h >= 6 && h < 14) return "Shift Pagi (06:00 - 15:00)";
  if (h >= 14 && h < 22) return "Shift Siang (14:00 - 23:00)";
  return "Shift Malam (22:00 - 07:00)";
}

function getNextShift(shiftLabel) {
  if (shiftLabel.includes("Pagi")) return "Shift Siang (14:00 - 23:00)";
  if (shiftLabel.includes("Siang")) return "Shift Malam (22:00 - 07:00)";
  return "Shift Pagi (06:00 - 15:00)";
}

function formatIndoDate(date = new Date()) {
  return date.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });
}

/* ===== DATA TEMPLATE & AKUN ===== */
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
    "ITCC Support": ["Samuel S.", "Jeremi Hesekiel", "Rinaldy W.", "Fahmi Hidayat", "Hadi Angga", "Eka Ari", "Syahreza"],
    "ITCC Support Lead": ["Sigit Febrianto", "L. Akrama", "Ausha J.", "Agung", "Ade Jumanta", "A. Baihaqi", "Marcelino M."],
    "SPV": ["Auli Stanza"]
  },
  templates: [
    { id: "open-1", status: "OPEN", source: "Eka 1.txt", category: "Elastic", title: "Elastic2 - jssipp_menu", target: "IT Specialist Support", pic: "Eka Ari - ITCC Support (Backup)", note: "", content: `Dear IT Specialist Support BPJS Ketenagakerjaan,\n\nDapat kami infokan bahwa pada pukul 00:35 [jssipp_menu] terpantau DOWN dengan rincian sebagai :\n\njssipp_menu\nFunction Name\tRunning Count\t1% Baseline\n/GetDataKuisioner\t93\t100.00\n\nDemikian disampaikan, atas respon dan tindaklanjutnya diucapkan terimakasih.\n\nRegards,\nEka Ari - ITCC Support (Backup)` },
    { id: "open-2", status: "OPEN", source: "Eka 1.txt", category: "Network", title: "Network - 103 KCP Manokwari Esau Sesa", target: "IT Specialist Support", pic: "Eka Ari - ITCC Support (Backup)", note: "", content: `subjek : Pelaporan Network Monitoring 103 KCP Manokwari Esau Sesa\n\nDear IT Specialist Support BPJS Ketenagakerjaan,\n\nDapat kami infokan bahwa layanan di 103 KCP Manokwari Esau Sesa pada Pukul 23:03:00 PM terpantau DOWN.\n\nRegards,\nEka Ari - ITCC Support (Backup)` },
    { id: "esc-1", status: "ESCALATED", source: "Eka 2.txt", category: "Elastic", title: "Elastic2 - jssipp_menu (Escalated)", target: "@ODD-APPLICATION OPERATION", pic: "Ausha J. - ITCC Support Lead", note: "", content: `Dear All, @ODD-APPLICATION OPERATION\nDapat kami infokan bahwa pada pukul 00:35 [jssipp_menu] masih terpantau Down.\n\nRegards,\nAusha J. - ITCC Support Lead` },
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
let genRole = localStorage.getItem('itcc_selected_role') || 'ITCC Support Lead';
if (!DATA.pic_roles[genRole]) genRole = 'ITCC Support Lead';
let genPicName = localStorage.getItem('itcc_selected_pic_name') || DATA.pic_roles[genRole][0];
if (!DATA.pic_roles[genRole].includes(genPicName)) genPicName = DATA.pic_roles[genRole][0];

// Handover State (Murni tanpa dummy)
const initialFromShift = detectCurrentShift();
let hoState = {
  fromShift: initialFromShift,
  fromDate: formatIndoDate(),
  fromPics: [],
  toShift: getNextShift(initialFromShift),
  toDate: formatIndoDate(),
  toPics: [],
  rows: []
};
try {
  const savedHo = localStorage.getItem('itcc_handover_v2');
  if (savedHo) hoState = JSON.parse(savedHo);
} catch (e) {}

function saveHoState() {
  try { localStorage.setItem('itcc_handover_v2', JSON.stringify(hoState)); } catch (e) {}
}

function getFullPicSignature() { return `${genPicName} - ${genRole}`; }

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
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

/* ===== NAVIGASI ===== */
function setTab(tab) {
  currentTab = tab;
  renderStats();
  renderTabs();
  if (tab === 'GENERATOR') renderGeneratorView();
  else if (tab === 'HANDOVER') renderHandoverView();
  else if (tab === 'ACCOUNTS') renderAccountsView();
  else if (tab === 'KPI_VENDOR') renderKpiView();
  else renderTemplatesView();
}

function setCategory(cat) { currentCategory = cat; renderTabs(); renderTemplatesView(); }
function toggleEdit(id) { editingState[id] = !editingState[id]; renderTemplatesView(); }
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
  if (tpl) copyText(editedContents[id] ?? tpl.content, `Template "${tpl.title}" disalin!`);
}
function togglePasswords() { showPasswords = !showPasswords; renderAccountsView(); }
function copyAllTeamAccounts() {
  copyText(DATA.team_accounts.map(a => `${a.name}: ${a.code}`).join('\n'), 'Semua ID akun team disalin!');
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
  if (m.length > 0) return { latest: m[0][1].trim(), earliest: m[m.length - 1][1].trim(), fullEarliest: m[m.length - 1][1].trim() };
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  const fallback = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  return { latest: fallback, earliest: fallback, fullEarliest: fallback };
}

function getEscalatedGreeting(category) {
  if (category === 'Network') return 'Dear All, @ODD-NETWORK OPERATION';
  if (category === 'URL Monitoring' || category === 'Elastic') return 'Dear All, @ODD-APPLICATION OPERATION';
  if (category === 'AppMan / Server') return 'Dear All, @ODD-DC/DRC SYSTEM SERVER';
  return 'Dear All, @ODD-OPERATION';
}

function generateReport(rawText, status, catOverride, customTime, pic) {
  const cleanedRaw = cleanRawAlertText(rawText);
  if (!cleanedRaw) return { category: 'Network', detectedTime: '', earliestTime: '', latestTime: '', fullAlertTime: '', subject: '', body: '', warroomBody: '', warDefaults: { source: 'PRTG', severity: '🔴', statusLabel: 'Open' } };
  const category = catOverride === 'AUTO' ? detectCategory(cleanedRaw) : catOverride;
  const times = extractTimestamps(cleanedRaw);
  const activeTime = customTime.trim() || times.earliest;
  const lines = cleanedRaw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const targetTitle = lines[0] || category;

  const greeting = status === 'ESCALATED'
    ? getEscalatedGreeting(category)
    : 'Dear IT Specialist Support BPJS Ketenagakerjaan,';

  const stateWord = status === 'RESOLVED' ? 'sudah terpantau UP / Normal' : status === 'ESCALATED' ? 'masih terpantau alert / DOWN' : 'terpantau alert / DOWN';
  const statusLabel = status === 'RESOLVED' ? 'Resolved' : status === 'ESCALATED' ? 'Escalated' : 'Open';
  const severity = genWarroomSeverity === 'AUTO' ? (status === 'RESOLVED' ? '🟢' : '🔴') : genWarroomSeverity;
  const source = genWarroomSource === 'AUTO' ? category : genWarroomSource;
  const subject = `Pelaporan ${category} - ${targetTitle}${status === 'RESOLVED' ? ' (UP)' : ''}`;
  const body = `${greeting}\n\nDapat kami infokan bahwa pada Pukul ${activeTime} layanan ${targetTitle} ${stateWord} dengan rincian:\n\n${cleanedRaw}\n\nDemikian disampaikan, atas respon dan tindaklanjutnya diucapkan terimakasih.\n\nRegards,\n${pic}`;
  const warroomBody = `Dear IT Specialist Support BPJS Ketenagakerjaan,\n\nTicket No: ${genTicketNo.trim() || '-'}\nIssue: Pada pukul ${activeTime} ${targetTitle} ${stateWord}.\n\n${cleanedRaw}\n\nSeverity : ${severity}\nSource: ${source}\nMonitoring Category: ${category}\nAlert Time: ${genWarroomAlertTime.trim() || times.fullEarliest}\nStatus: ${statusLabel}`;
  return { category, detectedTime: activeTime, earliestTime: times.earliest, latestTime: times.latest, fullAlertTime: times.fullEarliest, subject, body, warroomBody, warDefaults: { source, severity, statusLabel } };
}

/* ===== STATS & TABS ===== */
function renderStats() {
  const openCount = DATA.templates.filter(t => t.status === 'OPEN').length;
  const escCount = DATA.templates.filter(t => t.status === 'ESCALATED').length;
  const resCount = DATA.templates.filter(t => t.status === 'RESOLVED').length;
  const warCount = DATA.templates.filter(t => t.status === 'WARROOM').length;
  const cards = [
    { key: 'GENERATOR', label: 'Auto Generator', value: '⚡ Instan', sub: 'Email/Grup + WAG Warroom', badge: 'OTOMATIS', badgeClass: 'badge-cat' },
    { key: 'HANDOVER', label: 'Handover Shift', value: `${hoState.rows.length} Tiket`, sub: 'Auto-Save Google Drive', badge: 'XLSX', badgeClass: 'badge-RESOLVED' },
    { key: 'OPEN', label: 'Template OPEN', value: openCount, sub: 'Target Reporting ≤ 4 Menit', badge: 'OPEN', badgeClass: 'badge-OPEN' },
    { key: 'ESCALATED', label: 'Template ESCALATED', value: escCount, sub: 'Setelah Open Langsung Escalated', badge: 'ESCALATED', badgeClass: 'badge-ESCALATED' },
    { key: 'RESOLVED', label: 'Template RESOLVED', value: resCount, sub: 'Target Response ≤ 13 Menit', badge: 'RESOLVED', badgeClass: 'badge-RESOLVED' },
    { key: 'WARROOM', label: 'Template WARROOM', value: warCount, sub: 'Broadcast ke WAG Warroom', badge: 'WARROOM', badgeClass: 'badge-WARROOM' },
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
    { key: 'HANDOVER', label: '📋 Handover Shift', count: hoState.rows.length },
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

/* ===== VIEW: GENERATOR ===== */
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
              <label class="form-label">Jabatan</label>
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

/* ===== VIEW: HANDOVER SHIFT ===== */
function formatPicLabel(p) { return `${p.name} - ${p.role}`; }

function toggleHoPic(side, name, role) {
  const label = `${name} - ${role}`;
  const key = side === 'from' ? 'fromPics' : 'toPics';
  const idx = hoState[key].indexOf(label);
  if (idx >= 0) hoState[key].splice(idx, 1);
  else hoState[key].push(label);
  saveHoState();
  renderHandoverView();
}

function setGasDriveUrl() {
  const url = prompt("Tempel Web App URL Google Apps Script (kosongkan untuk reset ke default):", getGasDriveUrl());
  if (url === null) return;
  if (url.trim()) localStorage.setItem('itcc_gas_drive_url', url.trim());
  else localStorage.removeItem('itcc_gas_drive_url');
  showToast("URL Google Drive diperbarui!");
  renderHandoverView();
}

function renderHandoverView() {
  const escalatedCount = hoState.rows.filter(r => r.status === 'Escalated').length;
  const resolvedCount = hoState.rows.filter(r => r.status === 'Resolved').length;
  const defaultPicInput = hoState.fromPics.length > 0 ? hoState.fromPics.join(', ') : "";

  document.getElementById('mainContent').innerHTML = `
    <div class="output-stack">
      <div class="panel-card">
        <div class="panel-header">
          <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
            <h2>📋 Handover Shift ITCC</h2>
            <span class="badge badge-ESCALATED">Escalated (Persisten): ${escalatedCount}</span>
            <span class="badge badge-RESOLVED">Resolved Shift Ini: ${resolvedCount}</span>
            <span class="drive-status" onclick="setGasDriveUrl()" style="cursor:pointer;" title="Klik untuk ubah URL Web App Drive">
              🟢 Drive Terhubung
            </span>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="btn btn-warroom" onclick="copyHandoverWA()">💬 Copy Teks WAG</button>
            <button type="button" class="btn btn-excel" onclick="downloadAndSyncDrive()">📥 Download &amp; Simpan ke Drive</button>
            <button type="button" class="btn" onclick="carryOverNextShift()" title="Bersihkan Resolved, pertahankan semua tiket Escalated">🔄 Carry-Over Shift</button>
          </div>
        </div>
        <div class="panel-body">
          <div class="ho-meta-grid">
            <div class="ho-box">
              <div class="form-label" style="margin:0;">Shift Pengirim (Kiri - Header A2:A3)</div>
              <div class="form-row-2">
                <select class="select-ctrl" onchange="hoState.fromShift=this.value;hoState.toShift=getNextShift(this.value);saveHoState();renderHandoverView();">
                  ${HO_SHIFTS.map(s => `<option value="${s.label}" ${hoState.fromShift === s.label ? 'selected' : ''}>${s.label}</option>`).join('')}
                </select>
                <input class="input-ctrl" placeholder="Tanggal (cth: Selasa, 22 Des 2026)" value="${escapeHtml(hoState.fromDate)}" oninput="hoState.fromDate=this.value;saveHoState();" />
              </div>
              <div style="font-size:11px;font-weight:700;color:var(--text-soft);">Pilih PIC Shift Pengirim:</div>
              <div class="ho-pic-picker">
                ${HO_PERSONNEL.map(p => {
                  const lbl = formatPicLabel(p);
                  const sel = hoState.fromPics.includes(lbl);
                  return `<span class="ho-pic-chip ${sel ? 'selected' : ''}" onclick="toggleHoPic('from','${p.name}','${p.role}')">${p.name} <small>${p.role}</small></span>`;
                }).join('')}
              </div>
            </div>

            <div class="ho-box">
              <div class="form-label" style="margin:0;">Shift Penerima (Kanan - Header G2:G3)</div>
              <div class="form-row-2">
                <select class="select-ctrl" onchange="hoState.toShift=this.value;saveHoState();">
                  ${HO_SHIFTS.map(s => `<option value="${s.label}" ${hoState.toShift === s.label ? 'selected' : ''}>${s.label}</option>`).join('')}
                </select>
                <input class="input-ctrl" placeholder="Tanggal (cth: Selasa, 22 Des 2026)" value="${escapeHtml(hoState.toDate)}" oninput="hoState.toDate=this.value;saveHoState();" />
              </div>
              <div style="font-size:11px;font-weight:700;color:var(--text-soft);">Pilih PIC Shift Penerima:</div>
              <div class="ho-pic-picker">
                ${HO_PERSONNEL.map(p => {
                  const lbl = formatPicLabel(p);
                  const sel = hoState.toPics.includes(lbl);
                  return `<span class="ho-pic-chip ${sel ? 'selected' : ''}" onclick="toggleHoPic('to','${p.name}','${p.role}')">${p.name} <small>${p.role}</small></span>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-header"><h2>➕ Tambah Tiket (Escalated / Resolved)</h2></div>
        <div class="panel-body">
          <div class="ho-form-grid">
            <div>
              <label class="form-label">Ticket</label>
              <input id="hoTicket" class="input-ctrl" placeholder="1416140" />
            </div>
            <div>
              <label class="form-label">Alert Time</label>
              <input id="hoAlert" class="input-ctrl" placeholder="YYYY-MM-DD HH:mm:ss" />
            </div>
            <div>
              <label class="form-label">Green Time (Opsional)</label>
              <input id="hoGreen" class="input-ctrl" placeholder="Isi jika Resolved" />
            </div>
            <div>
              <label class="form-label">Tools</label>
              <select id="hoTools" class="select-ctrl">
                <option value="OTIMON">OTIMON</option>
                <option value="Appman">Appman</option>
                <option value="Elastic">Elastic</option>
                <option value="Cloudera">Cloudera</option>
                <option value="Dynatrace">Dynatrace</option>
              </select>
            </div>
            <div>
              <label class="form-label">Status</label>
              <select id="hoStatus" class="select-ctrl">
                <option value="Escalated">Escalated</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>
            <div>
              <label class="form-label">PIC Shift</label>
              <input id="hoPic" class="input-ctrl" placeholder="Otomatis dari PIC Pengirim" value="${escapeHtml(defaultPicInput)}" />
            </div>
            <button type="button" class="btn btn-primary" style="height:41px;" onclick="addHandoverRow()">+ Tambah</button>
          </div>
          <div>
            <label class="form-label">Gangguan / Deskripsi Issue</label>
            <input id="hoGangguan" class="input-ctrl" placeholder="Contoh: Pelaporan Network Monitoring ..." />
          </div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-header">
          <h2>📄 Daftar Handover Aktif (Escalated selalu tersimpan sampai Resolved)</h2>
        </div>
        <div class="panel-body">
          <div class="ho-table-wrap">
            <table class="ho-table">
              <thead>
                <tr>
                  <th style="width:45px;">NO</th>
                  <th style="width:105px;">Ticket</th>
                  <th style="width:160px;">Alert time</th>
                  <th style="width:160px;">Green Time</th>
                  <th>Gangguan</th>
                  <th style="width:100px;">Tools</th>
                  <th style="width:120px;">Status</th>
                  <th style="width:200px;">Pic</th>
                  <th style="width:85px;">Aksi</th>
                </tr>
              </thead>
              <tbody>
                ${hoState.rows.length === 0 ? `<tr><td colspan="9" style="text-align:center;padding:28px;color:var(--text-soft);">Belum ada tiket pada shift ini. Tambahkan tiket Escalated atau Resolved di atas.</td></tr>` :
                  hoState.rows.map((r, i) => `
                  <tr class="${r.status === 'Escalated' ? 'row-escalated' : ''}">
                    <td>${i + 1}</td>
                    <td><strong>${escapeHtml(r.ticket)}</strong></td>
                    <td><span class="mono-pill" style="font-size:11px;">${escapeHtml(r.alertTime)}</span></td>
                    <td>${r.greenTime ? `<span class="mono-pill" style="font-size:11px;">${escapeHtml(r.greenTime)}</span>` : '-'}</td>
                    <td>${escapeHtml(r.gangguan)}</td>
                    <td><span class="badge badge-cat">${escapeHtml(r.tools)}</span></td>
                    <td>
                      <select class="select-ctrl" style="height:32px;font-size:11.5px;padding:4px 8px;" onchange="updateHoRowStatus(${i}, this.value)">
                        <option value="Escalated" ${r.status === 'Escalated' ? 'selected' : ''}>Escalated</option>
                        <option value="Resolved" ${r.status === 'Resolved' ? 'selected' : ''}>Resolved</option>
                      </select>
                    </td>
                    <td style="font-size:11.5px;">${escapeHtml(r.pic)}</td>
                    <td>
                      ${r.status === 'Escalated'
                        ? `<button type="button" class="btn" style="padding:4px 8px;font-size:11px;opacity:0.55;cursor:not-allowed;" title="Ubah ke Resolved dulu untuk menghapus">🔒</button>`
                        : `<button type="button" class="btn" style="padding:4px 8px;font-size:11px;" onclick="deleteHandoverRow(${i})">Hapus</button>`}
                    </td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>`;
}

function addHandoverRow() {
  const ticket = document.getElementById('hoTicket').value.trim();
  const alertTime = document.getElementById('hoAlert').value.trim() || new Date().toISOString().slice(0, 19).replace('T', ' ');
  const greenTime = document.getElementById('hoGreen').value.trim();
  const gangguan = document.getElementById('hoGangguan').value.trim();
  const tools = document.getElementById('hoTools').value;
  const status = document.getElementById('hoStatus').value;
  const pic = document.getElementById('hoPic').value.trim() || hoState.fromPics.join(', ') || '-';
  if (!ticket || !gangguan) { showToast('No Ticket dan Gangguan wajib diisi!'); return; }
  hoState.rows.push({ ticket, alertTime, greenTime: status === 'Resolved' ? greenTime : '', gangguan, tools, status, pic });
  saveHoState(); renderStats(); renderTabs(); renderHandoverView();
  showToast(`Tiket ${ticket} (${status}) ditambahkan!`);
}

function updateHoRowStatus(idx, newStatus) {
  hoState.rows[idx].status = newStatus;
  if (newStatus === 'Resolved' && !hoState.rows[idx].greenTime) {
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    hoState.rows[idx].greenTime = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  } else if (newStatus === 'Escalated') {
    hoState.rows[idx].greenTime = '';
  }
  saveHoState(); renderStats(); renderTabs(); renderHandoverView();
}

function deleteHandoverRow(idx) {
  if (hoState.rows[idx].status === 'Escalated') {
    showToast('Tiket Escalated tidak boleh dihapus sebelum di-update ke Resolved!');
    return;
  }
  hoState.rows.splice(idx, 1);
  saveHoState(); renderStats(); renderTabs(); renderHandoverView();
  showToast('Baris tiket Resolved dihapus');
}

function carryOverNextShift() {
  const escalatedOnly = hoState.rows.filter(r => r.status === 'Escalated');
  const resolvedCount = hoState.rows.length - escalatedOnly.length;
  if (!confirm(`Carry-Over ke shift berikutnya?\n\n- ${resolvedCount} tiket Resolved akan dibersihkan (pastikan sudah di-download/simpan ke Drive).\n- ${escalatedOnly.length} tiket Escalated TETAP DIBAWA ke shift berikutnya.`)) return;
  hoState.fromShift = hoState.toShift;
  hoState.fromDate = hoState.toDate;
  hoState.fromPics = [...hoState.toPics];
  hoState.toShift = getNextShift(hoState.fromShift);
  hoState.toPics = [];
  hoState.rows = escalatedOnly;
  saveHoState(); renderStats(); renderTabs(); renderHandoverView();
  showToast(`Carry-over selesai! ${escalatedOnly.length} tiket Escalated tetap aktif.`);
}

function copyHandoverWA() {
  const esc = hoState.rows.filter(r => r.status === 'Escalated');
  const res = hoState.rows.filter(r => r.status === 'Resolved');
  let text = `*LAPORAN HANDOVER SHIFT ITCC*\nDari : ${hoState.fromPics.join(', ') || '-'} (${hoState.fromShift} | ${hoState.fromDate})\nKepada : ${hoState.toPics.join(', ') || '-'} (${hoState.toShift} | ${hoState.toDate})\n----------------------------------------\n*1. TIKET ESCALATED (${esc.length} Tiket - Carry-Over):*\n`;
  text += esc.length ? esc.map((r, i) => `${i + 1}. [${r.ticket}] ${r.gangguan} (${r.tools}) | Alert: ${r.alertTime} | Status: Escalated | PIC: ${r.pic}`).join('\n') : '-';
  text += `\n\n*2. TIKET RESOLVED SHIFT INI (${res.length} Tiket):*\n`;
  text += res.length ? res.map((r, i) => `${i + 1}. [${r.ticket}] ${r.gangguan} (${r.tools}) | Alert: ${r.alertTime} -> Green: ${r.greenTime || '-'} | PIC: ${r.pic}`).join('\n') : '-';
  copyText(text, 'Teks Handover WAG disalin!');
}

function buildHandoverWorkbook() {
  const fromPicText = hoState.fromPics.join(', ') || '-';
  const toPicText = hoState.toPics.join(', ') || '-';
  const sheetData = [
    [],
    [`Kepada : ${fromPicText}`, "", "", "", "", "", `Kepada : ${toPicText}`, ""],
    [`Tgl : ${hoState.fromShift} - ${hoState.fromDate}`, "", "", "", "", "", `Tgl : ${hoState.toShift} - ${hoState.toDate}`, ""],
    ["NO", "Ticket", "Alert time", "Green Time", "Gangguan", "Tools", "Status", "Pic"],
    [],
    []
  ];
  hoState.rows.forEach((r, idx) => {
    sheetData.push([idx + 1, r.ticket, r.alertTime, r.greenTime || "", r.gangguan, r.tools, r.status, r.pic]);
  });
  const ws = XLSX.utils.aoa_to_sheet(sheetData);
  ws['!merges'] = [
    { s: { r: 1, c: 0 }, e: { r: 1, c: 4 } },
    { s: { r: 2, c: 0 }, e: { r: 2, c: 4 } },
    { s: { r: 1, c: 6 }, e: { r: 1, c: 7 } },
    { s: { r: 2, c: 6 }, e: { r: 2, c: 7 } }
  ];
  ws['!cols'] = [{ wch: 5 }, { wch: 12 }, { wch: 21 }, { wch: 21 }, { wch: 55 }, { wch: 12 }, { wch: 14 }, { wch: 32 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Handover_Terbaru");
  return wb;
}

async function downloadAndSyncDrive() {
  if (typeof XLSX === 'undefined') { showToast('Pustaka SheetJS (XLSX) belum siap.'); return; }
  const wb = buildHandoverWorkbook();
  const safeShift = hoState.fromShift.replace(/[()]/g, '').replace(/[\\/:*?"<>|]/g, '-');
  const safeDate = hoState.fromDate.replace(/[\\/:*?"<>|]/g, '');
  const filename = `HO - ${safeShift} - ${safeDate}.xlsx`;

  XLSX.writeFile(wb, filename);

  const driveUrl = getGasDriveUrl();
  try {
    const base64Data = XLSX.write(wb, { bookType: 'xlsx', type: 'base64' });
    showToast('Mengunggah arsip ke Google Drive...');
    const res = await fetch(driveUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'UPLOAD_EXCEL',
        filename,
        mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        base64Data
      })
    });
    const json = await res.json();
    if (json.status === 'SUCCESS') showToast(`✅ Terunduh & tersimpan di Drive: ${json.fileName}`);
    else showToast(`Excel terunduh, gagal upload Drive: ${json.message}`);
  } catch (err) {
    showToast('Excel terunduh, namun koneksi ke Drive gagal.');
  }
}

/* ===== VIEW: TEMPLATES, ACCOUNTS, KPI ===== */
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
      <div class="panel-body"><p>Silakan gunakan fitur upload CSV SIMFONI &amp; Event Management.</p></div>
    </div>`;
}

/* ===== INIT GLOBAL ===== */
document.addEventListener('DOMContentLoaded', () => {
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

  const clockEl = document.getElementById('liveClock');
  const tick = () => {
    const now = new Date().toLocaleTimeString('id-ID', { timeZone: 'Asia/Jakarta', hour12: false });
    if (clockEl) clockEl.textContent = `${now} WIB`;
  };
  tick();
  setInterval(tick, 1000);

  const scrollBtn = document.getElementById('scrollTopBtn');
  window.addEventListener('scroll', () => scrollBtn.classList.toggle('show', window.scrollY > 300));
  scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (document.getElementById('searchContainer').style.display !== 'none') searchInput.focus();
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && currentTab === 'GENERATOR') {
      const s = document.getElementById('genSubjectOutput')?.value || '';
      const b = document.getElementById('genBodyOutput')?.value || '';
      if (s || b) copyText(`Subject : ${s}\n\n${b}`, 'Subject + Isi disalin!');
    }
  });

  setTab('GENERATOR');
});
