# DECISIONS.md — 設計判断・Non-Goals・整理バックログ

## 1. 設計判断（現行コードおよび移行記録）
- **D-001**: Gmail の Trusted Types / CSP セキュリティエラーを回避するため、`innerHTML` ではなく `style.textContent` を使用して `<style>` を注入する。
- **D-002**: ラベル文字列など他の `.wYeeg` 要素に影響させずラベル解除の「✕」ボタンのみを拡大するため、`:has(.hO)` で対象を限定し、3 倍拡大に伴う重なりを `transform-origin: center` と左右マージン `12px` で回避する。
- **D-003（2026-12-31）**: ガードレール移行時に、コード内容を変更せず `script.user.json` から Tampermonkey 標準拡張子の `script.user.js` へリネームした。

## 2. Non-Goals（意図的に実装しない機能）
- **現行構成から確定している方針**:
  - 外部 API 通信・永続ストレージ（`GM_setValue` / `localStorage` 等）・ビルドツールの導入は行わず、単一 `.user.js` による CSS 注入のみで完結させる。
- **ユーザー確認待ち（必要に応じて追記）**:
  - 倍率・余白を変更するための画面設定 UI を持たせない方針か
  - Gmail 内の他のボタンを拡大対象に含めない方針か

## 3. 改善・整理バックログ（段階 4：別作業で対応）

| 番号 | 優先度 | 場所 | 内容 |
|---|---|---|---|
| B-201 | 低 | `script.user.js` 16 行目・32 行目 | 過去の修正経緯コメント（`// 【修正点】...`）の整理および CSS 閉じ括弧 `}` のインデント整形 |
| B-202 | 低 | `script.user.js` メタデータ・挿入処理 | `@run-at` 未指定のため、万一 `document.head` 未生成時に実行された場合の安全策（`@run-at document-end` の明示、または `document.documentElement` へのフォールバック）の要否検討 |
