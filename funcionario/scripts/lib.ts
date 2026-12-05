import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

/** Os marcadores do bloco do contrato no ~/.claude/CLAUDE.md. */
export const MARKERS: [string, string] = ['<!-- funcionario: início -->', '<!-- funcionario: fim -->'];

/**
 * O arquivo com o contrato num bloco marcado. O resto do arquivo não muda: rodar de novo troca
 * só o bloco, no mesmo lugar, e um arquivo sem o bloco o recebe no fim.
 */
export function withBlock(existing: string | undefined, content: string): string {
  const [blockStart, blockEnd] = MARKERS;
  const block = `${blockStart}\n${content.trim()}\n${blockEnd}\n`;
  if (!existing?.trim()) return block;
  const start = existing.indexOf(blockStart);
  const end = existing.indexOf(blockEnd);
  if (start !== -1 && end > start) {
    return existing.slice(0, start) + block + existing.slice(end + blockEnd.length).replace(/^\r?\n/, '');
  }
  return existing.replace(/\s*$/, '\n\n') + block;
}

/** O conteúdo de uma pasta num texto só, para comparar duas pastas. */
export function snapshot(dir: string): string {
  const files = readdirSync(dir, { recursive: true, encoding: 'utf8' })
    .filter((file) => statSync(join(dir, file)).isFile())
    .sort();
  return JSON.stringify(files.map((file) => [file, readFileSync(join(dir, file), 'utf8')]));
}
