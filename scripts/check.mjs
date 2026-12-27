// 構文・リンク切れ・秘密情報の検査。使い方: node scripts/check.mjs [ファイル...]
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const args = process.argv.slice(2).map((f) => f.replaceAll('\\', '/'));
// 追跡済み＋未追跡（.gitignore 対象は除く）
const all = execFileSync('git', ['ls-files', '-z', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' })
  .split('\0')
  .filter((f) => f && existsSync(f));
const files = args.length ? all.filter((f) => args.includes(f)) : all;
const errors = [];

const SECRET =
  /AKIA[0-9A-Z]{16}|AIza[\w-]{35}|gh[pousr]_[A-Za-z0-9]{36}|github_pat_\w{50,}|sk-[\w-]{24,}|xox[baprs]-[\w-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY/;
const INLINE = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g;

function checkSyntax(code, file) {
  try {
    new vm.Script(code, { filename: file });
  } catch (e) {
    errors.push(`構文エラー: ${file}: ${e.message}`);
  }
}

for (const file of files) {
  const name = path.posix.basename(file);
  if (/^\.env(\.|$)/.test(name) && name !== '.env.example') errors.push(`秘密情報ファイル: ${file}`);
  if (/\/lib\//.test(file) || !/\.(html|css|js|mjs|json|md|ya?ml|txt)$/.test(file)) continue;

  const text = readFileSync(file, 'utf8');
  if (SECRET.test(text)) errors.push(`秘密情報らしき文字列: ${file}`);
  if (file.endsWith('.js')) checkSyntax(text, file);
  if (!file.endsWith('.html')) continue;

  for (const m of text.matchAll(INLINE)) checkSyntax(m[1], file);
  const refs = [...text.replace(INLINE, '').matchAll(/\b(?:src|href)="([^"#?]+)/g)].map((m) => m[1]);
  if (file === 'site/index.html') refs.push(...[...text.matchAll(/\bpath: '([^']+)'/g)].map((m) => m[1]));
  for (const ref of refs) {
    if (/^(https?:|data:|mailto:)/.test(ref)) continue;
    if (!existsSync(path.join(path.dirname(file), ref))) errors.push(`リンク切れ: ${file} → ${ref}`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${files.length} ファイル`);
