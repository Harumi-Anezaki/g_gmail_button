# VERIFY.md — 動作確認・検証手順

変更後は以下を確認する。

1. **秘密情報の検査**
   ```bash
   python "$HOME/.gemini/config/scripts/check_secrets.py" --all
   ```
   検出 0 件であること、およびプロジェクト内に PC 固有のローカル絶対パスが含まれていないことを確認する。

2. **構文チェック**
   ```bash
   node --check script.user.js
   ```
   エラーが出ないことを確認する。

3. **ブラウザ（Gmail）でのスモークテスト**
   - [ ] Tampermonkey に `script.user.js` を導入し、`https://mail.google.com/` を開く。
   - [ ] ラベル付きメールを開き、ラベルを外す「✕」ボタン（`.wYeeg:has(.hO)`）のみが 3 倍に拡大されていること。
   - [ ] 拡大したボタンが隣の文字や他のラベルと被っていないこと。
   - [ ] ホバー時にカーソルが指マークになり、クリックでラベルが正常に外れること。
   - [ ] `.hO` を持たない要素や他の Gmail UI が崩れていないこと。
   - [ ] DevTools コンソールに CSP / Trusted Types エラーや未処理例外が出ていないこと。

4. **ドキュメント同期**
   - [ ] 対象 URL（`@match`）・権限（`@grant`）・拡大倍率などの仕様変更がある場合、`docs/SPEC.md` と 3 言語の README を同期更新したこと。
