#!/usr/bin/env node
/* Paritaetstest Konfigurator (Browser-JS) gegen Server (PHP):
 *   node tests/parity/konfigurator_parity.js [anzahl] [seed]
 * Gleiche Entscheidung fraesbar/abgelehnt, gleicher Preis, gleiche Werkzeugwahl. */
"use strict";
const { execFileSync } = require("child_process");
const path = require("path");
const Core = require("../../wp-content/plugins/hangboard-shop/assets/js/konfigurator-core.js");
const cli = path.join(__dirname, "konfig_cli.php");
const n = +(process.argv[2] || 3000);
let seed = +(process.argv[3] || 7);
const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = a => a[Math.floor(rand() * a.length)];
const r1 = (a, b) => Math.round((a + rand() * (b - a)) * 10) / 10;

const CFG = JSON.parse(execFileSync("php", [cli], { input: JSON.stringify({ nur_cfg: true }) }));

function zufall() {
  const dx = pick([450, 500, 600, 750, r1(180, 1550)]), dy = pick([150, 180, 200, r1(70, 450)]), dz = pick([30, 35, 40, 70, r1(16, 74)]);
  const S = { brett: { laenge_x: dx, hoehe_y: dy, dicke_z: dz, material: pick(["Buche", "Esche", "Ahorn", "Buche", "Eiche"]) }, griffkante: rand() < 0.6,
    kante: pick(["201", "201", "202", "203", "301", "302", "102", "xx"]), fase_tiefe: pick([5, 10, 15, 20, r1(1, 60)]), elemente: [] };
  const k = Math.floor(rand() * 10);
  for (let i = 0; i < k; i++) {
    const b = pick([28, 55, 80, 110, 120, r1(5, 160)]), h = pick([20, 25, 30, 40, r1(5, 70)]);
    S.elemente.push({ id: i + 1, name: pick(["Leiste 4F", "Mono", "Tasche 3F", "Henkel", "Griff ü"]) + " " + i,
      x: r1(b / 2, dx - b / 2), y: r1(h / 2 + 20, dy - h / 2), breite: b, hoehe: h, tiefe: pick([10, 15, 20, 24, r1(1, 36)]), eckradius: pick([3, 4, 6, 8, 12, r1(1, 30)]), sloper: rand() < 0.3 ? pick([30, 22.5, 30, 25, -3]) : 0 });
  }
  return S;
}

const faelle = Array.from({ length: n }, zufall);
const php = JSON.parse(execFileSync("php", [cli], { input: JSON.stringify({ faelle: faelle.map(Core.kompakt) }), maxBuffer: 1 << 28 }));
let schlecht = 0, ok = 0;
faelle.forEach((S, i) => {
  const jsF = Core.pruefe(CFG, S), jsOk = jsF.length === 0, P = php[i];
  const jsPreis = Core.preis(CFG, S).summe;
  const jsWz = Core.bestellung(CFG, S).elemente.map(e => e.werkzeug);
  if (jsOk) ok++;
  const preisGleich = Math.abs(jsPreis - P.preis) < 1e-9 && (P.kg === null || Math.abs(Core.gewicht(CFG, S) - P.kg) < 1e-6);
  if (jsOk !== P.ok || !preisGleich || JSON.stringify(jsWz) !== JSON.stringify(P.wz)) {
    schlecht++;
    if (schlecht <= 3) console.log("ABWEICHUNG", i, { jsOk, phpOk: P.ok, jsPreis, phpPreis: P.preis, jsWz, phpWz: P.wz, js: jsF.map(f => f.msg), php: P.fehler }, JSON.stringify(Core.kompakt(S)));
  }
});
console.log(`Konfigurator-Paritaet: ${n} Faelle, ${ok} fraesbar, ${n - ok} abgelehnt, ${schlecht} Abweichungen`);
process.exit(schlecht ? 1 : 0);
