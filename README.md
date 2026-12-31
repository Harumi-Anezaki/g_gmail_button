# g_gmail_button

[English](README.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

A Tampermonkey userscript that enlarges only the Gmail label remove "✕" button (`.wYeeg:has(.hO)`) to 3x size.

## Features

- Scales only `.wYeeg` elements containing `.hO` (the "✕" remove button) by `transform: scale(3)`
- Prevents overlap with adjacent text or other labels using `transform-origin: center` and `12px` left/right margins, and sets the pointer cursor on hover
- Injects a `<style>` element via `style.textContent` instead of `innerHTML` to avoid Gmail CSP / Trusted Types errors, running entirely inside the browser

## Supported Sites

- `https://mail.google.com/*`

## Requirements

- A browser with the [Tampermonkey](https://www.tampermonkey.net/) extension installed
- A modern browser supporting the CSS `:has()` selector

## Installation & Usage

1. Open the Tampermonkey menu and create a new userscript.
2. Delete the default template, paste the contents of `script.user.js`, and save.
3. Open (or reload) Gmail (`https://mail.google.com/`).
4. The label remove "✕" button is automatically enlarged with no configuration required.

## Configuration

- None (no API keys or user settings required)

## Permissions

- `@grant none` (no special Tampermonkey permissions used)
- No external network requests (`@connect`) or storage permissions (`GM_setValue`, etc.) are used

## Notes

- Because this script relies on Gmail's internal class names (`.wYeeg` / `.hO`), future Gmail UI or DOM changes may stop it from working.
