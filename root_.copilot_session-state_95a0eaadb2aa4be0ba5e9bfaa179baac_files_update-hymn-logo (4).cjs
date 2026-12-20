const fs = require("node:fs");
const path = "/root/dagens-hymn/index.html";
const source = fs.readFileSync(path, "utf8");
const oldLogo = '<svg viewBox="0 0 64 64" class="size-10 shrink-0 text-gold" aria-hidden="true"><circle cx="32" cy="30" r="9" fill="none" stroke="currentColor" stroke-width="2.5"></circle><rect x="29.5" y="4" width="5" height="56" rx="1" fill="currentColor"></rect><rect x="8" y="27.5" width="48" height="5" rx="1" fill="currentColor"></rect><rect x="25" y="6" width="14" height="3.2" rx="0.6" fill="currentColor"></rect><rect x="25" y="54.5" width="14" height="3.2" rx="0.6" fill="currentColor"></rect><rect x="8" y="23" width="3.2" height="14" rx="0.6" fill="currentColor"></rect><rect x="52.8" y="23" width="3.2" height="14" rx="0.6" fill="currentColor"></rect></svg>';
const newLogo = '<img src="../church-emblem-new.png" class="size-10 shrink-0 text-gold hymn-logo" alt="Kyrkans medaljong med S:t Antonios och S:t Kyrillos"/>';
if (source.split(newLogo).length !== 2) throw new Error("Expected exactly one pre-rendered hymn logo.");
fs.writeFileSync(path, source.replace(newLogo, oldLogo));
