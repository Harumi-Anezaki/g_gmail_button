# g_gmail_button

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

仅将 Gmail 中移除标签的“✕”按钮（`.wYeeg:has(.hO)`）放大至 3 倍的 Tampermonkey 用户脚本。

## 主要功能

- 仅对内部包含 `.hO`（“✕”移除按钮）的 `.wYeeg` 元素应用 `transform: scale(3)` 放大 3 倍
- 通过居中缩放（`transform-origin: center`）和左右外边距（`12px`）避免与相邻文字或其他标签重叠，并在悬停时显示指针光标
- 使用 `style.textContent` 而非 `innerHTML` 注入 `<style>` 标签，规避 Gmail 的 CSP / Trusted Types 错误，完全在浏览器本地运行

## 支持网站

- `https://mail.google.com/*`

## 前提条件

- 已安装 [Tampermonkey](https://www.tampermonkey.net/) 扩展程序的浏览器
- 支持 CSS `:has()` 选择器的现代浏览器

## 安装与使用方法

1. 打开 Tampermonkey 菜单，新建用户脚本。
2. 删除默认模板内容，粘贴 `script.user.js` 的内容并保存。
3. 打开（或重新加载）Gmail（`https://mail.google.com/`）。
4. 无需任何配置，移除标签的“✕”按钮会自动放大显示。

## 配置项

- 无（不需要 API 密钥或用户设置）

## 使用权限

- `@grant none`（不使用任何特殊 Tampermonkey 权限）
- 不使用外部通信（`@connect`）或存储权限（`GM_setValue` 等）

## 注意事项

- 脚本依赖 Gmail 内部类名（`.wYeeg` / `.hO`），Gmail 界面或 DOM 结构变更可能导致脚本失效。
