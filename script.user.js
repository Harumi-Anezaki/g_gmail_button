// ==UserScript==
// @name         g_gmail_button
// @namespace    http://tampermonkey.net/
// @version      1.4
// @description  Gmailのラベルを外す✕ボタン(wYeeg)のみを3倍にします
// @author       You
// @match        https://mail.google.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const style = document.createElement('style');
    
    // 【修正点】innerHTML ではなく textContent を使用することでセキュリティエラーを回避します
    style.textContent = `
        /* class="wYeeg" のうち、内部に class="hO" (✕ボタン) を持つものだけを拡大 */
        .wYeeg:has(.hO) {
            display: inline-block !important;
            transform: scale(3) !important;
            
            /* 拡大の起点を中心にする */
            transform-origin: center !important;
            
            /* 3倍になった分、隣の文字や他のラベルと被らないように左右に余白を追加 */
            margin-left: 12px !important;
            margin-right: 12px !important;
            
            /* マウスカーソルを指マークにする */
            cursor: pointer !important;
    }
    `;
    
    document.head.appendChild(style);
})();