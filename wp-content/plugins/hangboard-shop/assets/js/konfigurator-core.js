/*
 * Hangboard-Konfigurator – Kernlogik ohne Oberflaeche.
 *
 * Wird im Browser (window.HBKCore) und im Paritaetstest unter Node (require) genutzt.
 * Die Regeln spiegeln pruefe_bestellung() aus tools/hops-generator/hops_generator.py und
 * HBS_Hops_Generator::pruefe_bestellung() (PHP). Der Server prueft beim Warenkorb immer selbst nach.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.HBKCore = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  var EPS = 1e-9;

  function rnd(v) { return Math.round(v * 10) / 10; }
  function box(el) { return [el.x - el.breite / 2, el.y - el.hoehe / 2, el.x + el.breite / 2, el.y + el.hoehe / 2]; }
  function fmt(v) { return (Math.round(v * 10) / 10).toLocaleString("de-DE"); }

  function asciiName(s) {
    var map = { "ä": "ae", "ö": "oe", "ü": "ue", "Ä": "Ae", "Ö": "Oe", "Ü": "Ue", "ß": "ss" };
    return String(s).replace(/[äöüÄÖÜß]/g, function (c) { return map[c]; }).replace(/[^A-Za-z0-9 _\-.]/g, "").slice(0, 40).trim();
  }

  function passt(CFG, el, nr) {
    var w = CFG.werkzeuge[nr], d = w.durchmesser, r = d / 2;
    return el.eckradius >= r - EPS && Math.min(el.breite, el.hoehe) >= d + 1 && Math.max(el.breite, el.hoehe) >= 2 * d && el.tiefe <= w.schneidenlaenge - 2;
  }
  /* Automatische Werkzeugwahl: D12 zuerst, dann kleiner. */
  function werkzeugFuer(CFG, el) {
    for (var i = 0; i < CFG.taschen_werkzeuge.length; i++) if (passt(CFG, el, CFG.taschen_werkzeuge[i])) return CFG.taschen_werkzeuge[i];
    return CFG.taschen_werkzeuge[0];
  }

  /* Alle Regeln. Ergebnis: Liste {ids:[...], msg} – leer heisst fraesbar. */
  function pruefe(CFG, S) {
    var F = [], g = CFG.grenzen, m = CFG.maschine, b = S.brett, ui = CFG.ui || {};
    var maxY = Math.min(m.max_spannhoehe_y, ui.max_hoehe_y || m.max_spannhoehe_y);
    if (!(g.brett_x_min <= b.laenge_x && b.laenge_x <= g.brett_x_max)) F.push({ ids: [], msg: "Brettlänge " + fmt(b.laenge_x) + " mm liegt außerhalb " + g.brett_x_min + "–" + g.brett_x_max + " mm." });
    if (!(g.brett_y_min <= b.hoehe_y && b.hoehe_y <= maxY)) F.push({ ids: [], msg: "Bretthöhe " + fmt(b.hoehe_y) + " mm liegt außerhalb " + g.brett_y_min + "–" + maxY + " mm." });
    if (!(g.brett_z_min <= b.dicke_z && b.dicke_z <= g.brett_z_max)) F.push({ ids: [], msg: "Brettdicke " + fmt(b.dicke_z) + " mm liegt außerhalb " + g.brett_z_min + "–" + g.brett_z_max + " mm." });
    if (CFG.materialien && !CFG.materialien.some(function (x) { return x.name === b.material; })) F.push({ ids: [], msg: "Bitte eine Holzart wählen." });
    if (!S.elemente.length && !S.griffkante) F.push({ ids: [], msg: "Das Brett braucht mindestens einen Griff oder die Griffkante." });
    if (ui.max_griffe && S.elemente.length > ui.max_griffe) F.push({ ids: [], msg: "Maximal " + ui.max_griffe + " Griffe pro Brett." });
    var rand = g.min_randabstand, unten = Math.max(rand, m.spannzone_unten_y);
    S.elemente.forEach(function (el) {
      var nr = werkzeugFuer(CFG, el), w = CFG.werkzeuge[nr], d = w.durchmesser, r = d / 2, n = el.name || "Griff", id = [el.id];
      if (el.eckradius < r - EPS) F.push({ ids: id, msg: n + ": Eckradius " + fmt(el.eckradius) + " mm ist kleiner als der Fräserradius " + fmt(r) + " mm." });
      if (el.eckradius > Math.min(el.breite, el.hoehe) / 2 + EPS) F.push({ ids: id, msg: n + ": Eckradius ist größer als die halbe Griffbreite oder -höhe." });
      if (Math.min(el.breite, el.hoehe) < d + 1) F.push({ ids: id, msg: n + ": schmaler als Fräser + 1 mm (" + (d + 1) + " mm)." });
      if (Math.max(el.breite, el.hoehe) < 2 * d) F.push({ ids: id, msg: n + ": zu klein zum Eintauchen (längere Seite unter " + 2 * d + " mm)." });
      if (el.tiefe <= 0) F.push({ ids: id, msg: n + ": Tiefe muss größer als 0 sein." });
      if (el.tiefe > b.dicke_z - g.min_restboden) F.push({ ids: id, msg: n + ": " + fmt(el.tiefe) + " mm Tiefe lässt weniger als " + g.min_restboden + " mm Restboden." });
      if (el.tiefe > w.schneidenlaenge - 2) F.push({ ids: id, msg: n + ": " + fmt(el.tiefe) + " mm ist tiefer als die Fräserschneide erlaubt (" + (w.schneidenlaenge - 2) + " mm)." });
      var bx = box(el);
      if (bx[0] < rand || bx[2] > b.laenge_x - rand) F.push({ ids: id, msg: n + ": zu nah an der linken oder rechten Kante (min. " + rand + " mm)." });
      if (bx[3] > b.hoehe_y - rand) F.push({ ids: id, msg: n + ": zu nah an der Oberkante (min. " + rand + " mm)." });
      if (bx[1] < unten) F.push({ ids: id, msg: m.spannzone_unten_y > rand ? n + ": ragt in die Spannzone unten (Unterkante unter " + unten + " mm)." : n + ": zu nah an der unteren Kante (mindestens " + rand + " mm)." });
    });
    for (var i = 0; i < S.elemente.length; i++) for (var j = i + 1; j < S.elemente.length; j++) {
      var A = S.elemente[i], C = S.elemente[j], a = box(A), c = box(C);
      var abst = Math.max(c[0] - a[2], a[0] - c[2], c[1] - a[3], a[1] - c[3]);
      if (abst < g.min_steg) F.push({ ids: [A.id, C.id], msg: (A.name || "Griff") + " / " + (C.name || "Griff") + ": Steg " + fmt(Math.max(abst, 0)) + " mm, mindestens " + g.min_steg + " mm nötig." });
    }
    if (S.griffkante) {
      var R = CFG.werkzeuge[CFG.griffkante_werkzeug].radius;
      if (R > b.dicke_z - g.min_restboden) F.push({ ids: [], msg: "Griffkante: Radius zu groß für diese Brettdicke." });
      S.elemente.forEach(function (t) {
        if (box(t)[3] > b.hoehe_y - R - g.min_steg + EPS) F.push({ ids: [t.id], msg: (t.name || "Griff") + ": zu nah an der Griffkante (Oberkante max. " + fmt(b.hoehe_y - R - g.min_steg) + " mm)." });
      });
    }
    return F;
  }

  /* Bestellung exakt im Generator-Schema. */
  function bestellung(CFG, S, nummer) {
    var b = S.brett;
    var best = {
      bestellnummer: asciiName(nummer || "HB-ENTWURF") || "HB-ENTWURF",
      brett: { laenge_x: rnd(b.laenge_x), hoehe_y: rnd(b.hoehe_y), dicke_z: rnd(b.dicke_z), material: b.material },
      elemente: S.elemente.map(function (e, i) {
        return { typ: "tasche", name: asciiName(e.name) || "Griff " + (i + 1), x: rnd(e.x), y: rnd(e.y), breite: rnd(e.breite), hoehe: rnd(e.hoehe), tiefe: rnd(e.tiefe), eckradius: rnd(e.eckradius), werkzeug: werkzeugFuer(CFG, e) };
      })
    };
    if (S.griffkante) best.elemente.push({ typ: "griffkante", name: "Griffkante oben", werkzeug: CFG.griffkante_werkzeug });
    return best;
  }

  /* Preis – gleiche Formel wie HBS_Konfiguration::preis() in PHP. */
  function preis(CFG, S) {
    var P = CFG.preise, b = S.brett;
    var mat = (CFG.materialien || []).filter(function (m) { return m.name === b.material; })[0];
    var satz = mat ? mat.satz : 0;
    var flaeche = (b.laenge_x / 1000) * (b.hoehe_y / 1000);
    var holz = flaeche * b.dicke_z * satz;
    var n = S.elemente.length, tief = S.elemente.filter(function (e) { return e.tiefe >= P.tief_ab; }).length;
    var zeilen = [
      ["Grundpreis: Fertigung, Schliff, Öl", P.grund],
      [b.material + ", " + flaeche.toLocaleString("de-DE", { maximumFractionDigits: 3 }) + " m² × " + fmt(b.dicke_z) + " mm", holz],
      [n + " Griff" + (n === 1 ? "" : "e") + " CNC-gefräst", n * P.je_griff + tief * P.je_griff_tief]
    ];
    if (S.griffkante) zeilen.push(["Griffkante oben gerundet", P.griffkante]);
    var summe = 0;
    zeilen.forEach(function (z) { summe += z[1]; });
    return { zeilen: zeilen, summe: Math.ceil(summe) - 0.1 };
  }

  /* Kompakter Zustand fuer Teilen-Link und Warenkorb. */
  function kompakt(S) {
    return {
      v: 1,
      brett: { laenge_x: rnd(S.brett.laenge_x), hoehe_y: rnd(S.brett.hoehe_y), dicke_z: rnd(S.brett.dicke_z), material: S.brett.material },
      griffkante: !!S.griffkante,
      elemente: S.elemente.map(function (e) { return { name: String(e.name || "").slice(0, 40), x: rnd(e.x), y: rnd(e.y), breite: rnd(e.breite), hoehe: rnd(e.hoehe), tiefe: rnd(e.tiefe), eckradius: rnd(e.eckradius) }; })
    };
  }
  function b64urlEncode(str) {
    var bytes = typeof TextEncoder !== "undefined" ? new TextEncoder().encode(str) : Buffer.from(str, "utf8");
    var bin = ""; for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    var b = typeof btoa !== "undefined" ? btoa(bin) : Buffer.from(bin, "binary").toString("base64");
    return b.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function b64urlDecode(s) {
    s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "=";
    var bin = typeof atob !== "undefined" ? atob(s) : Buffer.from(s, "base64").toString("binary");
    var bytes = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return typeof TextDecoder !== "undefined" ? new TextDecoder().decode(bytes) : Buffer.from(bytes).toString("utf8");
  }
  /* Fremde Daten (Link, localStorage) defensiv einlesen. */
  function ausDaten(CFG, d) {
    if (!d || typeof d !== "object" || !d.brett || !Array.isArray(d.elemente)) return null;
    var num = function (v, def) { v = +v; return isFinite(v) ? rnd(v) : def; };
    var mats = (CFG.materialien || []).map(function (m) { return m.name; });
    var S = {
      brett: { laenge_x: num(d.brett.laenge_x, 600), hoehe_y: num(d.brett.hoehe_y, 180), dicke_z: num(d.brett.dicke_z, 35), material: mats.indexOf(d.brett.material) >= 0 ? d.brett.material : mats[0] },
      griffkante: !!d.griffkante,
      elemente: []
    };
    d.elemente.slice(0, 60).forEach(function (e) {
      if (!e || typeof e !== "object") return;
      S.elemente.push({ name: String(e.name || "Griff").slice(0, 40), x: num(e.x, 100), y: num(e.y, 100), breite: num(e.breite, 80), hoehe: num(e.hoehe, 30), tiefe: num(e.tiefe, 15), eckradius: num(e.eckradius, 8) });
    });
    return S;
  }

  return { EPS: EPS, rnd: rnd, box: box, fmt: fmt, asciiName: asciiName, werkzeugFuer: werkzeugFuer, pruefe: pruefe, bestellung: bestellung, preis: preis, kompakt: kompakt, ausDaten: ausDaten, b64urlEncode: b64urlEncode, b64urlDecode: b64urlDecode };
});
