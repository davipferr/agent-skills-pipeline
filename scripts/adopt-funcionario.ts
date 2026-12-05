// npm run adopt:funcionario [-- --force] [--dry-run]
//
// Instala a estrutura do Claude funcionário (funcionario/) na pasta do usuário, para valer em
// todas as sessões: as skills de funcionario/skills/ vão para ~/.claude/skills/, e o
// funcionario/contrato.md vai para um bloco marcado do ~/.claude/CLAUDE.md. O resto do arquivo
// não muda; rodar de novo troca só o bloco.
//
// Uma skill com o mesmo nome e outro conteúdo só é trocada com --force.
// FUNCIONARIO_HOME troca a pasta do usuário (usado nos testes).

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { FUNCIONARIO_MARKERS, snapshot, withBlock } from './lib/adopt.ts';

const REPO_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const SOURCE = join(REPO_ROOT, 'funcionario');

const { values } = parseArgs({ options: { force: { type: 'boolean' }, 'dry-run': { type: 'boolean' } } });

const home = process.env.FUNCIONARIO_HOME || homedir();
const skillsDir = join(home, '.claude', 'skills');
const claudeMd = join(home, '.claude', 'CLAUDE.md');
const skills = readdirSync(join(SOURCE, 'skills'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort();

const different = skills.filter((name) => existsSync(join(skillsDir, name)) && snapshot(join(skillsDir, name)) !== snapshot(join(SOURCE, 'skills', name)));
if (different.length > 0 && !values.force) {
  console.error(`\nEstas skills já existem com outro conteúdo:\n${different.map((n) => join(skillsDir, n)).join('\n')}\n\nConfira e rode de novo com --force para trocá-las.\n`);
  process.exit(1);
}

console.log(`\nInstalando o funcionário em ${home}\n`);
for (const name of skills) console.log(`  .claude/skills/${name}/`);
console.log('  .claude/CLAUDE.md (bloco do funcionário)');

if (values['dry-run']) {
  console.log('\n(dry-run: nada foi gravado)\n');
  process.exit(0);
}

for (const name of skills) {
  rmSync(join(skillsDir, name), { recursive: true, force: true });
  cpSync(join(SOURCE, 'skills', name), join(skillsDir, name), { recursive: true });
}
mkdirSync(dirname(claudeMd), { recursive: true });
const existing = existsSync(claudeMd) ? readFileSync(claudeMd, 'utf8') : undefined;
writeFileSync(claudeMd, withBlock(existing, readFileSync(join(SOURCE, 'contrato.md'), 'utf8'), FUNCIONARIO_MARKERS));

console.log(`\nContrato e ${skills.length} skills instalados. Vale a partir da próxima sessão.\n`);
