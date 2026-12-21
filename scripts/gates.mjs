#!/usr/bin/env node
// Agent Harness gates for FREE-Payment-Gateways.
//
// Runs every applicable gate, streams output, and writes the full log to
// .agent-space/evidence/<UTC timestamp>-gates.log. After a build it prints a
// SHA256 registry table for the generated SPA artifacts (paste into
// .agent-space/ARTIFACTS.md).
//
// Usage:
//   node scripts/gates.mjs           # all gates (incl. SPA build)
//   node scripts/gates.mjs --quick   # skip the SPA build (faster)
//
// Exit code: 0 = all gates passed, 1 = a gate failed (log says which).

import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync, readdirSync, statSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();
const quick = process.argv.includes('--quick');
const stamp = new Date().toISOString().replace(/[:.]/g, '-');
const evidenceDir = join(root, '.agent-space', 'evidence');
mkdirSync(evidenceDir, { recursive: true });
const logPath = join(evidenceDir, `${stamp}-gates.log`);

const lines = [];
const log = (s) => { lines.push(s); console.log(s); };

const gates = [
  ['gateway tests', ['test']],
  ['SPA typecheck', ['run', 'typecheck:app']],
  ['SPA unit tests', ['run', 'test:app']],
  ...(quick ? [] : [['SPA build', ['run', 'build:app']]]),
];

log(`# gates run ${new Date().toISOString()}  (quick=${quick})`);
log(`# node ${process.version} · cwd ${root}`);

let failed = null;
for (const [name, args] of gates) {
  log(`\n## ${name}: npm ${args.join(' ')}`);
  const r = spawnSync('npm', args, { cwd: root, shell: true, encoding: 'utf8' });
  if (r.stdout) log(r.stdout.trimEnd());
  if (r.stderr) log(r.stderr.trimEnd());
  if (r.status !== 0) {
    failed = name;
    log(`\n❌ GATE FAILED: ${name} (exit ${r.status})`);
    break;
  }
  log(`✅ ${name} passed`);
}

// Artifact registry helper: hash the built SPA output (only when it exists).
function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) out.push(...walk(full));
    else out.push({ full, size: st.size });
  }
  return out;
}

const appDir = join(root, 'public', 'app');
if (!failed) {
  try {
    statSync(appDir);
    log('\n## SPA artifacts (paste into .agent-space/ARTIFACTS.md)');
    log('| Artifact | File | Version | Size (bytes) | SHA256 | Built by | Verified |');
    log('|---|---|---|---|---|---|---|');
    const version = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version;
    for (const f of walk(appDir)) {
      const buf = readFileSync(f.full);
      const sha = createHash('sha256').update(buf).digest('hex').toUpperCase();
      const rel = relative(root, f.full).replace(/\\/g, '/');
      log(`| fpg-spa | \`${rel}\` | ${version} | ${f.size} | \`${sha}\` | npm run build:app | build gate |`);
    }
  } catch {
    log('\n(no public/app build output to register)');
  }
}

writeFileSync(logPath, lines.join('\n') + '\n', 'utf8');
console.log(`\nEvidence written: ${relative(root, logPath)}`);

if (failed) process.exit(1);
console.log('✅ ALL GATES PASSED');
