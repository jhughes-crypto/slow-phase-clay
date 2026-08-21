import { chromium } from "playwright";
import { writeFileSync, mkdirSync } from "fs";
import { fileURLToPath } from "url";
import path from "path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mugs = path.join(root, "public/mugs");
const fileUrl = (name) => `file://${path.join(mugs, name)}`;

const shots = {
  sakura: fileUrl("sakura-a.jpg"),
  harbor: fileUrl("harbor-a.jpg"),
  fox: fileUrl("fox-vines-a.jpg"),
  lily: fileUrl("lily-pond-a.jpg"),
  tropic: fileUrl("tropic-fronds-a.jpg"),
  lodge: fileUrl("mountain-lodge-a.jpg"),
  sunrise: fileUrl("sunrise-ridge-a.jpg"),
  birds: fileUrl("songbirds-a.jpg"),
};

const css = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: "Segoe UI", system-ui, sans-serif;
    color: #2a211c;
    overflow: hidden;
  }
  .grain {
    position: absolute; inset: 0; pointer-events: none;
    background-image: radial-gradient(rgba(42,33,28,0.045) 0.7px, transparent 0.7px);
    background-size: 3px 3px;
  }
  .kicker {
    font-size: 13px; font-weight: 700; letter-spacing: 0.22em;
    text-transform: uppercase; color: #0a9a8a;
  }
  .wordmark {
    font-family: "Iowan Old Style", Palatino, Georgia, serif;
    font-weight: 400; letter-spacing: -0.025em; line-height: 0.94; color: #2a211c;
  }
  .tag { color: #5c4f46; line-height: 1.4; }
  .bar { width: 52px; height: 4px; border-radius: 4px; background: #12c4b0; }
  .mug {
    object-fit: cover; background: #f3ebe2;
    box-shadow: 0 12px 32px rgba(42,33,28,0.16);
    border: 4px solid #fffcf8; border-radius: 18px;
  }
`;

const ogHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
${css}
html,body{width:1200px;height:630px}
.wrap{
  position:relative;width:1200px;height:630px;
  background:radial-gradient(ellipse at 78% 42%, #f7efe4 0%, #efe6db 46%, #e6d8c8 100%);
}
.copy{
  position:absolute;left:68px;top:0;bottom:0;width:430px;
  display:flex;flex-direction:column;justify-content:center;z-index:2;
}
.wordmark{font-size:74px}
.tag{margin-top:20px;font-size:22px;max-width:400px}
.meta{margin-top:26px;font-size:16px;color:#8a7b70}
.stage{position:absolute;left:520px;top:48px;width:640px;height:534px}
.stage img{position:absolute}
.a{width:228px;height:286px;left:8px;top:36px;transform:rotate(-6.5deg);z-index:2}
.b{width:248px;height:310px;left:196px;top:0;transform:rotate(4deg);z-index:3}
.c{width:214px;height:268px;left:400px;top:48px;transform:rotate(-5deg);z-index:2}
.d{width:200px;height:250px;left:86px;top:268px;transform:rotate(7deg);z-index:4}
.e{width:188px;height:236px;left:320px;top:286px;transform:rotate(-3.5deg);z-index:3}
</style></head><body>
<div class="wrap">
  <div class="grain"></div>
  <div class="copy">
    <p class="kicker">Fort Collins pottery</p>
    <h1 class="wordmark">Slow Phase<br>Clay</h1>
    <div class="bar" style="margin-top:20px"></div>
    <p class="tag">One-of-a-kind wheel-thrown mugs.<br>Handmade, food-safe, freehand-carved.</p>
    <p class="meta">slowphaseclay.com</p>
  </div>
  <div class="stage">
    <img class="mug a" src="${shots.sakura}" alt="">
    <img class="mug b" src="${shots.harbor}" alt="">
    <img class="mug c" src="${shots.fox}" alt="">
    <img class="mug d" src="${shots.lily}" alt="">
    <img class="mug e" src="${shots.tropic}" alt="">
  </div>
</div>
</body></html>`;

const bannerHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
${css}
html,body{width:1500px;height:500px}
.wrap{
  position:relative;width:1500px;height:500px;
  background:radial-gradient(ellipse at 72% 50%, #f7efe4 0%, #efe6db 50%, #e6d8c8 100%);
}
.copy{
  position:absolute;left:80px;top:0;bottom:64px;width:430px;
  display:flex;flex-direction:column;justify-content:center;z-index:2;
}
.wordmark{font-size:58px;white-space:nowrap}
.tag{margin-top:14px;font-size:20px}
.row{
  position:absolute;left:560px;right:56px;top:70px;bottom:70px;
  display:flex;align-items:center;justify-content:flex-end;gap:18px;
}
.row img{width:176px;height:220px;flex:0 0 auto}
.row img:nth-child(1){transform:translateY(-16px) rotate(-4deg)}
.row img:nth-child(2){transform:translateY(18px) rotate(3.2deg)}
.row img:nth-child(3){transform:translateY(-12px) rotate(-2.6deg)}
.row img:nth-child(4){transform:translateY(16px) rotate(4deg)}
</style></head><body>
<div class="wrap">
  <div class="grain"></div>
  <div class="copy">
    <p class="kicker">Handmade pottery</p>
    <h1 class="wordmark">Slow Phase Clay</h1>
    <div class="bar" style="margin-top:16px"></div>
    <p class="tag">One-of-a-kind mugs from Fort Collins.</p>
  </div>
  <div class="row">
    <img class="mug" src="${shots.sakura}" alt="">
    <img class="mug" src="${shots.lodge}" alt="">
    <img class="mug" src="${shots.fox}" alt="">
    <img class="mug" src="${shots.sunrise}" alt="">
  </div>
</div>
</body></html>`;

const tmp = "/tmp/og-render";
mkdirSync(tmp, { recursive: true });
writeFileSync(path.join(tmp, "og.html"), ogHtml);
writeFileSync(path.join(tmp, "banner.html"), bannerHtml);

const browser = await chromium.launch({ headless: true });
async function shot(html, w, h, out) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.goto("file://" + html, { waitUntil: "networkidle" });
  await page.waitForTimeout(350);
  await page.screenshot({ path: out, type: "jpeg", quality: 93 });
  await page.close();
}
await shot(path.join(tmp, "og.html"), 1200, 630, path.join(root, "public/og.jpg"));
await shot(path.join(tmp, "banner.html"), 1500, 500, path.join(root, "public/x-banner.jpg"));
await browser.close();
console.log("ok");
