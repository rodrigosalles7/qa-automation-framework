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
  console.log(`📂 Found ${files.length} JSON files: ${files.join(', ')}`);

  const results = [];
  for (const f of files) {
    try {
      const filePath = path.join(dir, f);
      const content = fs.readFileSync(filePath, 'utf-8');
      const data = JSON.parse(content);

      console.log(`   ✅ Parsed ${f} (${content.length} bytes)`);
      results.push(data);
    } catch (e) {
      console.warn(`   ⚠️ Skipping invalid JSON: ${f} -> ${e.message}`);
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

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line || line.startsWith('//') || line.startsWith('/*')) continue;

    // Extract await actions (page methods)
    const pageAction = line.match(/await\s+(\w+Page)\.(\w+)\s*\(([^)]*)\)/);
    if (pageAction) {
      const methodName = pageAction[2].replace(/([A-Z])/g, ' $1').trim();
      const args = pageAction[3] ? pageAction[3].replace(/['"]/g, '').replace(/config\.\w+\./g, '').substring(0, 50) : '';
      steps.push({
        description: `${methodName.charAt(0).toUpperCase() + methodName.slice(1)}${args ? ` (${args})` : ''}`,
        type: 'action',
        icon: '🎯'
      });
      continue;
    }

    // Extract element interactions
    const elementAction = line.match(/await\s+.*\.(click|tap|setValue|getText|waitForDisplayed|isDisplayed)\s*\(/);
    if (elementAction) {
      steps.push({
        description: `Element interaction: ${elementAction[1]}`,
        type: 'interaction',
        icon: '👆'
      });
      continue;
    }

    // Extract browser actions
    const browserAction = line.match(/await\s+browser\.(pause|back|forward)\s*\(([^)]*)\)/);
    if (browserAction) {
      const param = browserAction[2] ? browserAction[2].replace(/\D/g, '') : '';
      steps.push({
        description: `Browser ${browserAction[1]}${param ? `: ${param}ms` : ''}`,
        type: 'browser',
        icon: '🌐'
      });
      continue;
    }

    // Extract scroll gestures
    if (line.includes('mobile: scrollGesture')) {
      steps.push({
        description: 'Scroll gesture on screen',
        type: 'scroll',
        icon: '📜'
      });
    }
  }

  return steps;
}

/**
 * Extract expect() validations from test body
 */
