# YOS Tools — AI エージェント向けの入口

Codex など、Claude Code 以外の AI で作業するときに読むファイル。
**詳しいルールは [`CLAUDE.md`](CLAUDE.md) にある。作業前に必ず読んで従うこと。**
内容が食い違う場合は `CLAUDE.md` を優先する。

Claude Code の hook と `/save` は使えないため、次を自分で行う。

- `main` に直接コミットしない。作業は `main` から切ったブランチで行う。
- コミット前に `npm run check` と `npm run format:check` を実行し、失敗したらコミットしない
  （初回だけ `npm ci` が必要。整形は `npm run format`）。
- `.env` などの秘密情報は、読まない・コミットしない。
- `git push --force` と `git reset --hard` は使わない。
- 保存は [`.claude/skills/save/SKILL.md`](.claude/skills/save/SKILL.md) と同じ手順で行う。
  PR の作成は毎回ユーザーに確認する。
- コミット末尾の `Co-Authored-By` は、実際に作業した AI の名前にする。
- ユーザーとのやり取り・コミットメッセージは日本語で書く。
