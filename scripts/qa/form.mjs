import { chromium } from "/home/claude/.npm-global/lib/node_modules/playwright/index.mjs";
const b = await chromium.launch(); const ok=(n,v)=>console.log((v?"PASS ":"FAIL ")+n); const errs=[];
for (const [w,theme] of [[390,"light"],[1440,"dark"]]) {
const ctx = await b.newContext({ viewport:{width:w,height:w<700?844:900} });
await ctx.addInitScript((t)=>{try{localStorage.setItem("sk-theme",t)}catch{}}, theme);
let sent=null; await ctx.route("**/api/chat", async r => { const body=r.request().postDataJSON(); if (body.confirm) { sent=body; await r.fulfill({contentType:"application/json", body: JSON.stringify({ reply:"✅", booking:{ id:"PS-AB12C" } })}); } else await r.fulfill({contentType:"application/json", body: JSON.stringify({ reply:"Hello! The team will confirm details." })}); });
const p = await ctx.newPage(); p.on("pageerror",e=>errs.push(e.message));
await p.goto("http://localhost:4173/pink-salmon/book/"); await p.waitForTimeout(700);
await p.screenshot({path:`/tmp/audit/book-${w}-0.png`});
await p.getByRole("button",{name:"Send table request"}).click(); await p.waitForTimeout(300);
ok(`${w} validation errors shown`, await p.locator("text=Please enter your name.").isVisible());
ok(`${w} focus moved to first invalid`, await p.evaluate(()=>document.activeElement?.getAttribute("aria-invalid")==="true"));
await p.screenshot({path:`/tmp/audit/book-${w}-1.png`, fullPage: w<700});
await p.getByLabel("Your name").fill("Anna Smith"); await p.getByLabel("Phone number").fill("+66 81 234 5678");
await p.getByLabel("Seating preference").selectOption("On the sand");
await p.getByRole("button",{name:"Send table request"}).click(); await p.waitForTimeout(600);
ok(`${w} success panel`, await p.locator("text=PS-AB12C").isVisible());
ok(`${w} payload brand+seating`, sent?.brand==="pink-salmon" && /Seating: On the sand/.test(sent?.pending?.notes||""));
await p.screenshot({path:`/tmp/audit/book-${w}-2.png`});
await p.goto("http://localhost:4173/pink-salmon/book/?type=event"); await p.waitForTimeout(700);
ok(`${w} ?type=event preselects Event`, await p.getByRole("button",{name:"Event",exact:true}).getAttribute("aria-pressed")==="true");
await p.getByRole("button",{name:"Chat with the concierge"}).click(); await p.waitForTimeout(1200);
ok(`${w} concierge opens`, await p.locator("text=Guest concierge").first().isVisible());
await p.screenshot({path:`/tmp/audit/book-${w}-3.png`});
await ctx.close(); }
console.log("errors",errs); await b.close();
