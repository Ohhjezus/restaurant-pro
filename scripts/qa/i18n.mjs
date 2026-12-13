import { chromium } from "/home/claude/.npm-global/lib/node_modules/playwright/index.mjs";
const b = await chromium.launch();
for (const lang of ["zh","ru","th"]) { const ctx = await b.newContext({ viewport:{width:390,height:844} });
await ctx.addInitScript((l)=>{try{localStorage.setItem("sk-lang",l)}catch{}}, lang);
await ctx.route("**/images.unsplash.com/**", r => r.fulfill({ contentType:"image/svg+xml", body:'<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>' }));
const p = await ctx.newPage();
const left = new Set();
for (const r of ["/pink-salmon/","/pink-salmon/menu/","/pink-salmon/book/"]) {
  await p.goto("http://localhost:4173"+r); await p.waitForTimeout(900);
  if (r.includes("book")) { await p.locator("form [aria-pressed]").nth(1).click(); await p.waitForTimeout(200); await p.locator("form button[type=submit]").click(); await p.waitForTimeout(300); }
  const txt = await p.evaluate(()=>document.body.innerText);
  for (const m of txt.matchAll(/[A-Za-z][A-Za-z'’-]+(?:[ ,.-]+[A-Za-z][A-Za-z'’-]+){1,}/g)) { const s=m[0]; if (!/Pink Salmon|Beachhouse|Burma Digital|Jomtien|Pattaya|LINE|Messenger|PromptPay|Google|AI|DJ/.test(s) || s.split(" ").length>4) left.add(s.slice(0,70)); }
}
console.log(lang, [...left].slice(0,25)); await ctx.close(); }
await b.close();
