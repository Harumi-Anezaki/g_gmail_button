# SPEC.md — 実装済み仕様書

`script.user.js`（v1.4）の現行コードから読み取れる動作を記載する。

## 1. 基本情報

| 項目 | 内容 |
|---|---|
| 本体ファイル / バージョン | `script.user.js`（v1.4） |
| 対象サイト（`@match`） | `https://mail.google.com/*` |
| 実行タイミング（`@run-at`） | 未指定（Tampermonkey 既定値） |
| 使用権限（`@grant`） | `none` |
| 外部通信（`@connect`） | なし |
| 設定項目・ストレージ | なし |

## 2. 動作・スタイル仕様

1. **スタイル注入**
   - 即時実行関数（`'use strict'`）内で `<style>` 要素を生成する。
   - Trusted Types / CSP エラー回避のため、`innerHTML` ではなく `style.textContent` に CSS を代入する。
   - `document.head.appendChild(style)` でスタイルをページへ追加する。
2. **適用対象セレクタ**
   - `.wYeeg:has(.hO)`（`class="wYeeg"` の要素のうち、内部にラベル解除の「✕」ボタンを表す `class="hO"` を持つ要素のみを対象とする）。
3. **適用されるスタイル（すべて `!important`）**
   - `display: inline-block`
   - `transform: scale(3)`（3 倍に拡大）
   - `transform-origin: center`（中央を起点に拡大）
   - `margin-left: 12px` / `margin-right: 12px`（隣接する文字や他ラベルとの重なり防止）
   - `cursor: pointer`（ホバー時のカーソルを指マークに変更）
