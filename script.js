// ==UserScript==
// @name         Platinum Cookie
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Prevent specific user/company posts/likes from ever showing on LinkedIn feed immediately
// @author       Fehmi Can Okur
// @match        https://www.linkedin.com/*
// @grant        GM_addStyle
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    // Add here the names of the people/companies you want to block
    const blockedNames = [""];

    // Make invisible with CSS before DOM painting
    blockedNames.forEach(name => {
        GM_addStyle(`
            div.feed-shared-update-v2:has(*:contains("${name}")),
            div.update-components-card:has(*:contains("${name}")) {
                display: none !important;
            }
        `);
    });

    // Remove incoming content as soon as it drops into the DOM
    function hidePosts() {
        document.querySelectorAll('div.feed-shared-update-v2, div.update-components-card').forEach(post => {
            blockedNames.forEach(name => {
                if (post.innerText.includes(name)) {
                    post.remove();
                }
            });
        });
    }

    const observer = new MutationObserver(hidePosts);
    observer.observe(document, { childList: true, subtree: true });
})();