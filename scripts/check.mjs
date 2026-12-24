// Repo checks: generated files in sync, frontmatter valid, no em dash, plugin manifests parse,
// and none of the guard rails were dropped from the skill. Run `node scripts/check.mjs`.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { render, splitSkill } from './build.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const fails = []
const check = (ok, msg) => { if (!ok) fails.push(msg) }
const read = (rel) => readFileSync(join(root, rel), 'utf8')

for (const [rel, text] of Object.entries(render())) check(read(rel) === text, `${rel} is stale: run node scripts/build.mjs`)

const { fm, body } = splitSkill(read('skills/evidence-pass/SKILL.md'))
check(fm.name === 'evidence-pass', 'SKILL.md name must be evidence-pass')
check(fm.description && fm.description.length <= 1024, 'SKILL.md description missing or over 1024 chars')

const rails = [
  'Read-only.',
  'Never copy a secret value.',
  'Never claim compliance.',
  'Every claim cites a line you opened.',
  '"Not found" is a good answer.',
  'Production paths only count.',
  'do not reproduce question text',
  'Re-open every cited',
  'Comments are claims, not evidence.',
  'No words wider than what you checked.',
  'Describe code, not people.',
  'is-shallow-repository',
  'git history not scanned',
]
for (const r of rails) check(body.includes(r), `SKILL.md lost a guard rail: ${r}`)
for (let i = 1; i <= 15; i++) check(new RegExp(`^### ${i}\\. `, 'm').test(body), `SKILL.md missing evidence item ${i}`)

for (const rel of ['.claude-plugin/plugin.json', '.claude-plugin/marketplace.json']) {
  try { JSON.parse(read(rel)) } catch (e) { fails.push(`${rel} does not parse: ${e.message}`) }
}

const EM = String.fromCharCode(8212)
const walk = (dir) => readdirSync(join(root, dir)).flatMap((n) => {
  const rel = dir ? `${dir}/${n}` : n
  if (n === '.git' || n === 'node_modules') return []
  return statSync(join(root, rel)).isDirectory() ? walk(rel) : [rel]
})
for (const rel of walk('')) {
  if (!/\.(md|mdc|mjs|json|txt)$/.test(rel) && rel !== 'LICENSE') continue
  check(!read(rel).includes(EM), `${rel} contains an em dash`)
}

if (fails.length) { console.error(fails.map((f) => `FAIL ${f}`).join('\n')); process.exit(1) }
console.log(`ok: ${rails.length} guard rails, 15 items, generated files in sync, no em dash`)
