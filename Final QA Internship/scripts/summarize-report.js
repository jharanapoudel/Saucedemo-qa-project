/**
 * Turns Playwright's JSON results into a readable execution summary.
 * Every number comes from the real run in evidence/reports/playwright-report.json -
 * nothing is typed in by hand. Run the tests first, then: npm run summary
 */
const fs = require('fs');
const path = require('path');

const input = path.join('evidence', 'reports', 'playwright-report.json');
const output = path.join('evidence', 'reports', 'execution-summary.md');

if (!fs.existsSync(input)) {
  console.error(`Missing ${input}. Run the tests first (npm test).`);
  process.exit(1);
}

const report = JSON.parse(fs.readFileSync(input, 'utf8'));
const stripAnsi = (text) => String(text || '').replace(/\u001b\[[0-9;]*m/g, '');

const tests = [];
const walk = (suite, titles = []) => {
  const here = suite.title && !suite.title.endsWith('.ts') ? [...titles, suite.title] : titles;
  for (const spec of suite.specs || []) {
    for (const t of spec.tests || []) {
      const last = t.results[t.results.length - 1] || {};
      tests.push({
        project: t.projectName,
        title: [...here, spec.title].join(' > '),
        file: spec.file,
        outcome: t.status, // expected | unexpected | flaky | skipped
        retries: Math.max(0, t.results.length - 1),
        duration: t.results.reduce((sum, r) => sum + (r.duration || 0), 0),
        error: stripAnsi(last.error && last.error.message).split('\n')[0],
      });
    }
  }
  for (const child of suite.suites || []) walk(child, here);
};
(report.suites || []).forEach((s) => walk(s));

const projects = [...new Set(tests.map((t) => t.project))];
const count = (list, outcome) => list.filter((t) => t.outcome === outcome).length;
const seconds = (ms) => (ms / 1000).toFixed(1);

const lines = [];
lines.push('# Execution Summary (generated from the Playwright run)');
lines.push('');
lines.push(`- Run started: ${report.stats && report.stats.startTime}`);
lines.push(`- Total duration: ${seconds((report.stats && report.stats.duration) || 0)} s`);
lines.push(`- Total test executions: ${tests.length}`);
lines.push('');
lines.push('| Project | Passed | Failed | Flaky | Skipped | Total |');
lines.push('|---|---|---|---|---|---|');
for (const p of projects) {
  const list = tests.filter((t) => t.project === p);
  lines.push(`| ${p} | ${count(list, 'expected')} | ${count(list, 'unexpected')} | ${count(list, 'flaky')} | ${count(list, 'skipped')} | ${list.length} |`);
}
lines.push(`| **All** | ${count(tests, 'expected')} | ${count(tests, 'unexpected')} | ${count(tests, 'flaky')} | ${count(tests, 'skipped')} | ${tests.length} |`);

const failed = tests.filter((t) => t.outcome === 'unexpected');
lines.push('', '## Failed tests (each needs an investigated cause)', '');
if (failed.length === 0) {
  lines.push('None.');
} else {
  lines.push('| Project | Test | First line of error | Cause (fill in after investigating) |', '|---|---|---|---|');
  for (const t of failed) lines.push(`| ${t.project} | ${t.title} | ${t.error.replace(/\|/g, '/')} |  |`);
}

const flaky = tests.filter((t) => t.outcome === 'flaky');
lines.push('', '## Flaky tests (passed only after a retry)', '');
if (flaky.length === 0) {
  lines.push('None.');
} else {
  for (const t of flaky) lines.push(`- ${t.project}: ${t.title} (${t.retries} retry)`);
}

fs.writeFileSync(output, lines.join('\n') + '\n');
console.log(`Wrote ${output}`);
