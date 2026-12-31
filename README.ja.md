# g_gmail_button

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

Gmail でラベルを外す「✕」ボタン（`.wYeeg:has(.hO)`）のみを 3 倍に拡大する Tampermonkey ユーザースクリプトです。

## 主な機能

- 内部に `.hO`（「✕」ボタン）を持つ `.wYeeg` 要素のみを `transform: scale(3)` で 3 倍に拡大
- 中央起点の拡大（`transform-origin: center`）と左右余白（`12px`）で隣接する文字や他ラベルとの重なりを防止し、ホバー時に指カーソルを表示
- `innerHTML` を使わず `style.textContent` で `<style>` を追加し、Gmail の CSP / Trusted Types エラーを回避してブラウザ内のみで完結

## 対象サイト

- `https://mail.google.com/*`

## 前提条件

- [Tampermonkey](https://www.tampermonkey.net/) 拡張機能を導入したブラウザ
- CSS `:has()` セレクタに対応したモダンブラウザ

## インストールと使い方

1. Tampermonkey のメニューから新規スクリプトを作成します。
2. テンプレートの内容を削除し、`script.user.js` の内容を貼り付けて保存します。
3. Gmail（`https://mail.google.com/`）を開きます（または再読み込みします）。
4. 設定操作なしで、ラベルを外す「✕」ボタンが自動的に拡大表示されます。

## 設定項目

- なし（API キーやユーザー設定は不要です）

## 使用する権限

- `@grant none`（特別な Tampermonkey 権限は不使用）
- 外部通信（`@connect`）およびストレージ権限（`GM_setValue` 等）は不使用

## 注意事項

- Gmail 側の内部クラス名（`.wYeeg` / `.hO`）に依存しているため、Gmail の UI や仕様変更により動作しなくなることがあります。
