import { chromium } from "/home/claude/.npm-global/lib/node_modules/playwright/index.mjs";
const routes = (process.env.ROUTES||"/,/menu/,/about/,/contact/,/gallery/,/faq/,/book/,/pink-salmon/").split(",");
const widths = (process.env.WIDTHS||"360,768,1024,1440").split(",").map(Number);
const themes = (process.env.THEMES||"light,dark").split(",");
const svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="#b8754c"/><stop offset="1" stop-color="#2b4650"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/></svg>';
const b = await chromium.launch(); const out = [];
for (const theme of themes) for (const w of widths) {
  const ctx = await b.newContext({ viewport: { width: w, height: w < 768 ? 800 : 900 } });
  await ctx.addInitScript((t) => { try { localStorage.setItem("sk-theme", t); localStorage.setItem("sk-bar-closed","0"); } catch {} }, theme);
  await ctx.route("**/images.unsplash.com/**", r => r.fulfill({ contentType: "image/svg+xml", body: svg }));
  await ctx.route("**/www.google.com/maps**", r => r.fulfill({ contentType: "text/html", body: "<body style='background:#cde'>MAP</body>" }));
  await ctx.route("**/fonts.g*/**", r => r.abort());
  const p = await ctx.newPage(); const errs = [];
  p.on("pageerror", e => errs.push(e.message)); p.on("console", m => m.type()==="error" && !/fonts|ERR_FAILED/.test(m.text()) && errs.push(m.text()));
  for (const r of routes) {
    errs.length = 0;
    await p.goto("http://localhost:4173" + r); await p.waitForTimeout(500);
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } scrollTo(0, 0); });
    await p.waitForTimeout(300);
    const res = await p.evaluate(() => {
      const vis = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none" && +s.opacity > 0.05; };
      const small = [...document.querySelectorAll("a,button,input,select,[role=button]")].filter(vis).map(e => { const r = e.getBoundingClientRect(); return { t: (e.innerText || e.getAttribute("aria-label") || e.tagName).trim().slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) }; }).filter(x => x.h < 40 || x.w < 40);
      const noName = [...document.querySelectorAll("a,button")].filter(vis).filter(e => !(e.innerText.trim() || e.getAttribute("aria-label") || e.querySelector("img[alt]:not([alt=''])"))).length;
      const imgNoAlt = [...document.images].filter(i => !i.hasAttribute("alt")).length;
      const broken = [...document.images].filter(i => i.complete && i.naturalWidth === 0 && i.src).map(i => i.src.slice(-50));
      const hs = [...document.querySelectorAll("h1,h2,h3,h4")].filter(vis).map(h => +h.tagName[1]);
      const h1 = hs.filter(x => x === 1).length; let skip = 0; for (let i = 1; i < hs.length; i++) if (hs[i] - hs[i - 1] > 1) skip++;
      // contrast on solid backgrounds
      const lum = (c) => { const m = c.match(/[\d.]+/g); if (!m) return null; const [r, g, b, a = 1] = m.map(Number); if (a < 0.9) return null; const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
      const bgOf = (e) => { for (let n = e; n; n = n.parentElement) { const s = getComputedStyle(n); if (s.backgroundImage !== "none" || n.tagName === "IMG") return null; if (n.querySelector(":scope > img") && n !== e) return null; const c = s.backgroundColor; const m = c.match(/[\d.]+/g); if (m && (m[3] === undefined || +m[3] > 0.9)) return c; if (m && +m[3] > 0.05) return null; } return getComputedStyle(document.body).backgroundColor; };
      const lowC = []; const seen = new Set();
      for (const e of document.querySelectorAll("p,span,a,button,li,dt,dd,h1,h2,h3,label,small")) {
        if (!vis(e) || ![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
        const s = getComputedStyle(e); const bg = bgOf(e); if (!bg) continue;
        const L1 = lum(s.color), L2 = lum(bg); if (L1 == null || L2 == null) continue;
        const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05); const big = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.6 && +s.fontWeight >= 700);
        if (ratio < (big ? 3 : 4.5)) { const k = e.innerText.trim().slice(0, 28); if (!seen.has(k)) { seen.add(k); lowC.push(`${k} (${ratio.toFixed(2)})`); } }
      }
      return { overflow: document.documentElement.scrollWidth - innerWidth, small: small.slice(0, 8), smallN: small.length, noName, imgNoAlt, broken, h1, skip, lowC: lowC.slice(0, 8), lowN: lowC.length, title: document.title, desc: !!document.querySelector('meta[name=description]'), lang: document.documentElement.lang };
    });
    const tag = `${theme}-${w}${r.replace(/\//g, "_")}`;
    if ((w === 360 || w === 1440) ) await p.screenshot({ path: `/tmp/audit/${tag}.png`, fullPage: true });
    out.push({ theme, w, r, errs: [...errs], ...res });
  }
  await ctx.close();
}
await b.close();
const fs = await import("fs"); fs.writeFileSync("/tmp/audit/result.json", JSON.stringify(out, null, 1));
for (const o of out) console.log(`${o.theme} ${o.w} ${o.r} | ovf ${o.overflow} | small ${o.smallN} | noName ${o.noName} | imgNoAlt ${o.imgNoAlt} | broken ${o.broken.length} | h1 ${o.h1} skip ${o.skip} | lowContrast ${o.lowN} | errs ${o.errs.length}`);
