// Automated accessibility check (axe-core, WCAG 2.2 A + AA) of every preview route and the main
// interactive states, in light and dark theme, on desktop and phone.
//
// Run:  npm run check:a11y        (builds, serves dist/ on :4174, runs the checks)
// Exit code 1 if any violation is found. Full JSON report: a11y-report.json
//
// Note: automated tools find roughly a third of accessibility problems. Always also test
// with the keyboard and a screen reader.

const { chromium } = require('playwright');
const { AxeBuilder } = require('@axe-core/playwright');
const { spawn } = require('node:child_process');
const fs = require('node:fs');

const PORT = 4174;
const BASE = `http://localhost:${PORT}/`;
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

// [name, route, optional action that opens a state]
const scenarios = [
  ['Components', '#components'],
  ['Components · Select open', '#components', async (p) => { await p.getByRole('combobox', { name: 'Specialty' }).click(); }],
  ['Tokens', '#tokens'],
  ['Home', '#home'],
  ['Home · notifications open', '#home', async (p) => { await p.getByRole('button', { name: /^Notifications/ }).click(); }],
  ['Home · settings', '#home', async (p) => { await p.getByRole('button', { name: 'Settings' }).click(); }],
  ['Home · help', '#home', async (p) => { await p.getByRole('button', { name: 'Help' }).click(); }],
  ['Home · call dialog', '#home', async (p) => { await p.getByRole('button', { name: 'Call Joyce Doe' }).click(); }],
  ['Home · more menu', '#home', async (p) => { await p.getByRole('button', { name: 'More options for Joyce Doe' }).click(); }],
  ['Home · cancel confirmation', '#home', async (p) => {
    await p.getByRole('button', { name: 'More options for Joyce Doe' }).click();
    await p.getByRole('menuitem', { name: 'Cancel appointment' }).click();
  }],
  ['Appointments', '#appointments'],
  ['Appointments · booking dialog', '#appointments', async (p) => { await p.getByRole('button', { name: 'Book an appointment' }).click(); }],
  ['Patients', '#patients'],
  ['Patients · Register a Patient', '#patients', async (p) => { await p.getByRole('button', { name: 'Add a Patient' }).click(); }],
  ['Patients · Register with errors', '#patients', async (p) => {
    await p.getByRole('button', { name: 'Add a Patient' }).click();
    await p.getByRole('button', { name: 'Complete' }).click();
  }],
  ['Patients · patient details', '#patients', async (p) => { await p.getByRole('button', { name: 'Vick Davis', exact: true }).click(); }],
  ['Balance', '#balance'],
  ['Medications', '#medications'],
  ['Medications · patient details', '#medications', async (p) => { await p.getByRole('button', { name: 'Davies Tableaux', exact: true }).click(); }],
  ['Reports', '#reports'],
  ...['Monthly Patient Summary', 'Revenue Report', 'Treatment Outcomes', 'Growth Analysis'].map((t) => [
    `Reports · ${t}`, '#reports', async (p) => { await p.getByRole('button', { name: new RegExp('^' + t) }).click(); },
  ]),
];
const variants = [
  { name: 'desktop light', viewport: { width: 1440, height: 1024 }, theme: 'light' },
  { name: 'desktop dark', viewport: { width: 1440, height: 1024 }, theme: 'dark' },
  { name: 'phone light', viewport: { width: 375, height: 812 }, theme: 'light' },
];
const mobileOnly = [['Phone · menu open', '#home', async (p) => { await p.getByRole('button', { name: 'Open menu' }).click(); }]];

(async () => {
  const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'ignore' });
  try {
    for (let i = 0; i < 60; i++) {
      try { await fetch(BASE); break; } catch { await new Promise((r) => setTimeout(r, 250)); }
    }
    const browser = await chromium.launch();
    const results = [];
    for (const v of variants) {
      const list = v.viewport.width < 768 ? [...scenarios, ...mobileOnly] : scenarios;
      for (const [name, route, action] of list) {
        const context = await browser.newContext({ viewport: v.viewport });
        const page = await context.newPage();
        await page.goto(`${BASE}?theme=${v.theme}${route}`);
        await page.waitForTimeout(300);
        if (action) { await action(page); await page.waitForTimeout(300); }
        const r = await new AxeBuilder({ page }).withTags(TAGS).exclude('nav[aria-label="Preview"]').analyze();
        results.push({ scenario: name, variant: v.name, violations: r.violations });
        await context.close();
      }
    }
    await browser.close();

    // Group by rule
    const byRule = {};
    for (const r of results) {
      for (const v of r.violations) {
        const g = (byRule[v.id] ??= { id: v.id, impact: v.impact, help: v.help, url: v.helpUrl, where: new Set(), nodes: new Map() });
        g.where.add(`${r.scenario} (${r.variant})`);
        for (const n of v.nodes) g.nodes.set(n.target.join(' '), n.failureSummary?.split('\n').slice(1, 2).join(' ').trim());
      }
    }
    const rules = Object.values(byRule);
    fs.writeFileSync('a11y-report.json', JSON.stringify(results, null, 2));
    const checks = results.length;
    console.log(`\nAxe (WCAG 2.2 A/AA): ${checks} checks · ${scenarios.length} screens/states × ${variants.length} variants\n`);
    if (!rules.length) {
      console.log('✓ No violations found.');
    } else {
      for (const g of rules) {
        console.log(`✗ [${g.impact}] ${g.id} — ${g.help}`);
        console.log(`  ${g.url}`);
        console.log(`  in ${g.where.size} check(s), e.g.: ${[...g.where].slice(0, 3).join(' · ')}`);
        for (const [t, why] of [...g.nodes].slice(0, 4)) console.log(`    · ${t}${why ? ' — ' + why : ''}`);
      }
      console.log(`\n✗ ${rules.length} rule(s) violated`);
    }
    process.exitCode = rules.length ? 1 : 0;
  } finally {
    server.kill();
  }
})();
