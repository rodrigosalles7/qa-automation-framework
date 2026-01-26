/*
 * Enhanced WDIO JSON -> HTML report generator
 * Produces a styled, static HTML with expandable test details
 * Shows steps and validations extracted from test source files
 */
const fs = require('fs');
const path = require('path');

const JSON_DIR = path.join(process.cwd(), 'reports', 'json');
const HTML_DIR = path.join(process.cwd(), 'reports', 'html');
const TESTS_DIR = path.join(process.cwd(), 'tests');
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

/**
 * Reads test source files and extracts steps/validations for each test
 */
function extractTestDetails(testsDir) {
    const testDetails = {};
    if (!fs.existsSync(testsDir)) return testDetails;

    const testFiles = fs.readdirSync(testsDir).filter(f => f.endsWith('.test.js') || f.endsWith('.spec.js'));

    for (const file of testFiles) {
        try {
            const content = fs.readFileSync(path.join(testsDir, file), 'utf-8');
            const parsed = parseTestFile(content);
            Object.assign(testDetails, parsed);
        } catch (e) {
            console.warn(`Error parsing test file ${file}: ${e.message}`);
        }
    }
    return testDetails;
}

/**
 * Parse a test file to extract steps and validations for each it() block
 */
function parseTestFile(content) {
    const details = {};

    // Find all it() blocks with their content
    const itRegex = /it\s*\(\s*['"`]([^'"`]+)['"`]\s*,\s*(?:async\s*)?\s*(?:function\s*\(\s*\)|(?:\(\s*\)|[a-zA-Z_$][a-zA-Z0-9_$]*)\s*=>)\s*\{/g;

    let match;
    while ((match = itRegex.exec(content)) !== null) {
        const testName = match[1];
        const startIdx = match.index + match[0].length;

        // Find the matching closing brace for this it() block
        let braceCount = 1;
        let endIdx = startIdx;
        for (let i = startIdx; i < content.length && braceCount > 0; i++) {
            if (content[i] === '{') braceCount++;
            else if (content[i] === '}') braceCount--;
            endIdx = i;
        }

        const testBody = content.substring(startIdx, endIdx);
        const steps = extractSteps(testBody);
        const validations = extractValidations(testBody);

        details[testName] = { steps, validations };
    }

    return details;
}

function extractSteps(testBody) {
    const steps = [];
    const lines = testBody.split('\n');

    // Pattern for numbered steps with emojis or numbers
    const stepPatterns = [
        /console\.log\s*\(\s*['"`](\d️⃣[^'"`]+)['"`]\s*\)/,
        /console\.log\s*\(\s*['"`](Step\s*\d+[^'"`]*)['"`]\s*\)/i,
        /console\.log\s*\(\s*['"`](\d+\.\s*[^'"`]+)['"`]\s*\)/,
        /console\.log\s*\(\s*['"`]([📱🔐✅❌🔄][^'"`]*)['"`]\s*\)/
    ];

    // Pattern for success confirmations
    const successPattern = /console\.log\s*\(\s*['"`]\s*(✅[^'"`]+)['"`]\s*\)/;

    let currentStep = null;

    for (const line of lines) {
        // Check for step patterns
        for (const pattern of stepPatterns) {
            const match = line.match(pattern);
            if (match) {
                if (currentStep) steps.push(currentStep);
                currentStep = {
                    description: cleanStepText(match[1]),
                    validations: []
                };
                break;
            }
        }

        // Check for success confirmations within current step
        const successMatch = line.match(successPattern);
        if (successMatch && currentStep) {
            currentStep.validations.push(cleanStepText(successMatch[1]));
        }
    }

    if (currentStep) steps.push(currentStep);
    return steps;
}

/**
 * Extract expect() validations from test body
 */
function extractValidations(testBody) {
    const validations = [];

    // Pattern for expect with message
    const expectWithMsgPattern = /expect\s*\([^)]+\)\s*\.\s*to\s*\.[^;]*['"`]([^'"`]+)['"`]/g;
    let match;

    while ((match = expectWithMsgPattern.exec(testBody)) !== null) {
        validations.push(match[1]);
    }

    return validations;
}

/**
 * Clean step text from emojis and extra spaces
 */
function cleanStepText(text) {
    return text
        .replace(/^\s*/, '')
        .replace(/\s*$/, '')
        .replace(/\\n/g, '')
        .replace(/\.\.\./g, '');
}

function normalize(results, testDetails) {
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

                // Get steps and validations from parsed test files
                const details = testDetails[title] || { steps: [], validations: [] };

                // Extract hooks info if available
                const hooks = [];
                if (s.hooks && Array.isArray(s.hooks)) {
                    const testHooks = s.hooks.filter(h => h.associatedTest === title);
                    for (const h of testHooks) {
                        hooks.push({
                            title: h.title,
                            state: h.state,
                            duration: h.duration
                        });
                    }
                }

                tests.push({
                    cid,
                    device,
                    suiteTitle,
                    title,
                    state,
                    duration,
                    error,
                    steps: details.steps,
                    validations: details.validations,
                    hooks,
                    startTime: t.start,
                    endTime: t.end
                });
            }
        }

        if (tests.length === 0 && Array.isArray(r.tests)) {
            for (const t of r.tests) {
                const title = t.title || 'Test';
                const state = t.state || t.status || (t.error ? 'failed' : 'passed');
                const duration = typeof t.duration === 'number' ? t.duration : (t._duration || 0);
                const error = t.error || null;
                const details = testDetails[title] || { steps: [], validations: [] };
                tests.push({
                    cid,
                    device,
                    suiteTitle: 'Suite',
                    title,
                    state,
                    duration,
                    error,
                    steps: details.steps,
                    validations: details.validations,
                    hooks: [],
                    startTime: t.start,
                    endTime: t.end
                });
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

    const rows = tests.map((t, idx) => {
        const err = t.error ? `<pre class="error-pre">${escapeHtml(JSON.stringify(t.error, null, 2))}</pre>` : '';
        const stateClass = t.state;
        const joined = `${t.device} ${t.suiteTitle} ${t.title}`.toLowerCase();

        // Build steps HTML
        let stepsHtml = '';
        if (t.steps && t.steps.length > 0) {
            stepsHtml = `
                <div class="detail-section">
                    <h4>📋 Steps do Teste</h4>
                    <div class="steps-list">
                        ${t.steps.map((step, i) => `
                            <div class="step-item">
                                <div class="step-header">
                                    <span class="step-number">${i + 1}</span>
                                    <span class="step-desc">${escapeHtml(step.description)}</span>
                                </div>
                                ${step.validations && step.validations.length > 0 ? `
                                    <div class="step-validations">
                                        ${step.validations.map(v => `<div class="validation-item">✅ ${escapeHtml(v)}</div>`).join('')}
                                    </div>
                                ` : ''}
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // Build validations (assertions) HTML
        let validationsHtml = '';
        if (t.validations && t.validations.length > 0) {
            validationsHtml = `
                <div class="detail-section">
                    <h4>🔍 Validações (Assertions)</h4>
                    <ul class="validations-list">
                        ${t.validations.map(v => `<li><span class="check-icon">✓</span> ${escapeHtml(v)}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Build hooks HTML
        let hooksHtml = '';
        if (t.hooks && t.hooks.length > 0) {
            hooksHtml = `
                <div class="detail-section">
                    <h4>🔗 Hooks</h4>
                    <div class="hooks-list">
                        ${t.hooks.map(h => `
                            <div class="hook-item ${h.state}">
                                <span class="hook-icon">${h.state === 'passed' ? '✅' : '❌'}</span>
                                <span class="hook-title">${escapeHtml(h.title)}</span>
                                <span class="hook-duration">${formatDuration(h.duration)}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // Time info
        let timeHtml = '';
        if (t.startTime || t.endTime) {
            const start = t.startTime ? new Date(t.startTime).toLocaleTimeString('pt-BR') : '-';
            const end = t.endTime ? new Date(t.endTime).toLocaleTimeString('pt-BR') : '-';
            timeHtml = `
                <div class="detail-section">
                    <h4>⏱️ Tempo de Execução</h4>
                    <div class="time-info">
                        <span><strong>Início:</strong> ${start}</span>
                        <span><strong>Fim:</strong> ${end}</span>
                        <span><strong>Duração:</strong> ${formatDuration(t.duration)}</span>
                    </div>
                </div>
            `;
        }

        // Error section
        let errorHtml = '';
        if (err) {
            errorHtml = `
                <div class="detail-section error-section">
                    <h4>❌ Erro</h4>
                    ${err}
                </div>
            `;
        }

        // Check if has any details to show
        const hasDetails = stepsHtml || validationsHtml || hooksHtml || timeHtml || errorHtml;
        const expandableClass = hasDetails ? 'expandable' : '';
        const expandIcon = hasDetails ? '<span class="expand-icon">▶</span>' : '<span class="expand-icon empty"></span>';

        return `
            <tr class="row ${stateClass} ${expandableClass}" data-state="${t.state}" data-joined="${escapeHtml(joined)}" data-idx="${idx}">
                <td class="cell-expand">${expandIcon}</td>
                <td class="muted">${escapeHtml(t.device)}</td>
                <td>${escapeHtml(t.suiteTitle)}</td>
                <td class="test-title">${escapeHtml(t.title)}</td>
                <td><span class="badge ${stateClass}">${t.state}</span></td>
                <td>${formatDuration(t.duration)}</td>
            </tr>
            ${hasDetails ? `
            <tr class="detail-row" data-parent="${idx}" style="display: none;">
                <td colspan="6">
                    <div class="detail-content">
                        ${timeHtml}
                        ${stepsHtml}
                        ${validationsHtml}
                        ${hooksHtml}
                        ${errorHtml}
                    </div>
                </td>
            </tr>
            ` : ''}
        `;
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
      --panel-alt: #1e293b; /* slate-800 */
      --text: #e5e7eb; /* gray-200 */
      --muted: #9ca3af; /* gray-400 */
      --border: #1f2937; /* gray-800 */
      --accent: #4f46e5; /* indigo-600 */
      --accent-light: #6366f1; /* indigo-500 */
      --ok: #16a34a; /* green-600 */
      --ok-bg: rgba(22,163,74,0.1);
      --fail: #ef4444; /* red-500 */
      --fail-bg: rgba(239,68,68,0.1);
      --skip: #f59e0b; /* amber-500 */
      --skip-bg: rgba(245,158,11,0.1);
    }
    .light {
      --bg: #ffffff;
      --panel: #f8fafc;
      --panel-alt: #f1f5f9;
      --text: #0f172a;
      --muted: #6b7280;
      --border: #e5e7eb;
      --accent: #4338ca;
      --accent-light: #4f46e5;
      --ok: #16a34a;
      --ok-bg: rgba(22,163,74,0.08);
      --fail: #dc2626;
      --fail-bg: rgba(220,38,38,0.08);
      --skip: #d97706;
      --skip-bg: rgba(217,119,6,0.08);
    }
    html, body { height: 100%; }
    body { font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; margin: 0; background: var(--bg); color: var(--text); }
    .head {
      padding: 24px;
      background: linear-gradient(135deg, rgba(79,70,229,0.18), rgba(23,23,23,0.5));
      border-bottom: 1px solid var(--border);
    }
    .container { max-width: 1200px; margin: 0 auto; padding: 24px; }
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

    .tools { display: flex; gap: 8px; margin-top: 16px; flex-wrap: wrap; }
    .btn { background: var(--panel); border: 1px solid var(--border); color: var(--text); padding: 8px 10px; border-radius: 10px; cursor: pointer; font-size: 13px; transition: all 0.2s; }
    .btn:hover { border-color: var(--accent); background: var(--panel-alt); }
    .btn.active { background: rgba(79,70,229,0.15); border-color: var(--accent); }
    .search { flex: 1; min-width: 200px; }
    .input { width: 100%; background: var(--panel); border: 1px solid var(--border); color: var(--text); padding: 8px 10px; border-radius: 10px; font-size: 13px; box-sizing: border-box; }

    table { border-collapse: collapse; width: 100%; margin-top: 16px; border: 1px solid var(--border); border-radius: 12px; overflow: hidden; }
    thead { background: var(--panel); position: sticky; top: 0; z-index: 2; }
    th, td { border-bottom: 1px solid var(--border); padding: 12px 10px; text-align: left; }
    th { font-weight: 600; font-size: 13px; color: var(--muted); }
    
    /* Row styles */
    tbody tr.row { cursor: pointer; transition: background 0.15s; }
    tbody tr.row:hover { background: rgba(255,255,255,0.03); }
    tbody tr.row.expanded { background: var(--panel-alt); }
    
    .cell-expand { width: 30px; text-align: center; }
    .expand-icon { display: inline-block; transition: transform 0.2s; font-size: 10px; color: var(--muted); }
    .expand-icon.empty { visibility: hidden; }
    .row.expanded .expand-icon { transform: rotate(90deg); }
    
    .test-title { font-weight: 500; }
    .muted { color: var(--muted); font-size: 12px; }
    
    .badge { display: inline-block; padding: 4px 8px; border-radius: 999px; font-size: 12px; border: 1px solid var(--border); font-weight: 500; }
    .badge.passed { background: var(--ok-bg); color: var(--ok); border-color: rgba(22,163,74,0.4); }
    .badge.failed { background: var(--fail-bg); color: var(--fail); border-color: rgba(239,68,68,0.4); }
    .badge.skipped { background: var(--skip-bg); color: var(--skip); border-color: rgba(245,158,11,0.4); }
    
    /* Detail row styles */
    .detail-row { background: var(--panel); }
    .detail-row td { padding: 0; border-bottom: 2px solid var(--accent); }
    .detail-content { 
      padding: 20px; 
      display: grid; 
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); 
      gap: 16px;
      animation: slideDown 0.2s ease-out;
    }
    @keyframes slideDown {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    
    .detail-section { 
      background: var(--panel-alt); 
      border-radius: 10px; 
      padding: 16px; 
      border: 1px solid var(--border);
    }
    .detail-section h4 { 
      margin: 0 0 12px 0; 
      font-size: 14px; 
      font-weight: 600; 
      color: var(--accent-light);
    }
    
    /* Steps styling */
    .steps-list { display: flex; flex-direction: column; gap: 10px; }
    .step-item { 
      background: var(--panel); 
      border-radius: 8px; 
      padding: 12px; 
      border-left: 3px solid var(--accent);
    }
    .step-header { display: flex; align-items: flex-start; gap: 10px; }
    .step-number { 
      background: var(--accent); 
      color: white; 
      width: 24px; 
      height: 24px; 
      border-radius: 50%; 
      display: flex; 
      align-items: center; 
      justify-content: center; 
      font-size: 12px; 
      font-weight: 600;
      flex-shrink: 0;
    }
    .step-desc { font-size: 13px; line-height: 1.4; }
    .step-validations { 
      margin-top: 8px; 
      padding-left: 34px; 
      display: flex; 
      flex-direction: column; 
      gap: 4px; 
    }
    .validation-item { 
      font-size: 12px; 
      color: var(--ok); 
      padding: 4px 8px;
      background: var(--ok-bg);
      border-radius: 4px;
    }
    
    /* Validations list */
    .validations-list { 
      list-style: none; 
      margin: 0; 
      padding: 0; 
      display: flex; 
      flex-direction: column; 
      gap: 6px; 
    }
    .validations-list li { 
      display: flex; 
      align-items: center; 
      gap: 8px; 
      font-size: 13px;
      padding: 8px;
      background: var(--panel);
      border-radius: 6px;
    }
    .check-icon { color: var(--ok); font-weight: bold; }
    
    /* Hooks */
    .hooks-list { display: flex; flex-direction: column; gap: 6px; }
    .hook-item { 
      display: flex; 
      align-items: center; 
      gap: 8px; 
      font-size: 12px; 
      padding: 8px;
      background: var(--panel);
      border-radius: 6px;
    }
    .hook-item.passed { border-left: 2px solid var(--ok); }
    .hook-item.failed { border-left: 2px solid var(--fail); }
    .hook-icon { font-size: 10px; }
    .hook-title { flex: 1; color: var(--muted); }
    .hook-duration { color: var(--muted); font-size: 11px; }
    
    /* Time info */
    .time-info { 
      display: flex; 
      flex-wrap: wrap; 
      gap: 16px; 
      font-size: 13px; 
    }
    .time-info span { 
      background: var(--panel); 
      padding: 8px 12px; 
      border-radius: 6px; 
    }
    
    /* Error section */
    .error-section { border-color: var(--fail); }
    .error-section h4 { color: var(--fail); }
    .error-pre { 
      background: var(--panel); 
      padding: 12px; 
      border-radius: 6px; 
      font-size: 11px; 
      overflow-x: auto; 
      white-space: pre-wrap; 
      word-wrap: break-word;
      margin: 0;
      max-height: 200px;
      overflow-y: auto;
    }
    
    footer { margin-top: 24px; color: var(--muted); font-size: 12px; text-align: center; padding: 16px; border-top: 1px solid var(--border); }
    
    /* Responsive */
    @media (max-width: 768px) {
      .grid { grid-template-columns: repeat(2, 1fr); }
      .detail-content { grid-template-columns: 1fr; }
      table { font-size: 12px; }
      th, td { padding: 8px 6px; }
    }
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
      <button class="btn" id="expandAll">Expandir</button>
      <div class="search"><input class="input" id="q" placeholder="Buscar por suite/teste/dispositivo..." /></div>
      <button class="btn" id="theme">🌙 Tema</button>
    </section>

    <section>
      <table>
        <thead>
          <tr>
            <th class="cell-expand"></th>
            <th>Dispositivo</th>
            <th>Suite</th>
            <th>Teste</th>
            <th>Status</th>
            <th>Duração</th>
          </tr>
        </thead>
        <tbody id="rows">
          ${rows}
        </tbody>
      </table>
    </section>

    <footer>
      📊 Relatórios brutos: reports/json (JSON), reports/junit (XML) · Clique em um teste para ver detalhes
    </footer>
  </main>
  <script>
    const buttons = Array.from(document.querySelectorAll('.btn[data-filter]'));
    const input = document.getElementById('q');
    const tbody = document.getElementById('rows');
    const themeBtn = document.getElementById('theme');
    const expandAllBtn = document.getElementById('expandAll');

    let filter = 'all';
    let query = '';
    let allExpanded = false;

    function apply() {
      const q = query.toLowerCase().trim();
      let visibleCount = 0;
      tbody.querySelectorAll('tr.row').forEach(tr => {
        const matchesStatus = (filter === 'all') || (tr.dataset.state === filter);
        const matchesText = !q || tr.dataset.joined.includes(q);
        const visible = matchesStatus && matchesText;
        tr.style.display = visible ? '' : 'none';
        
        // Also hide/show detail row
        const idx = tr.dataset.idx;
        const detailRow = tbody.querySelector(\`tr.detail-row[data-parent="\${idx}"]\`);
        if (detailRow) {
          if (!visible) {
            detailRow.style.display = 'none';
            tr.classList.remove('expanded');
          }
        }
        
        if (visible) visibleCount++;
      });
    }

    function toggleRow(tr) {
      if (!tr.classList.contains('expandable')) return;
      
      const idx = tr.dataset.idx;
      const detailRow = tbody.querySelector(\`tr.detail-row[data-parent="\${idx}"]\`);
      if (!detailRow) return;
      
      const isExpanded = tr.classList.contains('expanded');
      if (isExpanded) {
        tr.classList.remove('expanded');
        detailRow.style.display = 'none';
      } else {
        tr.classList.add('expanded');
        detailRow.style.display = '';
      }
    }

    // Row click handler
    tbody.addEventListener('click', (e) => {
      const tr = e.target.closest('tr.row');
      if (tr) toggleRow(tr);
    });

    // Filter buttons
    buttons.forEach(b => {
      b.addEventListener('click', () => {
        buttons.forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        filter = b.dataset.filter;
        apply();
      });
    });

    // Search input
    input.addEventListener('input', (e) => { query = e.target.value || ''; apply(); });

    // Theme toggle
    themeBtn.addEventListener('click', () => {
      const cls = document.body.classList;
      if (cls.contains('dark')) { cls.remove('dark'); cls.add('light'); }
      else if (cls.contains('light')) { cls.remove('light'); cls.add('dark'); }
      else { cls.add('light'); }
    });

    // Expand/Collapse all
    expandAllBtn.addEventListener('click', () => {
      const rows = tbody.querySelectorAll('tr.row.expandable');
      allExpanded = !allExpanded;
      
      rows.forEach(tr => {
        if (tr.style.display === 'none') return; // Skip filtered out rows
        
        const idx = tr.dataset.idx;
        const detailRow = tbody.querySelector(\`tr.detail-row[data-parent="\${idx}"]\`);
        if (!detailRow) return;
        
        if (allExpanded) {
          tr.classList.add('expanded');
          detailRow.style.display = '';
        } else {
          tr.classList.remove('expanded');
          detailRow.style.display = 'none';
        }
      });
      
      expandAllBtn.textContent = allExpanded ? 'Recolher' : 'Expandir';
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

    // Extract test details from source files
    console.log('Extraindo detalhes dos testes...');
    const testDetails = extractTestDetails(TESTS_DIR);
    console.log(`Encontrados detalhes para ${Object.keys(testDetails).length} testes.`);

    const tests = normalize(jsons, testDetails);
    const html = renderHtml(tests);
    fs.writeFileSync(OUT_FILE, html, 'utf-8');
    console.log(`Relatório HTML gerado em: ${OUT_FILE}`);
}

main();
