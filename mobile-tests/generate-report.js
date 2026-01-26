/*
 * Simple WDIO JSON -> HTML report generator
 * Produces a styled, static HTML at reports/html/index.html
 */
const fs = require('fs');
const path = require('path');

const JSON_DIR = path.join(process.cwd(), 'reports', 'json');
const HTML_DIR = path.join(process.cwd(), 'reports', 'html');
const OUT_FILE = path.join(HTML_DIR, 'index.html');

function ensureDir(dir) {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function readJsonFiles(dir) {
    if (!fs.existsSync(dir)) return [];
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.json'));
    const results = [];
    for (const f of files) {
        try {
            const data = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf-8'));
            results.push(data);
        } catch (e) {
            console.warn(`Skipping invalid JSON: ${f} -> ${e.message}`);
        }
    }
    return results;
}

function normalize(results) {
    const tests = [];
    for (const r of results) {
        const cid = r.cid || r.runner?.cid || 'cid';
        const capabilities = r.capabilities || r.runner?.capabilities || {};
        const device = capabilities.deviceName || capabilities['appium:deviceName'] || capabilities.browserName || 'device';

        const suites = Array.isArray(r.suites) ? r.suites : (r.suites ? Object.values(r.suites) : []);
        for (const s of suites) {
            const suiteTitle = s.title || s.name || 'Suite';
            const suiteTests = Array.isArray(s.tests) ? s.tests : (s.tests ? Object.values(s.tests) : []);
            for (const t of suiteTests) {
                const title = t.title || t.name || 'Test';
                const state = t.state || t.status || (t.error ? 'failed' : 'passed');
                const duration = typeof t.duration === 'number' ? t.duration : (t._duration || 0);
                const error = t.error || t.errors || null;
                tests.push({ cid, device, suiteTitle, title, state, duration, error });
            }
        }

        if (tests.length === 0 && Array.isArray(r.tests)) {
            for (const t of r.tests) {
                const title = t.title || 'Test';
                const state = t.state || t.status || (t.error ? 'failed' : 'passed');
                const duration = typeof t.duration === 'number' ? t.duration : (t._duration || 0);
                const error = t.error || null;
                tests.push({ cid, device, suiteTitle: 'Suite', title, state, duration, error });
            }
        }
    }
    return tests;
}

function summarize(tests) {
    let duration = 0;
    let passed = 0, failed = 0, skipped = 0;
    for (const t of tests) {
        duration += (typeof t.duration === 'number' ? t.duration : 0);
        if (t.state === 'passed') passed++;
        else if (t.state === 'failed') failed++;
        else if (t.state === 'skipped') skipped++;
    }
    return { total: tests.length, passed, failed, skipped, duration };
}

function formatDuration(ms) {
    const s = ms / 1000;
    if (s < 1) return `${ms}ms`;
    if (s < 60) return `${s.toFixed(2)}s`;
    const m = Math.floor(s / 60);
    const rs = Math.round(s % 60);
    return `${m}m ${rs}s`;
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function renderHtml(tests) {
    const stats = summarize(tests);
    const passRate = stats.total ? Math.round((stats.passed / stats.total) * 100) : 0;

    const rows = tests.map(t => {
        const err = t.error ? `<details><summary>ver erro</summary><pre>${escapeHtml(JSON.stringify(t.error, null, 2))}</pre></details>` : '';
        const stateClass = t.state;
        const joined = `${t.device} ${t.suiteTitle} ${t.title}`.toLowerCase();
        return `<tr class="row ${stateClass}" data-state="${t.state}" data-joined="${escapeHtml(joined)}">` +
            `<td class="muted">${escapeHtml(t.device)}</td>` +
            `<td>${escapeHtml(t.suiteTitle)}</td>` +
            `<td>${escapeHtml(t.title)}</td>` +
            `<td><span class="badge ${stateClass}">${t.state}</span></td>` +
            `<td>${formatDuration(t.duration)}</td>` +
            `<td>${err}</td>` +
            `</tr>`;
    }).join('');

    const generatedAt = new Date().toLocaleString('pt-BR');

    return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>Relatório de Testes Mobile (WDIO)</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    :root {
      --bg: #0f172a; /* slate-900 */
      --panel: #111827; /* gray-900 */
      --text: #e5e7eb; /* gray-200 */
      --muted: #9ca3af; /* gray-400 */
      --border: #1f2937; /* gray-800 */
      --accent: #4f46e5; /* indigo-600 */
      --ok: #16a34a; /* green-600 */
      --fail: #ef4444; /* red-500 */
      --skip: #f59e0b; /* amber-500 */
    }
    .light {
      --bg: #ffffff;
      --panel: #f8fafc;
      --text: #0f172a;
      --muted: #6b7280;
      --border: #e5e7eb;
      --accent: #4338ca;
      --ok: #16a34a;
      --fail: #dc2626;
      --skip: #d97706;
    }
    html, body { height: 100%; }
    body { font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; margin: 0; background: var(--bg); color: var(--text); }
    .head {
      padding: 24px;
      background: linear-gradient(135deg, rgba(79,70,229,0.18), rgba(23,23,23,0.5));
      border-bottom: 1px solid var(--border);
    }
    .container { max-width: 1100px; margin: 0 auto; padding: 24px; }
    h1 { margin: 0; font-weight: 700; letter-spacing: 0.2px; }
    .meta { margin-top: 8px; color: var(--muted); font-size: 13px; }

    .grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 16px; }
    .card { background: var(--panel); border: 1px solid var(--border); border-radius: 12px; padding: 14px; }
    .card .label { font-size: 12px; color: var(--muted); }
    .card .value { font-size: 22px; font-weight: 700; margin-top: 4px; }
    .value.ok { color: var(--ok); }
    .value.fail { color: var(--fail); }
    .value.skip { color: var(--skip); }

    .bar { height: 10px; background: #1f2937; border-radius: 8px; overflow: hidden; margin-top: 12px; border: 1px solid var(--border); }
    .bar .fill { height: 100%; background: var(--ok); width: ${passRate}%; transition: width 0.3s ease; }
    .bar-labels { display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); margin-top: 6px; }

    .tools { display: flex; gap: 8px; margin-top: 16px; }
    .btn { background: var(--panel); border: 1px solid var(--border); color: var(--text); padding: 8px 10px; border-radius: 10px; cursor: pointer; font-size: 13px; }
    .btn:hover { border-color: var(--accent); }
    .btn.active { background: rgba(79,70,229,0.15); border-color: var(--accent); }
    .search { flex: 1; }
    .input { width: 100%; background: var(--panel); border: 1px solid var(--border); color: var(--text); padding: 8px 10px; border-radius: 10px; font-size: 13px; }

    table { border-collapse: collapse; width: 100%; margin-top: 16px; border: 1px solid var(--border); }
    thead { background: var(--panel); position: sticky; top: 0; z-index: 1; }
    th, td { border-bottom: 1px solid var(--border); padding: 10px; text-align: left; }
    tbody tr:hover { background: rgba(255,255,255,0.03); }
    .muted { color: var(--muted); font-size: 12px; }
    .badge { display: inline-block; padding: 4px 8px; border-radius: 999px; font-size: 12px; border: 1px solid var(--border); }
    .badge.passed { background: rgba(22,163,74,0.15); color: var(--ok); border-color: rgba(22,163,74,0.4); }
    .badge.failed { background: rgba(239,68,68,0.15); color: var(--fail); border-color: rgba(239,68,68,0.4); }
    .badge.skipped { background: rgba(245,158,11,0.15); color: var(--skip); border-color: rgba(245,158,11,0.4); }
    details { font-size: 12px; }
    pre { white-space: pre-wrap; word-wrap: break-word; }
    footer { margin-top: 24px; color: var(--muted); font-size: 12px; }
  </style>
</head>
<body class="dark">
  <header class="head">
    <div class="container">
      <h1>Relatório de Testes Mobile</h1>
      <div class="meta">Gerado em ${escapeHtml(generatedAt)} · Fonte: WDIO JSON</div>
    </div>
  </header>
  <main class="container">
    <section class="grid">
      <div class="card">
        <div class="label">Total</div>
        <div class="value">${stats.total}</div>
      </div>
      <div class="card">
        <div class="label">Passou</div>
        <div class="value ok">${stats.passed}</div>
      </div>
      <div class="card">
        <div class="label">Falhou</div>
        <div class="value fail">${stats.failed}</div>
      </div>
      <div class="card">
        <div class="label">Duração total</div>
        <div class="value">${formatDuration(stats.duration)}</div>
      </div>
    </section>
    <section class="card" style="margin-top:12px">
      <div class="label">Taxa de sucesso</div>
      <div class="bar"><div class="fill"></div></div>
      <div class="bar-labels"><span>${passRate}%</span><span>${stats.passed}/${stats.total} passed</span></div>
    </section>

    <section class="tools">
      <button class="btn active" data-filter="all">Todos</button>
      <button class="btn" data-filter="passed">Passou</button>
      <button class="btn" data-filter="failed">Falhou</button>
      <button class="btn" data-filter="skipped">Pulado</button>
      <div class="search"><input class="input" id="q" placeholder="Buscar por suite/teste/dispositivo..." /></div>
      <button class="btn" id="theme">Tema</button>
    </section>

    <section>
      <table>
        <thead>
          <tr>
            <th>Dispositivo</th>
            <th>Suite</th>
            <th>Teste</th>
            <th>Status</th>
            <th>Duração</th>
            <th>Erro</th>
          </tr>
        </thead>
        <tbody id="rows">
          ${rows}
        </tbody>
      </table>
    </section>

    <footer>
      Relatórios brutos: reports/json (JSON), reports/junit (XML)
    </footer>
  </main>
  <script>
    const buttons = Array.from(document.querySelectorAll('.btn[data-filter]'));
    const input = document.getElementById('q');
    const tbody = document.getElementById('rows');
    const themeBtn = document.getElementById('theme');

    let filter = 'all';
    let query = '';

    function apply() {
      const q = query.toLowerCase().trim();
      let visibleCount = 0;
      tbody.querySelectorAll('tr.row').forEach(tr => {
        const matchesStatus = (filter === 'all') || (tr.dataset.state === filter);
        const matchesText = !q || tr.dataset.joined.includes(q);
        const visible = matchesStatus && matchesText;
        tr.style.display = visible ? '' : 'none';
        if (visible) visibleCount++;
      });
    }

    buttons.forEach(b => {
      b.addEventListener('click', () => {
        buttons.forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        filter = b.dataset.filter;
        apply();
      });
    });

    input.addEventListener('input', (e) => { query = e.target.value || ''; apply(); });

    themeBtn.addEventListener('click', () => {
      const cls = document.body.classList;
      if (cls.contains('dark')) { cls.remove('dark'); cls.add('light'); }
      else if (cls.contains('light')) { cls.remove('light'); cls.add('dark'); }
      else { cls.add('light'); }
    });
  </script>
</body>
</html>`;
}

function main() {
    ensureDir(HTML_DIR);
    const jsons = readJsonFiles(JSON_DIR);
    if (!jsons.length) {
        console.log('Nenhum arquivo JSON encontrado em reports/json. Execute os testes primeiro.');
        process.exit(0);
    }
    const tests = normalize(jsons);
    const html = renderHtml(tests);
    fs.writeFileSync(OUT_FILE, html, 'utf-8');
    console.log(`Relatório HTML gerado em: ${OUT_FILE}`);
}

main();
