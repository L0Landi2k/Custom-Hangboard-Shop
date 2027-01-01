/*
 * Erzeugt Platzhalterbilder aus dem laufenden Shop (3D-Ansicht des Konfigurators).
 *   docker compose up -d && node tools/bilder/render.js http://localhost:8080
 * Ergebnis: PNG-Dateien in tools/bilder/out/ (danach mit konvertiere.py nach WebP/JPG in Theme und setup/media).
 * Sobald echte Fotos da sind, einfach die Dateien ersetzen.
 */
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const BASIS = process.argv[2] || "http://localhost:8080";
const OUT = path.join(__dirname, "out");
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const ctx = await b.newContext({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  p.on("pageerror", e => console.log("Fehler:", String(e)));

  async function board(vorlage, material, datei, kamera, groesse) {
    await p.goto(`${BASIS}/produkt/hangboard-konfigurator/?vorlage=${vorlage}`, { waitUntil: "networkidle" });
    await p.evaluate(() => localStorage.clear());
    await p.goto(`${BASIS}/produkt/hangboard-konfigurator/?vorlage=${vorlage}`, { waitUntil: "networkidle" });
    await p.evaluate((m) => { const s = window.__hbk.zustand(); s.brett.material = m; window.__hbk.setze(JSON.parse(JSON.stringify(s))); window.__hbk.ansicht("3d"); }, material);
    await p.waitForFunction(() => window.__hbk.drei && window.__hbk.drei());
    await p.evaluate(([k, g]) => {
      const host = document.querySelector("[data-3d]");
      host.style.position = "fixed"; host.style.inset = "0"; host.style.width = g[0] + "px"; host.style.height = g[1] + "px"; host.style.maxHeight = "none"; host.style.zIndex = 9999; host.style.background = "transparent";
      host.querySelectorAll("p,.hbk-3d__aktionen").forEach(e => e.remove());
      document.body.style.background = "transparent";
      window.dispatchEvent(new Event("resize"));
    }, [kamera, groesse]);
    await p.waitForTimeout(500);
    await p.evaluate((k) => {
      const d = window.__hbk.drei(); const c = d.camera, ctl = d.controls;
      ctl.enableDamping = false; ctl.minDistance = 0; ctl.maxDistance = Infinity;
      const r = c.position.length() * k.zoom;
      c.position.set(k.x, k.y, k.z).normalize().multiplyScalar(r);
      if (k.ziel) ctl.target.set(k.ziel[0], k.ziel[1], k.ziel[2]);
      d.render();
    }, kamera);
    await p.waitForTimeout(400);
    const daten = await p.evaluate(() => { const d = window.__hbk.drei(); d.render(); return d.foto(); });
    fs.writeFileSync(path.join(OUT, datei), Buffer.from(daten.split(",")[1], "base64"));
    console.log("ok", datei);
  }
  const schraeg = { x: -0.42, y: 0.22, z: 1, zoom: 1.0 };
  await board("classic", "Buche", "hero-classic.png", schraeg, [1400, 900]);
  await board("classic", "Buche", "hangboard-classic.png", { x: -0.3, y: 0.18, z: 1, zoom: 1.0 }, [1200, 900]);
  await board("kompakt", "Esche", "hangboard-kompakt.png", { x: 0.35, y: 0.2, z: 1, zoom: 1.25 }, [1200, 900]);
  await board("pro", "Ahorn", "hangboard-pro.png", { x: -0.3, y: 0.15, z: 1, zoom: 1.2 }, [1200, 900]);
  await board("pro", "Buche", "hangboard-detail.png", { x: -0.55, y: 0.35, z: 1, zoom: 0.45, ziel: [-150, 30, 0] }, [1200, 1000]);

  // Holzoberflaechen aus derselben Textur wie in der 3D-Ansicht
  for (const [name, farbe] of [["buche", "#d9b68a"], ["esche", "#e2cba3"], ["ahorn", "#efdcbc"]]) {
    const daten = await p.evaluate(async (f) => {
      const m = await import(window.HBS_DATEN.drei_d);
      const t = m.holzTextur(f); return t.image.toDataURL("image/png");
    }, farbe);
    fs.writeFileSync(path.join(OUT, `holz-${name}.png`), Buffer.from(daten.split(",")[1], "base64"));
    console.log("ok holz", name);
  }

  // Konfigurator-Bildschirmfoto
  await p.setViewportSize({ width: 1440, height: 1000 });
  await p.goto(`${BASIS}/produkt/hangboard-konfigurator/?vorlage=classic`, { waitUntil: "networkidle" });
  await p.evaluate(() => { document.querySelector(".hb-hinweis")?.remove(); document.querySelector(".hb-kopf")?.remove(); });
  await p.locator(".hbk-main").screenshot({ path: path.join(OUT, "konfigurator.png") });

  // Set-Bilder: Symbol auf Holzkarte
  const icons = { "set-wand": "wand", "set-balken": "balken", "set-platte": "balken", "set-portabel": "portabel" };
  for (const [datei, icon] of Object.entries(icons)) {
    await p.setViewportSize({ width: 800, height: 600 });
    await p.setContent(`<html><body style="margin:0;display:grid;place-items:center;width:800px;height:600px;background:radial-gradient(ellipse at 50% 40%,#fffdf8,#ede6d9)">
      <div style="width:260px;height:260px;border-radius:40px;background:#16140f;display:grid;place-items:center;box-shadow:0 30px 60px rgba(22,20,15,.25)">
      <div style="width:150px;height:150px;background:#e0b77f;-webkit-mask:url(${BASIS}/wp-content/themes/hangboard/assets/img/icons/${icon}.svg) center/contain no-repeat"></div></div></body></html>`);
    await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, datei + ".png") });
    console.log("ok", datei);
  }
  await b.close();
})();
