// Testa a estrutura do Claude funcionário (funcionario/) e o instalador dela.

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';
import { BLOCK_START, FUNCIONARIO_MARKERS, withBlock } from '../scripts/lib/adopt.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const read = (path: string) => readFileSync(join(root, path), 'utf8');
const skills = readdirSync(join(root, 'funcionario', 'skills'));
const contrato = read('funcionario/contrato.md');

describe('funcionario: contrato e skills', () => {
  it('cada SKILL.md segue o padrão Agent Skills', () => {
    for (const skill of skills) {
      const text = read(`funcionario/skills/${skill}/SKILL.md`);
      const field = (key: string) => new RegExp(`^${key}: (.+)$`, 'm').exec(text.split(/^---$/m)[1] ?? '')?.[1];
      assert.equal(field('name'), skill, `${skill}: name diferente da pasta`);
      const description = field('description') ?? '';
      assert.ok(description.length > 0 && description.length <= 1024, `${skill}: description vazia ou com mais de 1024 caracteres`);
    }
  });

  it('o contrato cita cada skill do funcionário, e cada skill citada existe', () => {
    for (const skill of skills) assert.ok(contrato.includes('`' + skill + '`'), `${skill}: falta no contrato`);
    const table = contrato.split('## 9. As skills')[1] ?? '';
    for (const [, name] of table.matchAll(/^\| `([a-z-]+)` \|/gm)) assert.ok(skills.includes(name as string), `${name}: skill citada não existe`);
  });

  it('o contrato mantém os limites fixos e a melhoria contínua', () => {
    assert.match(contrato, /robôs em live/);
    assert.match(contrato, /Commit, push e PR só quando eu pedir/);
    assert.match(contrato, /Lente do fluxo/);
    assert.match(contrato, /Lente da autonomia/);
    assert.match(contrato, /só depois que eu aprovar/);
    assert.match(contrato, /hybrid-book-skill/);
  });
});

describe('funcionario: instalador', () => {
  const run = (home: string, ...args: string[]) =>
    spawnSync(process.execPath, [join(root, 'scripts', 'adopt-funcionario.ts'), ...args], {
      encoding: 'utf8',
      env: { ...process.env, FUNCIONARIO_HOME: home },
    });

  const withHome = (body: (home: string) => void) => {
    const home = mkdtempSync(join(tmpdir(), 'funcionario-'));
    try {
      body(home);
    } finally {
      rmSync(home, { recursive: true, force: true });
    }
  };

  it('instala as skills e o bloco sem apagar o resto do CLAUDE.md, e pode rodar de novo', () => {
    withHome((home) => {
      mkdirSync(join(home, '.claude'));
      const mine = `# Minhas regras\n\nNão mexa.\n\n${withBlock(undefined, 'pipeline')}`;
      writeFileSync(join(home, '.claude', 'CLAUDE.md'), mine);
      for (let i = 0; i < 2; i++) assert.equal(run(home).status, 0);
      const claude = readFileSync(join(home, '.claude', 'CLAUDE.md'), 'utf8');
      assert.ok(claude.startsWith(mine), 'o resto do arquivo mudou');
      assert.equal(claude.split(FUNCIONARIO_MARKERS[0]).length, 2, 'bloco duplicado');
      assert.equal(claude.split(BLOCK_START).length, 2, 'o bloco do pipeline mudou');
      assert.ok(claude.includes(contrato.trim()));
      for (const skill of skills) assert.ok(existsSync(join(home, '.claude', 'skills', skill, 'SKILL.md')));
    });
  });

  it('só troca uma skill com outro conteúdo usando --force, e o dry-run não grava', () => {
    withHome((home) => {
      const other = join(home, '.claude', 'skills', skills[0] as string);
      mkdirSync(other, { recursive: true });
      writeFileSync(join(other, 'SKILL.md'), 'minha versão');
      assert.equal(run(home).status, 1);
      assert.equal(run(home, '--force', '--dry-run').status, 0);
      assert.equal(readFileSync(join(other, 'SKILL.md'), 'utf8'), 'minha versão');
      assert.equal(run(home, '--force').status, 0);
      assert.notEqual(readFileSync(join(other, 'SKILL.md'), 'utf8'), 'minha versão');
    });
  });
});
