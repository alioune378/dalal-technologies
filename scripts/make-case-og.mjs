// Renders the Diamalaye case-study social images (1200x630, EN/FR) and the portfolio preview (1280x800).
// Needs a local server on dist/: `npm run build && npm run serve`, then `node scripts/make-case-og.mjs`.
import { chromium } from 'playwright';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.BASE || 'http://localhost:4321';
const I = '/case-studies/diamalaye-remodeling';
const css = `
@font-face{font-family:D;src:url(/fonts/RedHatDisplay-VF.woff2) format('woff2');font-weight:300 900}
@font-face{font-family:T;src:url(/fonts/RedHatText-VF.woff2) format('woff2');font-weight:300 700}
*{box-sizing:border-box;margin:0}body{width:var(--w);height:var(--h);overflow:hidden;font-family:T}
.ph{position:absolute;border-radius:34px;padding:9px;background:linear-gradient(150deg,#1b2533,#05090f 60%);box-shadow:0 40px 70px -30px rgba(0,0,0,.7)}
.ph img{display:block;width:100%;border-radius:26px;aspect-ratio:860/1520;object-fit:cover;object-position:top}`;
const og = (fr) => `<!doctype html><html><head><style>${css}
body{--w:1200px;--h:630px;background:radial-gradient(80% 90% at 90% 10%,#1e4c80,transparent 60%),#071F39;color:#fff;position:relative}
.k{position:absolute;left:64px;top:64px;font:700 15px D;letter-spacing:.16em;text-transform:uppercase;color:#E0B871}
h1{position:absolute;left:64px;top:104px;width:600px;font:650 54px/1.02 D;letter-spacing:-.03em}
.s{position:absolute;left:64px;top:356px;width:540px;font:400 20px/1.5 T;color:#c9d4e2}
.l{position:absolute;left:64px;bottom:52px;height:40px}
.g{position:absolute;right:0;top:0;width:470px;height:630px;background:linear-gradient(160deg,#f7f7ef,#e8e7dc)}
.g::after{content:'';position:absolute;left:-10%;right:-10%;bottom:-20%;height:52%;background:#0E4B2F;transform:skewY(-8deg)}
</style></head><body>
<div class="g"></div>
<div class="k">${fr ? 'Étude de cas · Columbus, Ohio' : 'Client case study · Columbus, Ohio'}</div>
<h1>${fr ? 'Une transformation complète. Livrée en une semaine.' : 'A Complete Business Transformation. Delivered Within One Week.'}</h1>
<p class="s">${fr ? 'Marque, site web, visibilité locale et deux applications de gestion pour Diamalaye Home Remodeling.' : 'Brand, website, local visibility and two custom business apps for Diamalaye Home Remodeling.'}</p>
<img class="l" src="/brand/logo-reverse.png" alt="">
<div class="ph" style="left:770px;top:40px;width:230px;z-index:2"><img src="${I}/website/diamalaye-website-mobile-home.jpg"></div>
<div class="ph" style="left:950px;top:150px;width:210px;z-index:3"><img src="${I}/apps/diamalaye-quotes-invoices-app-demo.jpg"></div>
</body></html>`;
const preview = `<!doctype html><html><head><style>${css}
body{--w:1280px;--h:800px;position:relative;background:radial-gradient(80% 60% at 80% 10%,rgba(191,230,209,.6),transparent 60%),linear-gradient(160deg,#f7f7ef,#e9e8de)}
body::after{content:'';position:absolute;left:-10%;right:-10%;bottom:-24%;height:50%;background:#0E4B2F;transform:skewY(-6deg)}
.ap{position:absolute;left:70px;top:90px;width:360px;border-radius:8px;overflow:hidden;box-shadow:0 30px 50px -25px rgba(0,0,0,.5);z-index:1}.ap img{display:block;width:100%}
</style></head><body>
<div class="ap"><img src="${I}/apparel/diamalaye-tshirt-back.jpg"></div>
<div class="ph" style="left:400px;top:60px;width:270px;z-index:2"><img src="${I}/website/diamalaye-website-mobile-home.jpg"></div>
<div class="ph" style="left:700px;top:120px;width:250px;z-index:2"><img src="${I}/website/diamalaye-website-mobile-services.jpg"></div>
<div class="ph" style="left:960px;top:180px;width:240px;z-index:3"><img src="${I}/apps/diamalaye-quotes-invoices-app-demo.jpg"></div>
</body></html>`;

const b = await chromium.launch();
async function shot(html, w, h, out, type = 'png') {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(base + '/en/');
  await p.setContent(html, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: join(root, out), type, ...(type === 'jpeg' ? { quality: 84 } : {}) });
  await p.close();
}
await shot(og(false), 1200, 630, 'public/og/case-diamalaye-en.png');
await shot(og(true), 1200, 630, 'public/og/case-diamalaye-fr.png');
await shot(preview, 1280, 800, 'public/work/diamalaye-remodeling.jpg', 'jpeg');
await b.close();
console.log('Case-study images written.');
