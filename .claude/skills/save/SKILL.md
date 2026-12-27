---
name: save
description: 変更を検査し、ブランチ作成・日本語コミット・GitHub への push までを行う
disable-model-invocation: true
---

# /save — 検査して保存し、GitHub へ反映する

次の順に実行する。止める条件に当たったら、以降は行わず日本語で報告する。

1. `git status` と `git diff`（ステージ済みは `git diff --staged`）で変更を確認する。
   未追跡ファイルは中身も確認する（`.env` など秘密情報らしいものは開かない）。
   変更も未 push のコミットもなければ、そう伝えて終わる。
2. `.env`・鍵・トークンなどの秘密情報や、今回の作業と関係なさそうなファイルがあれば、
   **何もステージせずに止めて**、ファイル名と理由を報告する。秘密の値そのものは表示しない。
3. `npm run check` と `npm run format:check` を実行する。
   失敗したら**コミットせずに**内容を報告する。勝手に直さない。
4. 利用者に見える変更なのに `CHANGELOG.md` と `site/index.html#changelog` が未更新なら、
   止めて追記するか確認する。
5. `git fetch` し、現在のブランチを確認する。`main` にいる場合や、このブランチの PR が
   マージ済みの場合は、内容に合う英小文字の名前（例: `add-qr-logo`）で
   `git switch -c <名前> --no-track origin/main` を実行する。切り替えに失敗したら止めて報告する。
   `main` に未 push のコミットがある場合も、止めて報告する。
6. 意味のある単位に分け、ファイル名を指定して `git add` し、日本語でコミットする。
   `git add -A` は使わない。末尾の Co-Authored-By は CLAUDE.md に従う。
7. `git push -u origin <ブランチ名>` で push する。拒否されても強制 push はしない。
8. `gh pr list --head <ブランチ名> --state open` で PR を確認する。
   - なければ、作成するかユーザーに確認する。了承されたときだけ `gh pr create` を使う。
   - あれば「PR を更新しました」と URL を伝える。
9. 最後に、コミット内容・push 先・PR の状態を短くまとめる。
