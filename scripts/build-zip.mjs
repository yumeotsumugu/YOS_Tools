// 利用者向けダウンロード用 ZIP（site/YOS_Tools.zip）を作る。使い方: node scripts/build-zip.mjs
// コミット済みの site/ が対象。公開時に GitHub Actions が実行するので、ZIP はコミットしない。
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const OUT = 'site/YOS_Tools.zip';

// ツールの動作に不要なもの（site/ からの相対）
const EXCLUDE = [
  '**/README.md',
  '**/.git*',
  'ImageMaker/loop_checker.html', // 開発時の確認用ページ
  'ImageMaker/icon.png', // 以下は未使用の旧アイコン
  'ImageMaker/icon.svg',
  'ImageMaker/assets/icons/**',
];

execFileSync(
  'git',
  [
    ...['-c', 'core.autocrlf=false', '-c', 'core.eol=lf'], // Windows でも中身を変換しない
    ...['archive', '--format=zip', '--prefix=YOS_Tools/', `--output=${OUT}`],
    '--add-file=THIRD_PARTY_LICENSES.md', // 同梱ライブラリのライセンス表示
    ...['HEAD:site', '--', '.'],
    ...EXCLUDE.map((p) => `:(exclude,glob)${p}`),
  ],
  { cwd: root, stdio: 'inherit' },
);
console.log(`OK: ${OUT}`);