function extractValidations(testBody) {
  const validations = [];

  // Pattern for expect with message
  const expectWithMsgPattern = /expect\s*\(([^)]+)\)\s*[,\s]*['"`]([^'"`]+)['"`]\s*\)\s*\.to\s*\.\s*(\w+)/g;
  let match;

  while ((match = expectWithMsgPattern.exec(testBody)) !== null) {
    const message = match[2];
    const assertion = match[3];
    const iconMap = {
      'true': '✅', 'false': '❌', 'equal': '🟰', 'include': '🔍',
      'exist': '📦', 'displayed': '👁️', 'match': '🎯'
    };
    validations.push({
      message: cleanStepText(message),
      assertion: assertion,
      icon: iconMap[assertion] || '✔️'
    });
  }

  // Catch simpler patterns
  const simplePattern = /expect\s*\([^)]+\)\s*\.to\s*\.\s*(\w+)\s*\([^)]*\)/g;
  while ((match = simplePattern.exec(testBody)) !== null) {
    if (!validations.some(v => typeof v === 'object' && v.assertion === match[1])) {
      validations.push({
        message: `Verify ${match[1]}`,
        assertion: match[1],
        icon: '✔️'
      });
    }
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
  let jsonFileIndex = 0;

  for (const r of results) {
    jsonFileIndex++;
    const cid = r.cid || r.runner?.cid || `cid-${jsonFileIndex}`;
    const capabilities = r.capabilities || r.runner?.capabilities || {};
    const device = capabilities.deviceName || capabilities['appium:deviceName'] || capabilities.browserName || 'device';

    console.log(`\n  📄 Processing JSON file ${jsonFileIndex}:`, {
      cid,
      hasSuites: !!r.suites,
      suitesType: Array.isArray(r.suites) ? 'array' : typeof r.suites,
      suitesCount: Array.isArray(r.suites) ? r.suites.length : (r.suites ? Object.keys(r.suites).length : 0)
    });

    const suites = Array.isArray(r.suites) ? r.suites : (r.suites ? Object.values(r.suites) : []);

    for (const s of suites) {
      const suiteTitle = s.title || s.name || 'Suite';
      console.log(`    📦 Suite: "${suiteTitle}"`);

      const suiteTests = Array.isArray(s.tests) ? s.tests : (s.tests ? Object.values(s.tests) : []);
      console.log(`       Tests found: ${suiteTests.length}`);

      for (const t of suiteTests) {
        const title = t.title || t.name || 'Test';
        const state = t.state || t.status || (t.error ? 'failed' : 'passed');
        const duration = typeof t.duration === 'number' ? t.duration : (t._duration || 0);
        const error = t.error || t.errors || null;

        console.log(`       ✓ "${title}" - ${state}`);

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

    // Fallback: check if tests are at root level
    if (Array.isArray(r.tests) && r.tests.length > 0) {
      console.log(`    📦 Root level tests found: ${r.tests.length}`);
      for (const t of r.tests) {
        const title = t.title || 'Test';
        const state = t.state || t.status || (t.error ? 'failed' : 'passed');
        const duration = typeof t.duration === 'number' ? t.duration : (t._duration || 0);
        const error = t.error || null;
        const details = testDetails[title] || { steps: [], validations: [] };

        console.log(`       ✓ "${title}" - ${state}`);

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

  console.log(`\n  📊 Total tests collected: ${tests.length}`);
  return tests;
}

function summarize(tests) {
  let duration = 0;
  let passed = 0, failed = 0, skipped = 0;
  let totalSteps = 0;
  let totalValidations = 0;
  let fastestTest = null;
  let slowestTest = null;

  for (const t of tests) {
    const testDuration = typeof t.duration === 'number' ? t.duration : 0;
    duration += testDuration;

    if (t.steps) totalSteps += t.steps.length;
    if (t.validations) totalValidations += t.validations.length;

    if (t.state === 'passed') {
      if (!fastestTest || testDuration < fastestTest.duration) {
        fastestTest = { title: t.title, duration: testDuration };
      }
      if (!slowestTest || testDuration > slowestTest.duration) {
        slowestTest = { title: t.title, duration: testDuration };
      }
    }

    if (t.state === 'passed') passed++;
    else if (t.state === 'failed') failed++;
    else if (t.state === 'skipped') skipped++;
  }

  return {
    total: tests.length,
    passed,
    failed,
    skipped,
    duration,
    totalSteps,
    totalValidations,
    fastestTest,
    slowestTest,
    avgDuration: tests.length > 0 ? Math.round(duration / tests.length) : 0
  };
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
  const generatedAt = new Date().toLocaleString('en-US');

  const rows = tests.map((t, idx) => {
    const err = t.error ? `<pre class="error-pre">${escapeHtml(JSON.stringify(t.error, null, 2))}</pre>` : '';
    const stateClass = t.state;
    const joined = `${t.device} ${t.suiteTitle} ${t.title}`.toLowerCase();

    // Build steps HTML
    let stepsHtml = '';
    if (t.steps && t.steps.length > 0) {
      stepsHtml = `
                <div class="detail-section full-width">
                    <h4>📋 Test Steps (${t.steps.length} actions)</h4>
                    <div class="steps-list">
                        ${t.steps.map((step, i) => `
                            <div class="step-item ${step.type || ''}">
                                <div class="step-header">
                                    <span class="step-number">${i + 1}</span>
                                    <span class="step-icon">${step.icon || '📝'}</span>
                                    <span class="step-desc">${escapeHtml(step.description)}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
    }

    // Build validations HTML
    let validationsHtml = '';
    if (t.validations && t.validations.length > 0) {
      validationsHtml = `
                <div class="detail-section">
                    <h4>🔍 Validations (${t.validations.length} assertions)</h4>
                    <ul class="validations-list">
                        ${t.validations.map(v => {
        const message = typeof v === 'string' ? v : v.message;
        const icon = typeof v === 'object' && v.icon ? v.icon : '✓';
        const assertion = typeof v === 'object' && v.assertion ? ` <code class="assertion-type">${v.assertion}</code>` : '';
        return `<li><span class="check-icon">${icon}</span> ${escapeHtml(message)}${assertion}</li>`;
      }).join('')}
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
      const start = t.startTime ? new Date(t.startTime).toLocaleTimeString('en-US') : '-';
      const end = t.endTime ? new Date(t.endTime).toLocaleTimeString('en-US') : '-';
      timeHtml = `
                <div class="detail-section">
                    <h4>⏱️ Execution Time</h4>
                    <div class="time-info">
                        <span><strong>Start:</strong> ${start}</span>
                        <span><strong>End:</strong> ${end}</span>
                        <span><strong>Duration:</strong> ${formatDuration(t.duration)}</span>
                    </div>
                </div>
            `;
    }

    // Error section
    let errorHtml = '';
    if (err) {
      errorHtml = `
                <div class="detail-section error-section full-width">
                    <h4>❌ Error</h4>
                    ${err}
                </div>
            `;
    }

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

  // The rest of the file would contain the HTML template with all the CSS and JavaScript
  // This is a simplified version - you would include all the styling and interactivity here

  return generateFullHtml(rows, stats, passRate, generatedAt);
}

function generateFullHtml(rows, stats, passRate, generatedAt) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Mobile Test Report - Enhanced</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <style>
    :root {
      --bg: #0f172a;
      --panel: #111827;
      --panel-alt: #1e293b;
      --text: #e5e7eb;
      --muted: #9ca3af;
      --border: #1f2937;
      --accent: #4f46e5;
      --accent-light: #6366f1;
      --ok: #16a34a;
      --ok-bg: rgba(22,163,74,0.1);
      --fail: #ef4444;
      --fail-bg: rgba(239,68,68,0.1);
      --skip: #f59e0b;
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
      padding: 32px 24px;
      background: linear-gradient(135deg, rgba(79,70,229,0.18), rgba(23,23,23,0.5));
      border-bottom: 1px solid var(--border);
    }
    .container { max-width: 1400px; margin: 0 auto; padding: 24px; }
    h1 { margin: 0; font-weight: 700; letter-spacing: 0.2px; font-size: 2rem; }
    .meta { margin-top: 8px; color: var(--muted); font-size: 13px; display: flex; gap: 16px; flex-wrap: wrap; }
    .meta-item { display: flex; align-items: center; gap: 6px; }

    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-top: 16px; }
    .card { background: var(--panel); border: 1px solid var(--border); border-radius: 12px; padding: 16px; transition: transform 0.2s; }
    .card:hover { transform: translateY(-2px); }
    .card .label { font-size: 11px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600; }
    .card .value { font-size: 26px; font-weight: 700; margin-top: 6px; }
    .card .subvalue { font-size: 12px; color: var(--muted); margin-top: 4px; }
    .value.ok { color: var(--ok); }
    .value.fail { color: var(--fail); }

    .bar { height: 12px; background: #1f2937; border-radius: 8px; overflow: hidden; margin-top: 12px; border: 1px solid var(--border); }
    .bar .fill { height: 100%; background: linear-gradient(90deg, var(--ok), #22c55e); width: ${passRate}%; transition: width 0.3s ease; }
    .bar-labels { display: flex; justify-content: space-between; font-size: 12px; color: var(--muted); margin-top: 6px; }

    .tools { display: flex; gap: 8px; margin-top: 20px; flex-wrap: wrap; align-items: center; }
    .btn { background: var(--panel); border: 1px solid var(--border); color: var(--text); padding: 10px 14px; border-radius: 10px; cursor: pointer; font-size: 13px; transition: all 0.2s; font-weight: 500; }
    .btn:hover { border-color: var(--accent); background: var(--panel-alt); }
    .btn.active { background: rgba(79,70,229,0.15); border-color: var(--accent); }
    .search { flex: 1; min-width: 200px; }
    .input { width: 100%; background: var(--panel); border: 1px solid var(--border); color: var(--text); padding: 10px 14px; border-radius: 10px; font-size: 13px; box-sizing: border-box; }

    table { border-collapse: collapse; width: 100%; margin-top: 16px; border: 1px solid var(--border); border-radius: 12px; overflow: hidden; }
    thead { background: var(--panel); position: sticky; top: 0; z-index: 2; }
    th, td { border-bottom: 1px solid var(--border); padding: 14px 12px; text-align: left; }
    th { font-weight: 600; font-size: 12px; color: var(--muted); text-transform: uppercase; }

    tbody tr.row { cursor: pointer; transition: all 0.15s; }
    tbody tr.row:hover { background: rgba(255,255,255,0.03); }
    tbody tr.row.expanded { background: var(--panel-alt); }

    .cell-expand { width: 40px; text-align: center; }
    .expand-icon { display: inline-block; transition: transform 0.2s; font-size: 10px; color: var(--muted); }
    .expand-icon.empty { visibility: hidden; }
    .row.expanded .expand-icon { transform: rotate(90deg); color: var(--accent); }

    .test-title { font-weight: 500; font-size: 14px; }
    .muted { color: var(--muted); font-size: 12px; }

    .badge { display: inline-block; padding: 5px 10px; border-radius: 999px; font-size: 11px; border: 1px solid var(--border); font-weight: 600; text-transform: uppercase; }
    .badge.passed { background: var(--ok-bg); color: var(--ok); border-color: rgba(22,163,74,0.4); }
    .badge.failed { background: var(--fail-bg); color: var(--fail); border-color: rgba(239,68,68,0.4); }
    .badge.skipped { background: var(--skip-bg); color: var(--skip); border-color: rgba(245,158,11,0.4); }

    .detail-row { background: var(--panel); }
    .detail-row td { padding: 0; border-bottom: 2px solid var(--accent); }
    .detail-content {
      padding: 20px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 16px;
      animation: slideDown 0.2s ease-out;
    }
    .detail-section.full-width { grid-column: 1 / -1; }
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

    .steps-list { display: flex; flex-direction: column; gap: 10px; }
    .step-item {
      background: var(--panel);
      border-radius: 8px;
      padding: 12px;
      border-left: 3px solid var(--accent);
      transition: transform 0.2s;
    }
    .step-item:hover { transform: translateX(4px); }
    .step-header { display: flex; align-items: center; gap: 10px; }
    .step-number {
      background: var(--accent);
      color: white;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 600;
      flex-shrink: 0;
    }
    .step-icon { font-size: 18px; flex-shrink: 0; }
    .step-desc { font-size: 13px; line-height: 1.6; flex: 1; font-weight: 500; }
    .step-item.action { border-left-color: #4f46e5; }
    .step-item.interaction { border-left-color: #10b981; }
    .step-item.browser { border-left-color: #f59e0b; }
    .step-item.scroll { border-left-color: #8b5cf6; }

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
      padding: 10px 12px;
      background: var(--panel);
      border-radius: 6px;
      border-left: 3px solid var(--ok);
    }
    .check-icon { color: var(--ok); font-weight: bold; font-size: 16px; }
    .assertion-type {
      background: rgba(79,70,229,0.2);
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 600;
      color: var(--accent-light);
      margin-left: 8px;
    }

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
    .hook-title { flex: 1; color: var(--muted); }

    .time-info { display: flex; flex-wrap: wrap; gap: 16px; font-size: 13px; }
    .time-info span { background: var(--panel); padding: 8px 12px; border-radius: 6px; }

    .error-section { border-color: var(--fail); }
    .error-section h4 { color: var(--fail); }
    .error-pre {
      background: var(--panel);
      padding: 12px;
      border-radius: 6px;
      font-size: 11px;
      overflow-x: auto;
      white-space: pre-wrap;
      margin: 0;
      max-height: 200px;
      overflow-y: auto;
    }

    footer { margin-top: 24px; color: var(--muted); font-size: 12px; text-align: center; padding: 20px; border-top: 1px solid var(--border); }

    @media (max-width: 768px) {
      .grid { grid-template-columns: repeat(2, 1fr); }
      .detail-content { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body class="dark">
  <header class="head">
    <div class="container">
      <h1>📱 Mobile Test Report - Enhanced</h1>
      <div class="meta">
        <span class="meta-item">📅 ${escapeHtml(generatedAt)}</span>
        <span class="meta-item">🔧 WebdriverIO + Appium</span>
        <span class="meta-item">📊 ${stats.total} Test${stats.total !== 1 ? 's' : ''}</span>
        <span class="meta-item">⚡ ${stats.totalSteps} Actions</span>
        <span class="meta-item">✔️ ${stats.totalValidations} Assertions</span>
      </div>
    </div>
  </header>
  <main class="container">
    <section class="grid">
      <div class="card">
        <div class="label">Total Tests</div>
        <div class="value">${stats.total}</div>
        <div class="subvalue">${stats.totalSteps} actions executed</div>
      </div>
      <div class="card">
        <div class="label">Passed</div>
        <div class="value ok">${stats.passed}</div>
        <div class="subvalue">${passRate}% success rate</div>
      </div>
      <div class="card">
        <div class="label">Failed</div>
        <div class="value fail">${stats.failed}</div>
        <div class="subvalue">${stats.skipped > 0 ? `${stats.skipped} skipped` : 'No tests skipped'}</div>
      </div>
      <div class="card">
        <div class="label">Duration</div>
        <div class="value">${formatDuration(stats.duration)}</div>
        <div class="subvalue">Avg: ${formatDuration(stats.avgDuration)}/test</div>
      </div>
      <div class="card">
        <div class="label">Actions</div>
        <div class="value">${stats.totalSteps}</div>
        <div class="subvalue">Total test steps</div>
      </div>
      <div class="card">
        <div class="label">Assertions</div>
        <div class="value">${stats.totalValidations}</div>
        <div class="subvalue">Validations checked</div>
      </div>
    </section>

    <section class="card" style="margin-top:12px">
      <div class="label">Success Rate</div>
      <div class="bar"><div class="fill"></div></div>
      <div class="bar-labels"><span><strong>${passRate}%</strong> passed</span><span>${stats.passed} of ${stats.total} tests</span></div>
    </section>

    <section class="tools">
      <button class="btn active" data-filter="all">All Tests</button>
      <button class="btn" data-filter="passed">✅ Passed</button>
      <button class="btn" data-filter="failed">❌ Failed</button>
      <button class="btn" data-filter="skipped">⏭️ Skipped</button>
      <button class="btn" id="expandAll">↕️ Expand All</button>
      <div class="search"><input class="input" id="q" placeholder="🔍 Search..." /></div>
      <button class="btn" id="theme">🌓 Theme</button>
    </section>

    <section>
      <table>
        <thead>
          <tr>
            <th class="cell-expand"></th>
            <th>Device</th>
            <th>Suite</th>
            <th>Test</th>
            <th>Status</th>
            <th>Duration</th>
          </tr>
        </thead>
        <tbody id="rows">
          ${rows}
        </tbody>
      </table>
    </section>

    <footer>
      <p>📊 Generated from WDIO JSON reports · Enhanced with detailed steps and validations</p>
      <p>💡 Click on any test row to see detailed information</p>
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
      tbody.querySelectorAll('tr.row').forEach(tr => {
        const matchesStatus = (filter === 'all') || (tr.dataset.state === filter);
        const matchesText = !q || tr.dataset.joined.includes(q);
        const visible = matchesStatus && matchesText;
        tr.style.display = visible ? '' : 'none';

        const idx = tr.dataset.idx;
        const detailRow = tbody.querySelector(\`tr.detail-row[data-parent="\${idx}"]\`);
        if (detailRow && !visible) {
          detailRow.style.display = 'none';
          tr.classList.remove('expanded');
        }
      });
    }

    function toggleRow(tr) {
      if (!tr.classList.contains('expandable')) return;
      const idx = tr.dataset.idx;
      const detailRow = tbody.querySelector(\`tr.detail-row[data-parent="\${idx}"]\`);
      if (!detailRow) return;

      const isExpanded = tr.classList.contains('expanded');
      tr.classList.toggle('expanded', !isExpanded);
      detailRow.style.display = isExpanded ? 'none' : '';
    }

    tbody.addEventListener('click', (e) => {
      const tr = e.target.closest('tr.row');
      if (tr) toggleRow(tr);
    });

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
      document.body.classList.toggle('light');
      document.body.classList.toggle('dark');
    });

    expandAllBtn.addEventListener('click', () => {
      const rows = tbody.querySelectorAll('tr.row.expandable');
      allExpanded = !allExpanded;

      rows.forEach(tr => {
        if (tr.style.display === 'none') return;
        const idx = tr.dataset.idx;
        const detailRow = tbody.querySelector(\`tr.detail-row[data-parent="\${idx}"]\`);
        if (!detailRow) return;

        tr.classList.toggle('expanded', allExpanded);
        detailRow.style.display = allExpanded ? '' : 'none';
      });

      expandAllBtn.textContent = allExpanded ? '↕️ Collapse All' : '↕️ Expand All';
    });
  </script>
</body>
</html>`;
}

function main() {
  ensureDir(HTML_DIR);
  const jsons = readJsonFiles(JSON_DIR);
  if (!jsons.length) {
    console.log('❌ No JSON files found in reports/json. Run the tests first.');
    process.exit(0);
  }

  console.log('🔍 Extracting test details from source files...');
  const testDetails = extractTestDetails(TESTS_DIR);
  console.log(`✅ Found details for ${Object.keys(testDetails).length} tests.`);

  // Show what was extracted
  for (const [testName, details] of Object.entries(testDetails)) {
    console.log(`\n  📝 ${testName}:`);
    console.log(`     - ${details.steps.length} steps`);
    console.log(`     - ${details.validations.length} validations`);
  }

  const tests = normalize(jsons, testDetails);
  const html = renderHtml(tests);
  fs.writeFileSync(OUT_FILE, html, 'utf-8');
  console.log(`\n✅ Enhanced HTML report generated at: ${OUT_FILE}`);
  console.log(`📊 Total: ${tests.length} tests with detailed step information`);
}

main();
