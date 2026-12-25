// ==UserScript==
// @name         Twitter image viewing enhancement
// @icon         https://twitter.com/favicon.ico
// @namespace    https://moe.best/
// @version      2.0.0
// @author       Jindai Kirin
// @include      https://x.com/*
// @include      https://twitter.com/*
// @license      MIT
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-end
// @downloadURL https://raw.githubusercontent.com/AzimsTech/Userscripts/release/release/Twitter20image20viewing20enhancement.user.js
// @updateURL https://raw.githubusercontent.com/AzimsTech/Userscripts/release/release/Twitter20image20viewing20enhancement.meta.js
// ==/UserScript==
(()=>{"use strict";let t=GM_getValue("enableDragToSwitch",!1);GM_registerMenuCommand("Drag to switch images",()=>{t=confirm(`Do you want to enable drag to switch images?
Current: ${t?"Enabled":"Disabled"}

Please refresh to take effect after modification.`),GM_setValue("enableDragToSwitch",t)}),t&&GM_addStyle("img{-webkit-user-drag:none}");const g=e=>document.querySelector(`button[aria-label] > svg[data-icon="${e}"]`)?.parentElement,a=e=>g(e)?.click(),o=()=>a("icon-close-md"),c=()=>a("icon-arrow-left"),u=()=>a("icon-arrow-right"),n=e=>e.tagName=="IMG"&&e.baseURI.includes("/photo/");if(window.addEventListener("wheel",({deltaY:e,target:i})=>{(n(i)||i.dataset.testid==="swipe-to-dismiss")&&(e<0?c():e>0&&u())},{capture:!0,passive:!0}),t){let e=0,i=0;window.addEventListener("mousedown",({clientX:r,clientY:s})=>{e=r,i=s},{capture:!0,passive:!0}),window.addEventListener("mouseup",({button:r,clientX:s,clientY:w,target:f})=>{if(r!==0||!n(f))return;const[d,l]=[s-e,w-i].map(Math.abs),m=s-e;d<=10&&l<=10&&o(),l<=d&&(m>0?c():m<0&&u())},{capture:!0,passive:!0})}else document.addEventListener("click",e=>{n(e.target)&&(o(),e.stopPropagation())},{capture:!0,passive:!0})})();
