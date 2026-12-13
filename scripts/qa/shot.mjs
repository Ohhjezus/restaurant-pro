// usage: node shot.mjs <route> <width> <theme> <out> [selector...]
import { chromium } from "/home/claude/.npm-global/lib/node_modules/playwright/index.mjs";
const [route, w, theme, out, ...sels] = process.argv.slice(2);
const b = await chromium.launch(); const ctx = await b.newContext({ viewport:{width:+w,height: +w<700?844:900} });
await ctx.addInitScript((t)=>{try{localStorage.setItem("sk-theme",t)}catch{}}, theme);
await ctx.route("**/images.unsplash.com/**", r => r.fulfill({ contentType:"image/svg+xml", body:'<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"><rect width="9" height="9" fill="#b98"/></svg>' }));
await ctx.route("**/www.google.com/maps**", r => r.fulfill({ contentType:"text/html", body:"MAP" }));
const p = await ctx.newPage(); const errs=[]; p.on("pageerror",e=>errs.push(e.message));
await p.goto("http://localhost:4173"+route); await p.waitForTimeout(700);
let i=0;
for (const s of (sels.length?sels:["body"])) {
  if (s!=="body") { await p.locator(s).first().scrollIntoViewIfNeeded(); await p.evaluate(()=>scrollBy(0,0)); }
  await p.waitForTimeout(900); await p.screenshot({ path: `${out}-${i++}.png` });
}
if (errs.length) console.log("ERR", errs); await b.close();
