// 編集後に自動実行: js/css/json は Prettier で整形し、html/js は検査する
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
let file;
try {
  file = JSON.parse(readFileSync(0, 'utf8')).tool_input?.file_path;
} catch {
  process.exit(0);
}
if (!file) process.exit(0);

const rel = path.relative(root, path.resolve(root, file));
if (rel.startsWith('..') || path.isAbsolute(rel)) process.exit(0); // プロジェクト外は対象外

function run(args) {
  const r = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8' });
  if (r.status !== 0) {
    console.error(`編集後の検査で問題: ${rel}\n${r.stderr}`);
    process.exit(2); // 2 で終了すると内容が Claude に伝わる
  }
}

const prettier = path.join(root, 'node_modules', 'prettier', 'bin', 'prettier.cjs');
if (/\.(css|js|mjs|json)$/i.test(rel) && existsSync(prettier)) run([prettier, '--write', rel]);
if (/\.(html|js)$/i.test(rel)) run([path.join(root, 'scripts', 'check.mjs'), rel]);
