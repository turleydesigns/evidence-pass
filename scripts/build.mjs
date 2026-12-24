// Generates AGENTS.md and .cursor/rules/evidence-pass.mdc from the one source of truth,
// skills/evidence-pass/SKILL.md. Run `node scripts/build.mjs`; `node scripts/check.mjs` fails if they drift.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const RAW = 'https://raw.githubusercontent.com/turleydesigns/evidence-pass/main'

export function splitSkill(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n\n?([\s\S]*)$/)
  if (!m) throw new Error('SKILL.md has no frontmatter')
  const fm = {}
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':')
    if (i > 0) fm[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  }
  return { fm, body: m[2] }
}

export function render() {
  const skill = readFileSync(join(root, 'skills/evidence-pass/SKILL.md'), 'utf8')
  const { fm, body } = splitSkill(skill)
  const banner = (how) =>
    `<!-- Generated from skills/evidence-pass/SKILL.md by scripts/build.mjs. Edit the skill, then rebuild. -->\n` +
    `<!-- ${how} -->\n\n`
  const agents =
    banner(`For Codex, Gemini CLI, Aider, Copilot agent or any coding agent: save as .evidence-pass/AGENTS.md in your repo, then ask your agent to "run the evidence pass in .evidence-pass/AGENTS.md". Source: ${RAW}/AGENTS.md`) +
    body
  const mdc =
    `---\ndescription: ${fm.description}\nglobs:\nalwaysApply: false\n---\n\n` +
    banner(`For Cursor: save as .cursor/rules/evidence-pass.mdc, then ask the agent to "run the evidence pass". Source: ${RAW}/.cursor/rules/evidence-pass.mdc`) +
    body
  return { 'AGENTS.md': agents, '.cursor/rules/evidence-pass.mdc': mdc }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const [rel, text] of Object.entries(render())) {
    writeFileSync(join(root, rel), text)
    console.log('wrote', rel)
  }
}
