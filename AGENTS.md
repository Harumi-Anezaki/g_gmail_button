# AGENTS.md

AIエージェントおよび開発者向けのプロジェクト共通規約です。コードを変更する前に、本ファイルと `docs/` 配下を必ず確認してください。

---

## 1. Project Core（地図と絶対制約）

### プロジェクト概要
- **名称**: `g_gmail_button`
- **種別**: `tampermonkey-single`（ビルドなしの単一 `.user.js`、外部 API 不使用）
- **目的**: Gmail（`https://mail.google.com/*`）において、ラベルを外す「✕」ボタン（`.wYeeg:has(.hO)`）のみを 3 倍（`scale(3)`）に拡大し、隣接要素と重ならない左右余白（`12px`）およびポインターカーソルを付与する。

### ディレクトリ構成
```text
.
├── AGENTS.md           # 本ファイル（プロジェクト地図・実装規約）
├── script.user.js      # ユーザースクリプト本体（単一ファイル完結、現行 v1.4）
├── .gitignore          # Git 除外設定
├── docs/
│   ├── SPEC.md         # 実装済み機能の仕様書
│   ├── DECISIONS.md    # 設計判断・実装しない機能（Non-Goals）・改善バックログ
│   └── VERIFY.md       # 変更後の動作確認手順
├── README.md           # 英語版 README
├── README.ja.md        # 日本語版 README
└── README.zh-CN.md     # 簡体字中国語版 README
```

### 詳細ドキュメント
- 仕様・対象サイト・権限: `docs/SPEC.md`
- 設計判断・Non-Goals・改善バックログ: `docs/DECISIONS.md`
- 変更後の検証手順: `docs/VERIFY.md`

### 編集前後の必須フロー
1. **編集前**: `docs/SPEC.md` と `docs/DECISIONS.md` を確認し、既存仕様と Non-Goals を把握する。
2. **編集時**: 無関係な既存箇所を書き換えず、最小差分で変更する。
3. **ドキュメント同期**: 機能・対象 URL（`@match`）・権限（`@grant`）・拡大倍率などユーザー可視の変更を行った場合は、完了前に `docs/SPEC.md` と 3 言語の README（`README.md` / `README.ja.md` / `README.zh-CN.md`）を同期更新する。
4. **編集後**: `docs/VERIFY.md` の手順に従って検証する。

### 絶対禁止事項（Guardrails）
1. **秘密情報・個人パスを直書きしない**: API キー・トークン・認証情報・PC 固有のローカル絶対パス（ユーザー名を含むパス等）をコードやドキュメントに書かない。将来キーや設定値が必要になった場合も `GM_setValue` / `GM_getValue` を使用し、コードに直書きしない。
2. **`.agents/` を作らない**: リポジトリ内に `.agents/` や `.agents/hooks.json` を置かない（公開クリーン原則）。
3. **Non-Goals を勝手に実装しない**: `docs/DECISIONS.md` に記載した Non-Goals（外部 API 通信、永続ストレージ、ビルドツール導入など）を明示的な指示なしに追加しない。

---

## 2. Coding & UI Conventions（現行コード基準の実装規約）

### ファイル構成・分割閾値
- `script.user.js` の単一ファイル構成を維持し、全体を即時実行関数（`'use strict'`）で包む。
- コード量が増えた場合も外部ファイル分割やバンドラ導入は行わず、ファイル内の論理セクションコメントで整理する。

### 命名規則（Do / Don't）
- **変数・関数**: `camelCase`（現行: `style`）
  - Do: `style`, `labelStyle`
  - Don't: 意図不明な 1 文字変数、`snake_case` との混在
- **定数**: 追加する場合は `UPPER_SNAKE_CASE`（例: `SCALE_FACTOR`）
- **独自クラス・属性**: 追加する場合は Gmail 側との衝突を避ける固有プレフィックス（`ggb-` / `data-ggb-`）を付与する。

### 状態管理・CSP 規約
- 実行状態・ストレージ・外部通信は持たず、起動時の `<style>` 要素挿入のみで完結させる。
- Gmail の Trusted Types / CSP セキュリティエラーを回避するため、`innerHTML` は使用禁止とし、`style.textContent` を使用する。
- 現行メタデータは `@grant none`。将来 `GM_*` 権限を追加する場合は、Tampermonkey のサンドボックス化による `window` 参照挙動の変化を事前点検する。

### UI・スタイリング方針
- 独自のパネル・ボタン・通知などの UI は追加せず、Gmail 標準 UI の対象要素（`.wYeeg:has(.hO)`）のみを `!important` 付き CSS で最小限に調整する。
- **現行コードの外れ値メモ**（機能変更と混ぜて無断修正しない）:
  - `script.user.js` 16 行目の過去修正メモコメント（`// 【修正点】...`）
  - `script.user.js` 32 行目の CSS 閉じ括弧 `}` のインデントずれ
