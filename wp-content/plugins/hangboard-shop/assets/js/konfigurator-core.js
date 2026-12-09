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

  function tanGrad(g) { return Math.tan(g * (Math.PI / 180)); }
  /* V-Fraeser, dessen halber Spitzenwinkel der Sloper-/Fasenneigung entspricht (wie v_werkzeug im Generator). */
  function vWerkzeug(CFG, neigung) {
    var nrn = Object.keys(CFG.werkzeuge).sort();
    for (var i = 0; i < nrn.length; i++) { var w = CFG.werkzeuge[nrn[i]]; if (w.typ === "v" && Math.abs(w.winkel / 2 - neigung) < 1e-6) return nrn[i]; }
    return null;
  }
  /* Moegliche Sloper-Neigungen (aus den V-Fraesern der Werkzeugliste) */
  function sloperOptionen(CFG) {
    var o = []; Object.keys(CFG.werkzeuge).sort().forEach(function (nr) { var w = CFG.werkzeuge[nr]; if (w.typ === "v" && o.indexOf(w.winkel / 2) < 0) o.push(w.winkel / 2); });
    return o.sort(function (a, b) { return a - b; });
  }
  /* Hoehe des Keils, den der V-Fraeser beim Sloper abtraegt (0 ohne Sloper) */
  function keil(CFG, el) { return el.sloper && vWerkzeug(CFG, el.sloper) && el.sloper > 0 && el.sloper < 60 ? el.tiefe * tanGrad(el.sloper) : 0; }
  function kantenWz(CFG, S) { return gueltigeKante(CFG, S.kante); }
  /* Abrundfraeser fuer den Taschenrand (null = Taschen werden nicht gerundet) */
  function randWz(CFG) { var nr = CFG.taschenrand_werkzeug; return nr && CFG.werkzeuge[nr] && CFG.werkzeuge[nr].typ === "radius" ? nr : null; }
  function randRadius(CFG) { var nr = randWz(CFG); return nr ? CFG.werkzeuge[nr].radius : 0; }
  /* Wie weit die Oberkante in die Sichtflaeche reicht (Radius oder Fase) */
  function kantenmass(CFG, S) {
    var w = CFG.werkzeuge[kantenWz(CFG, S)];
    return w.typ === "v" ? rnd(S.fase_tiefe) * tanGrad(w.winkel / 2) : w.radius;
  }
  function passt(CFG, el, nr) {
    var w = CFG.werkzeuge[nr], d = w.durchmesser, r = d / 2, hf = el.hoehe - keil(CFG, el);
    return el.eckradius >= r - EPS && Math.min(el.breite, hf) >= d + 1 && Math.max(el.breite, hf) >= 2 * d && el.tiefe <= w.schneidenlaenge - 2;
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
    var rnr = randWz(CFG), RR = randRadius(CFG);
    var rand = Math.max(g.min_randabstand, RR), unten = Math.max(rand, m.spannzone_unten_y);
    S.elemente.forEach(function (el) {
      var nr = werkzeugFuer(CFG, el), w = CFG.werkzeuge[nr], d = w.durchmesser, r = d / 2, n = el.name || "Griff", id = [el.id];
      var k = 0;
      if (el.sloper) {
        var vnr = vWerkzeug(CFG, el.sloper);
        if (!(el.sloper > 0 && el.sloper < 60)) F.push({ ids: id, msg: n + ": Sloper-Neigung " + fmt(el.sloper) + "° ist nicht möglich." });
        else if (!vnr) F.push({ ids: id, msg: n + ": Für Sloper " + fmt(el.sloper) + "° fehlt der passende V-Fräser." });
        else {
          k = el.tiefe * tanGrad(el.sloper);
          var rho = Math.min(CFG.werkzeuge[vnr].durchmesser / 2, k);
          if (el.hoehe - k < rho - EPS) F.push({ ids: id, msg: n + ": zu niedrig für einen Sloper mit " + fmt(el.sloper) + "°." });
          if (el.breite - 2 * Math.max(rho, el.eckradius) < 10 - EPS) F.push({ ids: id, msg: n + ": zu schmal für einen Sloper (V-Fräser braucht Platz)." });
        }
      }
      var hf = el.hoehe - k;
      if (el.eckradius < r - EPS) F.push({ ids: id, msg: n + ": Eckradius " + fmt(el.eckradius) + " mm ist kleiner als der Fräserradius " + fmt(r) + " mm." });
      if (el.eckradius > Math.min(el.breite, hf) / 2 + EPS) F.push({ ids: id, msg: n + (k ? ": Eckradius ist zu groß (beim Sloper bleibt unten weniger Höhe)." : ": Eckradius ist größer als die halbe Griffbreite oder -höhe.") });
      if (Math.min(el.breite, hf) < d + 1) F.push({ ids: id, msg: n + (k ? ": zu niedrig für diese Sloper-Tiefe. Höher machen oder weniger tief." : ": schmaler als Fräser + 1 mm (" + (d + 1) + " mm).") });
      if (Math.max(el.breite, hf) < 2 * d) F.push({ ids: id, msg: n + ": zu klein zum Eintauchen (längere Seite unter " + 2 * d + " mm)." });
      if (el.tiefe <= 0) F.push({ ids: id, msg: n + ": Tiefe muss größer als 0 sein." });
      if (el.tiefe > b.dicke_z - g.min_restboden) F.push({ ids: id, msg: n + ": " + fmt(el.tiefe) + " mm Tiefe lässt weniger als " + g.min_restboden + " mm Restboden." });
      if (el.tiefe > w.schneidenlaenge - 2) F.push({ ids: id, msg: n + ": " + fmt(el.tiefe) + " mm ist tiefer als die Fräserschneide erlaubt (" + (w.schneidenlaenge - 2) + " mm)." });
      var bx = box(el);
      if (rnr) {
        var sp = CFG.werkzeuge[rnr].spitzen_durchmesser, ry0 = k > 0 ? bx[1] + RR * tanGrad(el.sloper) : bx[1];
        if (el.tiefe < RR - EPS) F.push({ ids: id, msg: n + ": zu flach für die Kantenrundung R" + fmt(RR) + " (mindestens " + fmt(RR) + " mm tief)." });
        if (Math.min(bx[2] - bx[0], bx[3] - ry0) < sp - EPS) F.push({ ids: id, msg: n + ": zu schmal für den Abrundfräser (mindestens " + fmt(sp) + " mm)." });
      }
      if (bx[0] < rand || bx[2] > b.laenge_x - rand) F.push({ ids: id, msg: n + ": zu nah an der linken oder rechten Kante (min. " + rand + " mm)." });
      if (bx[3] > b.hoehe_y - rand) F.push({ ids: id, msg: n + ": zu nah an der Oberkante (min. " + rand + " mm)." });
      if (bx[1] < unten) F.push({ ids: id, msg: m.spannzone_unten_y > rand ? n + ": ragt in die Spannzone unten (Unterkante unter " + unten + " mm)." : n + ": zu nah an der unteren Kante (mindestens " + rand + " mm)." });
    });
    for (var i = 0; i < S.elemente.length; i++) for (var j = i + 1; j < S.elemente.length; j++) {
      var A = S.elemente[i], C = S.elemente[j], a = box(A), c = box(C);
      var abst = Math.max(c[0] - a[2], a[0] - c[2], c[1] - a[3], a[1] - c[3]);
      var stg = Math.max(g.min_steg, 2 * RR);
      if (abst < stg) F.push({ ids: [A.id, C.id], msg: (A.name || "Griff") + " / " + (C.name || "Griff") + ": Steg " + fmt(Math.max(abst, 0)) + " mm, mindestens " + stg + " mm nötig." });
    }
    if (S.griffkante) {
      var kw = CFG.werkzeuge[kantenWz(CFG, S)];
      if (kw.typ === "v") {
        if (!(3 <= S.fase_tiefe && S.fase_tiefe <= b.dicke_z - g.min_restboden)) F.push({ ids: [], msg: "Fase: Tiefe " + fmt(S.fase_tiefe) + " mm, möglich sind 3–" + fmt(b.dicke_z - g.min_restboden) + " mm." });
      } else if (kw.radius > b.dicke_z - g.min_restboden) F.push({ ids: [], msg: "Griffkante: Radius zu groß für diese Brettdicke." });
      var R = kantenmass(CFG, S), st = Math.max(g.min_steg, RR);
      S.elemente.forEach(function (t) {
        if (box(t)[3] > b.hoehe_y - R - st) F.push({ ids: [t.id], msg: (t.name || "Griff") + ": zu nah an der Oberkante (Griff-Oberkante max. " + fmt(b.hoehe_y - R - st) + " mm)." });
      });
    }
    return F;
  }


  /* Rohdichte lufttrocken in kg/m3 (Richtwerte), falls in den Einstellungen keine steht. */
  var DICHTE = { Buche: 720, Esche: 690, Ahorn: 630, Eiche: 710, Nussbaum: 640 };
  /* Ungefaehres Gewicht des fertigen Bretts in kg (Brett minus Griffe, ohne Befestigung). */
  function gewicht(CFG, S) {
    var b = S.brett, mat = (CFG.materialien || []).filter(function (m) { return m.name === b.material; })[0];
    var dichte = mat && +mat.dichte > 0 ? +mat.dichte : (DICHTE[b.material] || 700);
    var vol = b.laenge_x * b.hoehe_y * b.dicke_z;
    S.elemente.forEach(function (e) { vol -= Math.max(0, e.breite * e.hoehe * e.tiefe - e.breite * keil(CFG, e) * e.tiefe / 2); });
    return Math.max(0, vol) * 1e-9 * dichte;
  }

  /* Trainingshinweise: blockieren nichts, sagen nur, fuer wen ein Griff gedacht ist.
     Ergebnis: Liste {art, ids:[...], msg}. */
  function trainingshinweise(CFG, S) {
    var H = [], E = S.elemente;
    var mono = E.filter(function (e) { return e.breite < 40; });
    var zwei = E.filter(function (e) { return e.breite >= 40 && e.breite < 65 && e.tiefe >= 10; });
    var flach = E.filter(function (e) { return e.breite >= 40 && e.tiefe < 10; });
    var ids = function (l) { return l.map(function (e) { return e.id; }); };
    if (mono.length) H.push({ art: "mono", ids: ids(mono), msg: "Mono (Einfingerloch): nur für erfahrene Kletterer. Belastet ein einzelnes Ringband sehr stark, deshalb nie ruckartig und nur gut aufgewärmt nutzen." });
    if (flach.length) H.push({ art: "flach", ids: ids(flach), msg: "Leisten unter 10 mm Tiefe sind für Fortgeschrittene mit mehreren Jahren Fingertraining. Für den Einstieg sind 20 mm und mehr ideal." });
    if (zwei.length) H.push({ art: "zwei", ids: ids(zwei), msg: "Zweifingertaschen belasten die einzelnen Finger stark. Erst nutzen, wenn Dreifingertaschen und 15-mm-Leisten sicher gehen." });
    var henkel = E.some(function (e) { return e.breite >= 80 && e.tiefe >= 22 && !e.sloper; });
    if (E.length && !henkel && !(S.griffkante)) H.push({ art: "aufwaermen", ids: [], msg: "Es fehlt ein großer, tiefer Griff (Henkel) oder die gerundete Oberkante zum Aufwärmen. Wir empfehlen mindestens eins davon." });
    if (S.brett.laenge_x < 380 && E.length) H.push({ art: "schmal", ids: [], msg: "Unter 380 mm Länge hängst du enger als schulterbreit. Das geht, ist aber für die Schultern ungewohnt." });
    return H;
  }

  /* Bestellung exakt im Generator-Schema. */
  function bestellung(CFG, S, nummer) {
    var b = S.brett;
    var best = {
      bestellnummer: asciiName(nummer || "HB-ENTWURF") || "HB-ENTWURF",
      brett: { laenge_x: rnd(b.laenge_x), hoehe_y: rnd(b.hoehe_y), dicke_z: rnd(b.dicke_z), material: b.material },
      elemente: S.elemente.map(function (e, i) {
        var t = { typ: "tasche", name: asciiName(e.name) || "Griff " + (i + 1), x: rnd(e.x), y: rnd(e.y), breite: rnd(e.breite), hoehe: rnd(e.hoehe), tiefe: rnd(e.tiefe), eckradius: rnd(e.eckradius), werkzeug: werkzeugFuer(CFG, e) };
        if (e.sloper) t.sloper = rnd(e.sloper);
        return t;
      })
    };
    if (S.griffkante) {
      var nr = kantenWz(CFG, S), k = { typ: "griffkante", name: "Griffkante oben", werkzeug: nr };
      if (CFG.werkzeuge[nr].typ === "v") k.fase_tiefe = rnd(S.fase_tiefe);
      best.elemente.push(k);
    }
    var rnr = randWz(CFG);
    if (rnr) best.taschenrand = rnr;
    return best;
  }

  /* Preis – gleiche Formel wie HBS_Konfiguration::preis() in PHP. */
  /* Muss exakt HBS_Konfiguration::preis_zeilen() entsprechen (Paritaetstest). */
  function preis(CFG, S) {
    var P = CFG.preise, b = S.brett;
    var mat = (CFG.materialien || []).filter(function (m) { return m.name === b.material; })[0];
    var m3 = mat ? mat.m3 : 0;
    var l = b.laenge_x / 1000, h = b.hoehe_y / 1000, d = b.dicke_z / 1000;
    var vol = l * h * d;
    var fl = 2 * l * h + 2 * (l + h) * d;
    var n = S.elemente.length, tief = S.elemente.filter(function (e) { return e.tiefe >= P.tief_ab; }).length;
    var sl = S.elemente.filter(function (e) { return e.sloper; }).length;
    var de = function (v, st) { return v.toLocaleString("de-DE", { maximumFractionDigits: st }); };
    var fert = [
      ["Grundpreis: Rüsten, Fertigung, Verpackung", P.grund],
      ["Oberfläche schleifen und ölen, " + de(fl, 2) + " m²", fl * P.oberflaeche],
      [n + " Griff" + (n === 1 ? "" : "e") + " CNC-gefräst", n * P.je_griff + tief * P.je_griff_tief]
    ];
    if (sl) fert.push([sl + " Sloper mit V-Fräser", sl * P.je_sloper]);
    if (S.griffkante) fert.push([kantenText(CFG, S), CFG.werkzeuge[kantenWz(CFG, S)].typ === "v" ? P.kante_fase : P.griffkante]);
    var summeF = 0;
    fert.forEach(function (z) { summeF += z[1]; });
    var faktor = Math.max(P.faktor_min, 1 + P.laenge_prozent / 100 * (b.laenge_x - P.laenge_basis) / 100);
    var zeilen = [[b.material + ", " + de(vol * 1000, 2) + " dm³ + Verschnitt", vol * m3 * P.verschnitt]].concat(fert);
    var pz = Math.round((faktor - 1) * 100);
    zeilen.push([(faktor >= 1 ? "Längenzuschlag " : "Längenabschlag ") + fmt(b.laenge_x) + " mm (" + (pz >= 0 ? "+" : "") + pz + " %)", summeF * (faktor - 1)]);
    var summe = 0;
    zeilen.forEach(function (z) { summe += z[1]; });
    return { zeilen: zeilen.filter(function (z, k) { return k < zeilen.length - 1 || Math.abs(z[1]) > 0.005; }), faktor: faktor, summe: Math.ceil(Math.round(summe * 1e6) / 1e6) - 0.1 };
  }

  function kantenText(CFG, S) {
    var w = CFG.werkzeuge[kantenWz(CFG, S)];
    return w.typ === "v" ? "Oberkante Fase " + fmt(w.winkel / 2) + "°, " + fmt(S.fase_tiefe) + " mm tief" : "Oberkante gerundet R" + fmt(w.radius);
  }
  /* Kompakter Zustand fuer Teilen-Link und Warenkorb. */
  function kompakt(S) {
    return {
      v: 1,
      brett: { laenge_x: rnd(S.brett.laenge_x), hoehe_y: rnd(S.brett.hoehe_y), dicke_z: rnd(S.brett.dicke_z), material: S.brett.material },
      griffkante: !!S.griffkante,
      kante: S.kante, fase_tiefe: rnd(S.fase_tiefe),
      elemente: S.elemente.map(function (e) {
        var o = { name: String(e.name || "").slice(0, 40), x: rnd(e.x), y: rnd(e.y), breite: rnd(e.breite), hoehe: rnd(e.hoehe), tiefe: rnd(e.tiefe), eckradius: rnd(e.eckradius) };
        if (e.sloper) o.sloper = rnd(e.sloper);
        return o;
      })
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
  function gueltigeKante(CFG, k) {
    k = typeof k === "string" || typeof k === "number" ? String(k) : "";
    var w = CFG.werkzeuge[k];
    return w && (w.typ === "radius" || w.typ === "v") ? k : CFG.griffkante_werkzeug;
  }
  /* Fremde Daten (Link, localStorage) defensiv einlesen. */
  function ausDaten(CFG, d) {
    if (!d || typeof d !== "object" || !d.brett || !Array.isArray(d.elemente)) return null;
    var num = function (v, def) { v = +v; return isFinite(v) ? rnd(v) : def; };
    var mats = (CFG.materialien || []).map(function (m) { return m.name; });
    var S = {
      brett: { laenge_x: num(d.brett.laenge_x, 600), hoehe_y: num(d.brett.hoehe_y, 180), dicke_z: num(d.brett.dicke_z, 35), material: mats.indexOf(d.brett.material) >= 0 ? d.brett.material : mats[0] },
      griffkante: !!d.griffkante,
      kante: gueltigeKante(CFG, d.kante),
      fase_tiefe: num(d.fase_tiefe, 15),
      elemente: []
    };
    d.elemente.slice(0, 60).forEach(function (e) {
      if (!e || typeof e !== "object") return;
      S.elemente.push({ name: String(e.name || "Griff").slice(0, 40), x: num(e.x, 100), y: num(e.y, 100), breite: num(e.breite, 80), hoehe: num(e.hoehe, 30), tiefe: num(e.tiefe, 15), eckradius: num(e.eckradius, 8), sloper: num(e.sloper, 0) });
    });
    return S;
  }

  return { gewicht: gewicht, trainingshinweise: trainingshinweise, EPS: EPS, rnd: rnd, box: box, fmt: fmt, asciiName: asciiName, werkzeugFuer: werkzeugFuer, vWerkzeug: vWerkzeug, sloperOptionen: sloperOptionen, keil: keil, kantenWz: kantenWz, randWz: randWz, randRadius: randRadius, kantenmass: kantenmass, kantenText: kantenText, tanGrad: tanGrad, pruefe: pruefe, bestellung: bestellung, preis: preis, kompakt: kompakt, ausDaten: ausDaten, b64urlEncode: b64urlEncode, b64urlDecode: b64urlDecode };
});
