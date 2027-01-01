/*
 * Hangboard-Konfigurator – Oberflaeche.
 * Daten kommen aus window.HBS_DATEN (PHP), Regeln aus window.HBKCore (konfigurator-core.js).
 * Der Server prueft beim Absenden alles erneut (Preis, Fraesregeln, kompletter Generator).
 */
(function () {
  "use strict";
  var D = window.HBS_DATEN, Core = window.HBKCore;
  var root = document.querySelector("[data-hbk]");
  if (!D || !Core || !root) return;

  var CFG = D.cfg, NS = "http://www.w3.org/2000/svg", EPS = Core.EPS, rnd = Core.rnd, box = Core.box, fmt = Core.fmt;
  var $ = function (sel, el) { return (el || root).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || root).querySelectorAll(sel)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var eur = function (v) { return v.toLocaleString("de-DE", { style: "currency", currency: D.waehrung || "EUR" }); };
  /* Wie weit die Oberkante (Radius oder Fase) in die Sichtflaeche reicht */
  function kantenMass() { return Core.kantenmass(CFG, S); }
  var SLOPER = Core.sloperOptionen(CFG);

  var PRESETS = [
    { key: "leiste4", label: "Leiste 4F", name: "Leiste 4F", breite: 110, hoehe: 30, tiefe: 20, eckradius: 8 },
    { key: "leiste10", label: "Leiste 10 mm", name: "Leiste 10mm", breite: 110, hoehe: 25, tiefe: 10, eckradius: 7 },
    { key: "tasche3", label: "3-Finger", name: "Tasche 3F", breite: 80, hoehe: 30, tiefe: 20, eckradius: 8 },
    { key: "tasche2", label: "2-Finger", name: "Tasche 2F", breite: 55, hoehe: 30, tiefe: 20, eckradius: 8 },
    { key: "mono", label: "Mono", name: "Mono", breite: 28, hoehe: 28, tiefe: 15, eckradius: 8 },
    { key: "henkel", label: "Henkel", name: "Henkel", breite: 120, hoehe: 40, tiefe: 24, eckradius: 12 }
  ];
  if (SLOPER.length) PRESETS.splice(2, 0, { key: "sloper", label: "Sloper", name: "Sloper", breite: 130, hoehe: 38, tiefe: 20, eckradius: 8, sloper: SLOPER[SLOPER.length - 1] });

  /* ------------------------------------------------------------ Info-Texte (i-Symbole) */
  var INFO = {
    griffarten: ["Welche Griffe gibt es?", "Henkel: groß und tief, zum Aufwärmen und für Klimmzüge. Leisten: flache Kanten für die Fingerspitzen, je weniger tief, desto schwerer. Taschen: Löcher für drei, zwei oder einen Finger (Mono). Sloper: nach vorne abfallende Auflage ohne Kante. Tipp: Starte mit einem Startbrett und passe es an."],
    spiegel: ["Gespiegelt oder frei?", "Gespiegelt heißt: Jeder Griff hat auf der anderen Seite ein gleiches Gegenstück, damit beide Hände gleich belastet werden. Die Tiefe stellst du je Seite einzeln ein, zum Beispiel etwas tiefer für die schwächere Hand. Freie Anordnung nur, wenn du genau weißt, warum."],
    laenge_x: ["Länge des Bretts", "550 bis 650 mm erlauben ein schulterbreites Hängen und reichen für fast alle Übungen. Miss vorher den Platz an deiner Wand oder über dem Türrahmen nach."],
    hoehe_y: ["Höhe des Bretts", "Mehr Höhe bedeutet Platz für zusätzliche Griffreihen. 170 bis 200 mm sind für drei Reihen üblich."],
    dicke_z: ["Dicke des Holzes", "Die Dicke begrenzt, wie tief die Griffe werden können, denn unter jedem Griff bleiben mindestens 10 mm Holz stehen. 40 mm ist ein guter Standard."],
    holz: ["Welches Holz?", "Alle drei Holzarten sind hart und fest genug für ein Hangboard. Sie unterscheiden sich vor allem in Farbe, Maserung und Gewicht. Holz ist hautschonender als raue Kunstharzgriffe, deshalb trainierst du damit auch längere Einheiten angenehm."],
    breite: ["Breite des Griffs", "Für vier Finger sind etwa 90 bis 110 mm angenehm, für drei Finger 75 bis 85 mm, für zwei Finger 50 bis 60 mm und für einen Finger (Mono) etwa 25 bis 30 mm."],
    hoehe: ["Höhe des Griffs", "So viel Platz haben deine Finger von unten nach oben. 30 bis 40 mm sind üblich. Mehr Höhe hilft bei kräftigen Fingern und bei Taschen."],
    tiefe: ["Tiefe", "So weit haben deine Finger auf der Auflage Platz, gemessen ab der Vorderkante. Mehr Tiefe ist leichter. Richtwerte: Henkel ab 25 mm, Einstieg 20 mm, Fortgeschrittene 15 mm, unter 10 mm nur mit viel Trainingserfahrung."],
    eckradius: ["Eckradius", "So rund sind die Ecken des Griffs in der Draufsicht. Größere Radien fühlen sich weicher an. Das Minimum gibt der Fräser vor, das prüft der Konfigurator automatisch."],
    sloper: ["Sloper", "Die Auflage fällt nach vorne ab, es gibt keine Kante zum Einhaken. Das trainiert die offene Hand und das Handgelenk. Anfangs schwer, mit der Zeit sehr angenehm."],
    kante: ["Oberkante", "Die gerundete Oberkante ist ein großer runder Griff über die ganze Breite: ideal zum Aufwärmen und für Sloper-Training. R10 ist angenehm griffig, größere Radien werden flacher und schwerer."],
    befestigung: ["Befestigung", "Wie du dein Brett sicher aufhängst, hängt von deiner Wand ab. Auf der Seite „Befestigung & Montage“ findest du einen kurzen Wand-Check, der dir das passende Set zeigt."],
    gewicht: ["Gewicht", "Ungefähres Gewicht des fertigen Bretts ohne Befestigung, berechnet aus Holzart und Volumen. Holz schwankt von Stamm zu Stamm, rechne mit etwa 10 % Abweichung."]
  };
  function infoKnopf(key, label) { return '<button type="button" class="hbk-info" data-info="' + key + '" aria-label="Info: ' + esc(label || INFO[key][0]) + '">i</button>'; }

  /* ------------------------------------------------------------ Zustand */
  var S, uid = 1, sel = null, snap = 5, ansicht = "2d", sets = {}, vorlageAktiv = null;
  var spiegel = true; try { spiegel = localStorage.getItem("hbs-spiegeln") !== "0"; } catch (e) {}
  function mitIds(st) { st.elemente.forEach(function (e) { e.id = uid++; }); return st; }
  function kopie(o) { return JSON.parse(JSON.stringify(o)); }
  function vorlage(key) { return D.vorlagen.filter(function (v) { return v.key === key; })[0]; }
  function speichern() { try { localStorage.setItem("hbs-konfig-v2", JSON.stringify(Core.kompakt(S))); } catch (e) {} }
  function startZustand() {
    var m = location.hash.match(/[#&]k=([A-Za-z0-9_-]+)/);
    if (m) { try { var st = Core.ausDaten(CFG, JSON.parse(Core.b64urlDecode(m[1]))); if (st) { vorlageAktiv = null; return st; } } catch (e) {} }
    var q = new URLSearchParams(location.search).get("vorlage");
    if (q && vorlage(q)) { vorlageAktiv = q; return Core.ausDaten(CFG, kopie(vorlage(q).zustand)); }
    try { var raw = localStorage.getItem("hbs-konfig-v2"); if (raw) { var s2 = Core.ausDaten(CFG, JSON.parse(raw)); if (s2) return s2; } } catch (e) {}
    vorlageAktiv = D.vorlagen[0].key;
    return Core.ausDaten(CFG, kopie(D.vorlagen[0].zustand));
  }
  S = mitIds(startZustand());

  /* Verlauf (Rueckgaengig/Wiederholen) */
  var verlauf = [], zukunft = [], letzter = JSON.stringify(Core.kompakt(S));
  function merke() {
    var jetzt = JSON.stringify(Core.kompakt(S));
    if (jetzt === letzter) return;
    verlauf.push(letzter); if (verlauf.length > 80) verlauf.shift();
    zukunft = []; letzter = jetzt; knoepfeVerlauf();
  }
  function springe(von, nach) {
    if (!von.length) return;
    nach.push(letzter); letzter = von.pop();
    var selName = (S.elemente.filter(function (e) { return e.id === sel; })[0] || {}).name;
    S = mitIds(Core.ausDaten(CFG, JSON.parse(letzter)));
    var neu = S.elemente.filter(function (e) { return e.name === selName; })[0]; sel = neu ? neu.id : null;
    vorlageAktiv = null; renderAll(); knoepfeVerlauf();
  }
  function knoepfeVerlauf() { $("[data-aktion=undo]").disabled = !verlauf.length; $("[data-aktion=redo]").disabled = !zukunft.length; }

  /* ------------------------------------------------------------ Vorlagen */
  var vorlagenBox = $("[data-vorlagen]");
  D.vorlagen.forEach(function (v) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "hbk-vorlage"; b.dataset.vorlage = v.key;
    b.innerHTML = (v.niveau ? '<em class="hbk-niveau hbk-niveau--' + esc(v.key) + '">' + esc(v.niveau) + "</em>" : "") + "<strong>" + esc(v.titel) + "</strong><span>" + esc(v.untertitel) + "</span>";
    b.title = v.text || "";
    b.addEventListener("click", function () {
      if (S.elemente.length && vorlageAktiv !== v.key && !confirmLeise()) return;
      S = mitIds(Core.ausDaten(CFG, kopie(v.zustand))); sel = null; vorlageAktiv = v.key;
      renderAll(); merke(); toast("Startbrett „" + v.titel + "“ geladen. Rückgängig mit Strg+Z.");
    });
    vorlagenBox.appendChild(b);
  });
  function confirmLeise() { return true; } // Rueckgaengig ist jederzeit moeglich, daher keine Rueckfrage.

  /* ------------------------------------------------------------ Regler Brett */
  var REGLER = {
    laenge_x: { label: "Länge", min: CFG.grenzen.brett_x_min, max: CFG.grenzen.brett_x_max, step: 10 },
    hoehe_y: { label: "Höhe", min: CFG.grenzen.brett_y_min, max: Math.min(CFG.ui.max_hoehe_y, CFG.maschine.max_spannhoehe_y), step: 5 },
    dicke_z: { label: "Dicke", min: CFG.grenzen.brett_z_min, max: CFG.grenzen.brett_z_max, step: 1 }
  };
  function reglerHtml(id, label, einheit, info) {
    return '<span class="hbk-regler__label"><label for="' + id + '">' + label + "</label>" + (info ? infoKnopf(info, label) : "") + "</span>" + '<input type="range" id="' + id + '"><span class="hbk-zahl"><input id="' + id + 'n" inputmode="decimal" aria-label="' + label + ' in ' + einheit + '"><span>' + einheit + "</span></span>";
  }
  var brettUpd = Object.keys(REGLER).map(function (k) {
    var r = REGLER[k], host = $('[data-regler="' + k + '"]');
    host.innerHTML = reglerHtml("hbk-" + k, r.label, "mm", k);
    var range = host.querySelector("input[type=range]"), num = host.querySelector(".hbk-zahl input");
    range.min = r.min; range.max = r.max; range.step = r.step;
    range.addEventListener("input", function () { setzeBrett(k, +range.value); renderAll(); });
    range.addEventListener("change", merke);
    num.addEventListener("change", function () { var v = parseFloat(num.value.replace(",", ".")); if (isFinite(v)) setzeBrett(k, rnd(v)); renderAll(); merke(); });
    return function () { range.value = S.brett[k]; if (document.activeElement !== num) num.value = fmt(S.brett[k]); fuelle(range); };
  });
  /* Bei gespiegelter Anordnung bleibt alles mittig, wenn sich die Länge ändert */
  function setzeBrett(k, v) {
    var alt = S.brett[k]; S.brett[k] = v; vorlageAktiv = null;
    if (k === "laenge_x" && spiegel) S.elemente.forEach(function (e) { e.x = rnd(e.x + (v - alt) / 2); });
  }
  function fuelle(range) { var p = (range.value - range.min) / (range.max - range.min) * 100; range.style.setProperty("--fill", Math.max(0, Math.min(100, p)) + "%"); }

  /* Holzarten */
  var hoelzer = $("[data-hoelzer]");
  CFG.materialien.forEach(function (m) {
    var l = document.createElement("label"); l.className = "hbk-holz";
    l.innerHTML = '<input type="radio" name="hbk-holz" value="' + esc(m.name) + '"><span class="hbk-holz__probe" style="--holz:' + esc(m.farbe) + '"></span><span class="hbk-holz__text"><strong>' + esc(m.name) + "</strong><span>" + esc(m.text || "") + "</span></span>";
    l.querySelector("input").addEventListener("change", function () { S.brett.material = m.name; vorlageAktiv = null; renderAll(); merke(); });
    hoelzer.appendChild(l);
  });

  /* Oberkante: ohne, Radius (Abrundfraeser) oder Fase (V-Fraeser) */
  var kantenBox = $("[data-kanten]"), faseRegler = null;
  (function () {
    var nrn = Object.keys(CFG.werkzeuge).filter(function (nr) { var t = CFG.werkzeuge[nr].typ; return t === "radius" || t === "v"; });
    var gesehen = {};
    nrn.sort(function (a, b) { var A = CFG.werkzeuge[a], B = CFG.werkzeuge[b]; return (A.typ === B.typ ? 0 : A.typ === "radius" ? -1 : 1) || (A.radius || A.winkel) - (B.radius || B.winkel); });
    var opt = [{ wert: "", titel: "Ohne", text: "Gerade, nur leicht gebrochen." }];
    nrn.forEach(function (nr) {
      var w = CFG.werkzeuge[nr], key = w.typ + (w.radius || w.winkel);
      if (gesehen[key]) return; gesehen[key] = 1;
      if (w.typ === "radius") opt.push({ wert: nr, titel: "Gerundet R" + fmt(w.radius), text: w.radius <= 10 ? "Angenehm zum Aufwärmen und als runder Sloper oben. Empfohlen." : "Großer Radius: runder Sloper über die ganze Länge." });
      else opt.push({ wert: nr, titel: "Fase " + fmt(w.winkel / 2) + "°", text: "Schräge Auflage über die ganze Länge, fällt nach vorne um " + fmt(w.winkel / 2) + "° ab." });
    });
    kantenBox.innerHTML = opt.map(function (o) {
      return '<label class="hbk-option"><input type="radio" name="hbk-kante" value="' + o.wert + '"><span class="hbk-option__text"><strong>' + esc(o.titel) + "</strong><span>" + esc(o.text) + "</span></span></label>";
    }).join("") + '<div class="hbk-regler" data-fase hidden>' + reglerHtml("hbk-fase", "Tiefe der Fase", "mm") + "</div>";
    $$('input[name="hbk-kante"]', kantenBox).forEach(function (r) {
      r.addEventListener("change", function () {
        if (!r.value) S.griffkante = false; else { S.griffkante = true; S.kante = r.value; }
        vorlageAktiv = null; renderAll(); merke();
      });
    });
    var fr = $("#hbk-fase"), fn = $("#hbk-fasen");
    fr.min = 5; fr.step = 0.5;
    fr.addEventListener("input", function () { S.fase_tiefe = +fr.value; vorlageAktiv = null; renderAll(); });
    fr.addEventListener("change", merke);
    fn.addEventListener("change", function () { var v = parseFloat(fn.value.replace(",", ".")); if (isFinite(v)) S.fase_tiefe = rnd(v); renderAll(); merke(); });
    faseRegler = function () {
      var w = CFG.werkzeuge[Core.kantenWz(CFG, S)], an = S.griffkante && w.typ === "v";
      $("[data-fase]", kantenBox).hidden = !an;
      $$('input[name="hbk-kante"]', kantenBox).forEach(function (r) { r.checked = S.griffkante ? r.value === Core.kantenWz(CFG, S) : r.value === ""; });
      if (!an) return;
      fr.max = Math.max(5, Math.min(30, S.brett.dicke_z - CFG.grenzen.min_restboden)); fr.value = S.fase_tiefe; fuelle(fr);
      if (document.activeElement !== fn) fn.value = fmt(S.fase_tiefe);
    };
  })();

  /* Sets */
  var setsBox = $("[data-sets]");
  if (!D.sets.length) setsBox.innerHTML = '<p class="hbk-klein">Sets folgen in Kürze.</p>';
  D.sets.forEach(function (s) {
    var l = document.createElement("label"); l.className = "hbk-option hbk-option--set";
    l.innerHTML = '<input type="checkbox" value="' + s.id + '">' + (s.bild ? '<img src="' + esc(s.bild) + '" alt="" width="56" height="56" loading="lazy">' : "") +
      '<span class="hbk-option__text"><strong>' + esc(s.name) + '</strong><span>' + esc(s.text) + '</span></span><span class="hbk-option__preis">+ ' + eur(s.preis) + "</span>";
    l.querySelector("input").addEventListener("change", function (ev) { if (ev.target.checked) sets[s.id] = s; else delete sets[s.id]; renderSumme(); });
    setsBox.appendChild(l);
  });

  /* Tabs */
  function zeigeTab(t) {
    $$("[data-tab]").forEach(function (b) { b.setAttribute("aria-selected", String(b.dataset.tab === t)); b.tabIndex = b.dataset.tab === t ? 0 : -1; });
    $$("[data-panel]").forEach(function (p) { p.hidden = p.dataset.panel !== t; });
  }
  $$("[data-tab]").forEach(function (b, i, alle) {
    b.addEventListener("click", function () { zeigeTab(b.dataset.tab); });
    b.addEventListener("keydown", function (e) {
      var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
      var n = alle[(i + d + alle.length) % alle.length]; n.focus(); zeigeTab(n.dataset.tab); e.preventDefault();
    });
  });
  $$("[data-weiter]").forEach(function (b) { b.addEventListener("click", function () { zeigeTab(b.dataset.weiter); $(".hbk-panel").scrollIntoView({ behavior: "smooth", block: "start" }); }); });

  /* ------------------------------------------------------------ Palette */
  var pal = $("[data-palette]");
  PRESETS.forEach(function (p) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "hbk-chip"; b.title = p.breite + " × " + p.hoehe + " mm, Tiefe " + p.tiefe + " mm";
    var w = Math.min(24, p.breite / 6 + 4), h = Math.min(12, p.hoehe / 3.2);
    b.innerHTML = '<svg viewBox="0 0 26 14" aria-hidden="true"><rect x="' + (26 - w) / 2 + '" y="' + (14 - h) / 2 + '" width="' + w + '" height="' + h + '" rx="3"/></svg>' + esc(p.label);
    b.addEventListener("click", function () { fuegeHinzu(p); });
    pal.appendChild(b);
  });
  function freiePosition(el) {
    var b = S.brett, g = CFG.grenzen;
    var yMin = Math.max(randMin(), CFG.maschine.spannzone_unten_y) + el.hoehe / 2;
    var yMax = b.hoehe_y - (S.griffkante ? kantenMass() + Math.max(g.min_steg, Core.randRadius(CFG)) : randMin()) - el.hoehe / 2;
    var xMin = randMin() + el.breite / 2, xMax = b.laenge_x - randMin() - el.breite / 2;
    for (var y = yMax; y >= yMin - EPS; y -= 5) {
      for (var k = 0; k < 400; k++) {
        var off = Math.ceil(k / 2) * 5 * (k % 2 ? 1 : -1), xx = b.laenge_x / 2 + off;
        if (Math.abs(off) > b.laenge_x) break;
        if (xx < xMin - EPS || xx > xMax + EPS) continue;
        var t = { x: Math.round(xx / 5) * 5, y: Math.round(y / 5) * 5, breite: el.breite, hoehe: el.hoehe }, a = box(t);
        var ok = S.elemente.every(function (o) { var c = box(o); return Math.max(c[0] - a[2], a[0] - c[2], c[1] - a[3], a[1] - c[3]) >= stegMin(); });
        if (ok) return { x: t.x, y: t.y };
      }
    }
    return { x: Math.round(b.laenge_x / 10) * 5, y: Math.round((yMin + yMax) / 10) * 5 };
  }
  function eindeutig(name, ausser) {
    var namen = S.elemente.filter(function (e) { return e !== ausser; }).map(function (e) { return e.name; });
    if (namen.indexOf(name) < 0) return name;
    for (var i = 2; ; i++) if (namen.indexOf(name + " " + i) < 0) return name + " " + i;
  }
  /* ------------------------------------------------------------ Spiegelung an der Mittelachse
     Ein Paar wird nicht gespeichert, sondern an der Lage erkannt: gleiche Größe, gleiche Höhe,
     X spiegelbildlich zur Brettmitte. Die Tiefe darf links und rechts verschieden sein. */
  function mittig(el) { return Math.abs(el.x - S.brett.laenge_x / 2) < 0.01; }
  function partnerVon(el) {
    if (!el || mittig(el)) return null;
    var DX = S.brett.laenge_x;
    return S.elemente.filter(function (o) {
      return o !== el && Math.abs(o.x + el.x - DX) < 0.01 && Math.abs(o.y - el.y) < 0.01 && Math.abs(o.breite - el.breite) < 0.01 && Math.abs(o.hoehe - el.hoehe) < 0.01;
    })[0] || null;
  }
  /* Abstand, ab dem ein Griff an der Mitte einrastet statt ein Paar zu bilden */
  /* Mindestabstaende inkl. Kantenrundung der Griffe (Abrundfraeser braucht Platz) */
  function stegMin() { return Math.max(CFG.grenzen.min_steg, 2 * Core.randRadius(CFG)); }
  function randMin() { return Math.max(CFG.grenzen.min_randabstand, Core.randRadius(CFG)); }
  function mitteFang(el) { return el.breite / 2 + stegMin() / 2; }
  function seitenNamen(name) {
    var basis = name.replace(/\s+(links|rechts)(\s+\d+)?$/, "");
    return [basis + " links", basis + " rechts"];
  }
  function gleiche(von, nach) {
    nach.x = rnd(S.brett.laenge_x - von.x); nach.y = von.y;
    nach.breite = von.breite; nach.hoehe = von.hoehe; nach.eckradius = von.eckradius; nach.sloper = von.sloper || 0;
  }
  function neuerPartner(el) {
    var n = seitenNamen(el.name), links = el.x < S.brett.laenge_x / 2;
    var c = kopie(el); c.id = uid++;
    el.name = eindeutig(links ? n[0] : n[1], el); c.name = eindeutig(links ? n[1] : n[0], el);
    gleiche(el, c); return c;
  }
  function asymmetrisch() {
    return S.elemente.filter(function (e) { return !mittig(e) && !partnerVon(e); });
  }
  function freiesPaar(el) {
    var b = S.brett, g = CFG.grenzen;
    var yMin = Math.max(randMin(), CFG.maschine.spannzone_unten_y) + el.hoehe / 2;
    var yMax = b.hoehe_y - (S.griffkante ? kantenMass() + Math.max(g.min_steg, Core.randRadius(CFG)) : randMin()) - el.hoehe / 2;
    var xMin = randMin() + el.breite / 2, xMax = b.laenge_x / 2 - mitteFang(el);
    var frei = function (a) { return S.elemente.every(function (o) { var c = box(o); return Math.max(c[0] - a[2], a[0] - c[2], c[1] - a[3], a[1] - c[3]) >= stegMin(); }); };
    for (var y = yMax; y >= yMin - EPS; y -= 5) {
      for (var xx = Math.floor(xMax / 5) * 5; xx >= xMin - EPS; xx -= 5) {
        var t = { x: xx, y: Math.round(y / 5) * 5, breite: el.breite, hoehe: el.hoehe };
        var m = { x: b.laenge_x - xx, y: t.y, breite: el.breite, hoehe: el.hoehe };
        if (frei(box(t)) && frei(box(m))) return { x: rnd(t.x), y: t.y };
      }
    }
    return null;
  }
  function setzeSpiegel(an, still) {
    spiegel = an;
    try { localStorage.setItem("hbs-spiegeln", an ? "1" : "0"); } catch (e) {}
    $$("[data-spiegel]").forEach(function (b) { b.setAttribute("aria-pressed", String((b.dataset.spiegel === "an") === an)); });
    if (!still) { toast(an ? "Gespiegelt: Neue und verschobene Griffe bekommen automatisch ein Gegenstück auf der anderen Seite." : "Freie Anordnung: Griffe werden einzeln platziert."); editorFuer = null; renderAll(); }
  }
  $$("[data-spiegel]").forEach(function (b) { b.addEventListener("click", function () { setzeSpiegel(b.dataset.spiegel === "an"); }); });

  function fuegeHinzu(p) {
    if (S.elemente.length >= CFG.ui.max_griffe) { toast("Maximal " + CFG.ui.max_griffe + " Griffe pro Brett."); return; }
    var el = { id: uid++, name: eindeutig(p.name), breite: p.breite, hoehe: p.hoehe, tiefe: Math.min(p.tiefe, S.brett.dicke_z - CFG.grenzen.min_restboden), eckradius: p.eckradius, sloper: p.sloper || 0 };
    var paar = spiegel && S.elemente.length + 2 <= CFG.ui.max_griffe ? freiesPaar(el) : null;
    if (paar) {
      el.x = paar.x; el.y = paar.y;
      var c = neuerPartner(el);
      S.elemente.push(el, c);
    } else {
      var pos = freiePosition(el); el.x = pos.x; el.y = pos.y;
      if (spiegel) el.x = rnd(S.brett.laenge_x / 2);
      S.elemente.push(el);
    }
    sel = el.id; vorlageAktiv = null; zeigeTab("griffe"); renderAll(); merke();
  }
  function loesche(id) {
    var el = S.elemente.filter(function (e) { return e.id === id; })[0], p = spiegel ? partnerVon(el) : null;
    S.elemente = S.elemente.filter(function (e) { return e.id !== id && e !== p; });
    if (sel === id) sel = null; vorlageAktiv = null; renderAll(); merke();
  }
  function gewaehlt() { return S.elemente.filter(function (e) { return e.id === sel; })[0]; }

  /* ------------------------------------------------------------ 2D-Zeichnung */
  var svg = $("[data-svg]"), fehlerCache = [], tippCache = [];
  function rr(x, y, w, h, r) { return "M" + (x + r) + "," + y + "h" + (w - 2 * r) + "a" + r + "," + r + " 0 0 1 " + r + "," + r + "v" + (h - 2 * r) + "a" + r + "," + r + " 0 0 1 " + -r + "," + r + "h" + -(w - 2 * r) + "a" + r + "," + r + " 0 0 1 " + -r + "," + -r + "v" + -(h - 2 * r) + "a" + r + "," + r + " 0 0 1 " + r + "," + -r + "z"; }
  function holzFarbe() { var m = CFG.materialien.filter(function (x) { return x.name === S.brett.material; })[0]; return m ? m.farbe : "#d9b68a"; }
  function zeichne() {
    var b = S.brett, DX = b.laenge_x, DY = b.hoehe_y, g = CFG.grenzen;
    var mL = 46, mR = 16, mT = 18, mB = 46, fs = Math.max(9, (DX + mL + mR) / 62);
    /* Unsichtbarer Rand um jeden Griff, damit man ihn auch auf dem Handy mit dem Finger trifft (ca. 8 px) */
    var pxJeMm = (svg.clientWidth || 600) / (DX + mL + mR), trefferRand = Math.min(2 * CFG.grenzen.min_steg, Math.max(2, 16 / pxJeMm));
    svg.setAttribute("viewBox", -mL + " " + -mT + " " + (DX + mL + mR) + " " + (DY + mT + mB));
    var Y = function (y) { return DY - y; };
    var bad = {}; fehlerCache.forEach(function (f) { f.ids.forEach(function (i) { bad[i] = 1; }); });
    var tipp = {}; tippCache.forEach(function (f) { f.ids.forEach(function (i) { tipp[i] = 1; }); });
    var selPartner = spiegel ? partnerVon(gewaehlt()) : null;
    var h = '<defs><pattern id="hbk-maser" patternUnits="userSpaceOnUse" width="240" height="36"><rect width="240" height="36" fill="' + holzFarbe() + '"/>' +
      '<path d="M0 6 C60 3 120 10 240 5 M0 15 C80 18 150 11 240 16 M0 24 C50 21 140 28 240 23 M0 32 C90 35 170 29 240 33" stroke="#000" stroke-opacity=".09" stroke-width="1.1" fill="none"/></pattern>' +
      '<pattern id="hbk-schraffur" patternUnits="userSpaceOnUse" width="8" height="8" patternTransform="rotate(45)"><rect width="8" height="8" class="hbk-s-zonebg"/><line x1="0" y1="0" x2="0" y2="8" class="hbk-s-zonelinie"/></pattern>' +
      '<linearGradient id="hbk-kante" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient>' +
      '<filter id="hbk-schatten" x="-5%" y="-5%" width="110%" height="120%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity=".18"/></filter></defs>';
    h += '<rect class="hbk-s-brett" x="0" y="0" width="' + DX + '" height="' + DY + '" rx="2" fill="url(#hbk-maser)" filter="url(#hbk-schatten)"/>';
    var sz = CFG.maschine.spannzone_unten_y || 0;
    if (sz > 0) {
      h += '<rect x="0" y="' + Y(sz) + '" width="' + DX + '" height="' + sz + '" fill="url(#hbk-schraffur)"/>';
      h += '<text class="hbk-s-zonetxt" x="' + DX / 2 + '" y="' + (Y(sz / 2) + fs * 0.35) + '" font-size="' + fs * 0.9 + '" text-anchor="middle">Spannzone ' + sz + " mm · bleibt frei</text>";
    }
    if (S.griffkante) {
      var KM = kantenMass(), kw = CFG.werkzeuge[Core.kantenWz(CFG, S)];
      h += '<rect x="0" y="0" width="' + DX + '" height="' + KM + '" fill="url(#hbk-kante)"/>';
      h += '<text class="hbk-s-zonetxt" x="' + (DX - 6) + '" y="' + (KM - 2.5) + '" font-size="' + Math.min(fs * 0.8, KM * 0.85) + '" text-anchor="end">' + (kw.typ === "v" ? "Fase " + fmt(kw.winkel / 2) + "°" : "Griffkante R" + fmt(kw.radius)) + "</text>";
    }
    var ax0 = randMin(), ax1 = DX - randMin(), ay0 = Math.max(randMin(), sz);
    var ay1 = DY - (S.griffkante ? kantenMass() + Math.max(g.min_steg, Core.randRadius(CFG)) : randMin());
    if (ay1 > ay0) h += '<rect class="hbk-s-bereich" x="' + ax0 + '" y="' + Y(ay1) + '" width="' + (ax1 - ax0) + '" height="' + (ay1 - ay0) + '"/>';
    h += '<line class="hbk-s-mitte' + (spiegel ? " ist-spiegel" : "") + '" x1="' + DX / 2 + '" y1="' + (-mT + 4) + '" x2="' + DX / 2 + '" y2="' + (DY + 6) + '"/>';
    S.elemente.forEach(function (el) {
      var bx = box(el), w = bx[2] - bx[0], hh = el.hoehe, r = Math.max(0, Math.min(el.eckradius, w / 2, hh / 2));
      var op = Math.min(1, 0.4 + 0.6 * el.tiefe / Math.max(1, b.dicke_z - g.min_restboden));
      var cls = "hbk-s-griff" + (el.id === sel ? " ist-gewaehlt" : "") + (selPartner === el ? " ist-partner" : "") + (bad[el.id] ? " ist-fehler" : "") + (tipp[el.id] && !bad[el.id] ? " ist-tipp" : "");
      h += '<g class="' + cls + '" data-id="' + el.id + '" tabindex="0" role="button" aria-label="' + esc(el.name) + ", " + fmt(el.breite) + " mal " + fmt(el.hoehe) + ' mm">';
      h += '<path class="hbk-s-treffer" d="' + rr(bx[0], Y(bx[3]), w, hh, r) + '" stroke-width="' + trefferRand + '"/>';
      h += '<path class="hbk-s-koerper" d="' + rr(bx[0], Y(bx[3]), w, hh, r) + '" fill-opacity="' + op.toFixed(2) + '"/>';
      if (w > 6 && hh > 6) h += '<path class="hbk-s-wand" d="' + rr(bx[0] + 2, Y(bx[3]) + 2, w - 4, hh - 4, Math.max(0, r - 2)) + '"/>';
      var kl = Core.keil(CFG, el);
      if (kl > 0) h += '<rect class="hbk-s-sloper" x="' + (bx[0] + r * 0.6) + '" y="' + (Y(bx[1]) - Math.min(kl, hh - 2)) + '" width="' + Math.max(0, w - r * 1.2) + '" height="' + Math.min(kl, hh - 2) + '"/>';
      var tf = Math.min(fs * 0.85, hh * 0.36, w / Math.max(4, el.name.length * 0.55));
      if (tf >= 5.5) {
        h += '<text x="' + el.x + '" y="' + (Y(el.y) - tf * 0.1) + '" font-size="' + tf + '" text-anchor="middle">' + esc(el.name) + "</text>";
        var dt = fmt(el.breite) + "×" + fmt(el.hoehe) + " · T" + fmt(el.tiefe) + (el.sloper ? " · S" + fmt(el.sloper) + "°" : ""), df = Math.min(tf * 0.82, w / (dt.length * 0.62));
        if (df >= 5) h += '<text class="hbk-s-mass" x="' + el.x + '" y="' + (Y(el.y) + tf * 0.95) + '" font-size="' + df + '" text-anchor="middle">' + dt + "</text>";
      }
      h += "</g>";
    });
    var dy = DY + 22;
    h += '<path class="hbk-s-masslinie" d="M0 ' + (DY + 6) + "V" + (dy + 6) + "M" + DX + " " + (DY + 6) + "V" + (dy + 6) + "M0 " + dy + "H" + DX + '"/>';
    h += '<text class="hbk-s-masstxt" x="' + DX / 2 + '" y="' + (dy + fs * 1.25) + '" font-size="' + fs + '" text-anchor="middle">' + fmt(DX) + " mm</text>";
    var dx = -22;
    h += '<path class="hbk-s-masslinie" d="M-6 0H' + (dx - 6) + "M-6 " + DY + "H" + (dx - 6) + "M" + dx + " 0V" + DY + '"/>';
    h += '<text class="hbk-s-masstxt" x="' + (dx - fs * 0.5) + '" y="' + DY / 2 + '" font-size="' + fs + '" text-anchor="middle" transform="rotate(-90 ' + (dx - fs * 0.5) + " " + DY / 2 + ')">' + fmt(DY) + " mm</text>";
    var s = gewaehlt();
    if (s) {
      h += '<path class="hbk-s-hilfe" d="M0 ' + Y(s.y) + "H" + (s.x - s.breite / 2) + "M" + s.x + " " + DY + "V" + Y(s.y - s.hoehe / 2) + '"/>';
      h += '<text class="hbk-s-hilfetxt" x="' + Math.max(4, (s.x - s.breite / 2) / 2) + '" y="' + (Y(s.y) - 3) + '" font-size="' + fs * 0.8 + '" text-anchor="middle">X ' + fmt(s.x) + "</text>";
      h += '<text class="hbk-s-hilfetxt" x="' + (s.x + 4) + '" y="' + (DY - 4) + '" font-size="' + fs * 0.8 + '">Y ' + fmt(s.y) + "</text>";
    }
    svg.innerHTML = h;
  }

  /* Ziehen */
  var drag = null;
  function svgPunkt(evt) {
    var pt = svg.createSVGPoint(); pt.x = evt.clientX; pt.y = evt.clientY;
    var p = pt.matrixTransform(svg.getScreenCTM().inverse());
    return { x: p.x, y: S.brett.hoehe_y - p.y };
  }
  svg.addEventListener("pointerdown", function (e) {
    var g = e.target.closest(".hbk-s-griff");
    if (!g) { if (sel !== null) { sel = null; renderAll(); } return; }
    var id = +g.dataset.id, el = S.elemente.filter(function (x) { return x.id === id; })[0], p = svgPunkt(e);
    sel = id; drag = { id: id, dx: el.x - p.x, dy: el.y - p.y, partner: spiegel ? partnerVon(el) : null };
    svg.setPointerCapture(e.pointerId); svg.classList.add("ist-ziehen");
    /* Erst im nächsten Frame neu zeichnen: Der Browser schickt nach pointerdown noch touchstart an genau
       dieses Element. Ist es dann schon ersetzt, kommt preventDefault nicht an und die Seite scrollt mit. */
    requestAnimationFrame(function () { zeigeTab("griffe"); renderAll(); }); e.preventDefault();
  });
  svg.addEventListener("pointermove", function (e) {
    if (!drag) return;
    var el = gewaehlt(); if (!el) return;
    var p = svgPunkt(e), b = S.brett;
    var nx = Math.round((p.x + drag.dx) / snap) * snap, ny = Math.round((p.y + drag.dy) / snap) * snap;
    nx = Math.min(b.laenge_x - el.breite / 2, Math.max(el.breite / 2, nx));
    ny = Math.min(b.hoehe_y - el.hoehe / 2, Math.max(el.hoehe / 2, ny));
    if (spiegel) {
      if (Math.abs(nx - b.laenge_x / 2) < mitteFang(el)) {
        nx = b.laenge_x / 2;                          // rastet in der Mitte ein, Gegenstück verschwindet
        if (drag.partner && S.elemente.indexOf(drag.partner) >= 0) {
          S.elemente = S.elemente.filter(function (o) { return o !== drag.partner; });
          el.name = eindeutig(seitenNamen(el.name)[0].replace(/ links$/, ""), el);
        }
      } else {
        if (!drag.partner) drag.partner = neuerPartner(el);
        if (S.elemente.indexOf(drag.partner) < 0) {
          if (S.elemente.length >= CFG.ui.max_griffe) { toast("Maximal " + CFG.ui.max_griffe + " Griffe pro Brett."); drag.partner = null; }
          else S.elemente.push(drag.partner);
        }
      }
    }
    if (nx !== el.x || ny !== el.y) {
      el.x = rnd(nx); el.y = rnd(ny);
      if (spiegel && drag.partner && S.elemente.indexOf(drag.partner) >= 0) gleiche(el, drag.partner);
      vorlageAktiv = null; renderAll({ schnell: true });
    }
  });
  function dragEnde(e) { if (!drag) return; drag = null; svg.classList.remove("ist-ziehen"); try { svg.releasePointerCapture(e.pointerId); } catch (x) {} renderAll(); merke(); }
  /* Auf dem Handy: Wischen über freie Fläche scrollt die Seite, Wischen auf einem Griff verschiebt ihn. */
  svg.addEventListener("touchstart", function (e) { if (e.target.closest && e.target.closest(".hbk-s-griff")) e.preventDefault(); }, { passive: false });
  svg.addEventListener("pointerup", dragEnde);
  svg.addEventListener("pointercancel", dragEnde);
  svg.addEventListener("keydown", function (e) {
    var g = e.target.closest && e.target.closest(".hbk-s-griff");
    if (g && (e.key === "Enter" || e.key === " ")) { sel = +g.dataset.id; zeigeTab("griffe"); renderAll(); e.preventDefault(); }
  });

  document.addEventListener("keydown", function (e) {
    var t = e.target, tippt = t && (t.tagName === "INPUT" || t.tagName === "SELECT" || t.tagName === "TEXTAREA");
    if ((e.ctrlKey || e.metaKey) && (e.key === "z" || e.key === "Z") && !tippt) { if (e.shiftKey) springe(zukunft, verlauf); else springe(verlauf, zukunft); e.preventDefault(); return; }
    if (sel === null || tippt || !root.contains(document.activeElement) && document.activeElement !== document.body) return;
    var el = gewaehlt(); if (!el) return;
    var st = e.shiftKey ? 10 : 1;
    var mv = { ArrowLeft: [-st, 0], ArrowRight: [st, 0], ArrowUp: [0, st], ArrowDown: [0, -st] }[e.key];
    if (mv) { var pk = spiegel ? partnerVon(el) : null; el.x = rnd(el.x + mv[0]); el.y = rnd(el.y + mv[1]); if (pk) gleiche(el, pk); vorlageAktiv = null; renderAll(); clearTimeout(document._hbkT); document._hbkT = setTimeout(merke, 400); e.preventDefault(); }
    else if (e.key === "Delete" || e.key === "Backspace") { loesche(sel); e.preventDefault(); }
    else if (e.key === "Escape") { sel = null; renderAll(); }
  });

  /* ------------------------------------------------------------ Griff-Editor */
  var editor = $("[data-griff-editor]"), editorFuer, glideStop = null;
  function griffEditor() {
    var el = gewaehlt();
    if (!el) {
      editorFuer = null;
      editor.innerHTML = '<p class="hbk-leer">Tippe auf einen Griff in der Zeichnung oder in der Liste, um ihn anzupassen. Neue Griffe kommen über „Griff hinzufügen“ dazu.</p>';
      return;
    }
    var b = S.brett, g = CFG.grenzen, maxT = 0;
    CFG.taschen_werkzeuge.forEach(function (nr) { maxT = Math.max(maxT, CFG.werkzeuge[nr].schneidenlaenge - 2); });
    var lim = {
      breite: [13, Math.max(13, Math.min(400, b.laenge_x - 2 * randMin())), 1],
      hoehe: [13, Math.max(13, Math.min(150, b.hoehe_y - 2 * randMin())), 1],
      tiefe: [3, Math.max(3, Math.min(b.dicke_z - g.min_restboden, maxT)), 0.5],
      eckradius: [3, Math.max(3, Math.min(el.breite, el.hoehe) / 2), 0.5]
    };
    var namen = { breite: "Breite", hoehe: "Höhe", tiefe: "Tiefe", eckradius: "Eckradius" };
    if (editorFuer !== el.id) {
      editorFuer = el.id;
      if (glideStop) { glideStop(); glideStop = null; }
      editor.innerHTML = '<div class="hbk-editor__kopf"><input type="text" class="hbk-editor__name" maxlength="40" aria-label="Name des Griffs" data-e="name"><span class="hbk-editor__wz" data-e="wz"></span></div>' +
        Object.keys(namen).map(function (k) { return '<div class="hbk-regler">' + reglerHtml("hbk-e-" + k, namen[k], "mm", k) + "</div>"; }).join("") +
        '<div class="hbk-pos"><span class="hbk-regler__label">Position</span><span class="hbk-zahl"><input data-e="x" inputmode="decimal" aria-label="X Mitte in mm"><span>X</span></span><span class="hbk-zahl"><input data-e="y" inputmode="decimal" aria-label="Y Mitte in mm"><span>Y</span></span></div>' +
        (SLOPER.length ? '<div class="hbk-sloperwahl"><span class="hbk-regler__label">Auflage ' + infoKnopf("sloper") + "</span>" + '<fieldset class="fx-glide" data-e="sloper"><legend>Auflagefläche</legend><span class="fx-glide-pill" aria-hidden="true"></span><label><input type="radio" name="hbk-sloper" value="0"><span>Gerade</span></label>' + SLOPER.map(function (g) { return '<label><input type="radio" name="hbk-sloper" value="' + g + '"><span>Sloper ' + fmt(g) + "°</span></label>"; }).join("") + '</fieldset></div><p class="hbk-klein" data-e="sloperinfo"></p>' : "") +
        '<p class="hbk-klein">Tiefe = wie weit die Finger ins Holz greifen. X/Y = Mitte des Griffs ab linker und unterer Brettkante.</p><p class="hbk-paar" data-e="paar" hidden></p><p class="hbk-tipp" data-e="tipp" hidden></p>' +
        '<div class="hbk-editor__aktionen"><button type="button" class="hbk-btn hbk-btn--klein" data-e="spiegeln">Gespiegelt kopieren</button><button type="button" class="hbk-btn hbk-btn--klein" data-e="dup">Duplizieren</button><button type="button" class="hbk-btn hbk-btn--klein hbk-btn--gefahr" data-e="del">Löschen</button></div>';
      Object.keys(namen).forEach(function (k) {
        var r = $("#hbk-e-" + k, editor), n = $("#hbk-e-" + k + "n", editor);
        r.addEventListener("input", function () { setzeMass(k, +r.value); renderAll(); });
        r.addEventListener("change", merke);
        n.addEventListener("change", function () { var v = parseFloat(n.value.replace(",", ".")); if (isFinite(v)) setzeMass(k, v); renderAll(); merke(); });
      });
      ["x", "y"].forEach(function (k) {
        var n = $('[data-e="' + k + '"]', editor);
        n.addEventListener("change", function () {
          var v = parseFloat(n.value.replace(",", ".")), e = gewaehlt(); if (!e || !isFinite(v)) { renderAll(); return; }
          var pk = spiegel ? partnerVon(e) : null; e[k] = rnd(v);
          if (pk) { if (mittig(e) || Math.abs(e.x - S.brett.laenge_x / 2) < mitteFang(e)) S.elemente = S.elemente.filter(function (o) { return o !== pk; }); else gleiche(e, pk); }
          renderAll(); merke();
        });
      });
      var sw = $('[data-e="sloper"]', editor);
      if (sw) sw.addEventListener("change", function (ev) {
        var e = gewaehlt(); if (!e || (e.sloper || 0) === +ev.target.value) return; /* per Code gesetzt: nichts zu tun */
        var pk = spiegel ? partnerVon(e) : null;
        e.sloper = +ev.target.value; if (pk) pk.sloper = e.sloper;
        vorlageAktiv = null; renderAll(); merke();
      });
      $('[data-e="name"]', editor).addEventListener("input", function (ev) { var e = gewaehlt(); if (e) { e.name = ev.target.value; renderAll(); } });
      $('[data-e="name"]', editor).addEventListener("change", merke);
      $('[data-e="del"]', editor).addEventListener("click", function () { loesche(sel); });
      $('[data-e="dup"]', editor).addEventListener("click", function () {
        var e = gewaehlt(); if (!e) return;
        var c = kopie(e); c.id = uid++; c.name = eindeutig(seitenNamen(e.name)[0].replace(/ links$/, ""));
        var paar = spiegel && S.elemente.length + 2 <= CFG.ui.max_griffe ? freiesPaar(c) : null;
        if (paar) { c.x = paar.x; c.y = paar.y; S.elemente.push(c, neuerPartner(c)); }
        else { var p = freiePosition(c); c.x = p.x; c.y = p.y; S.elemente.push(c); }
        sel = c.id; renderAll(); merke();
      });
      $('[data-e="spiegeln"]', editor).addEventListener("click", function () {
        var e = gewaehlt(); if (!e) return;
        var name = /links/.test(e.name) ? e.name.replace("links", "rechts") : /rechts/.test(e.name) ? e.name.replace("rechts", "links") : e.name;
        var c = kopie(e); c.id = uid++; c.name = eindeutig(name); c.x = rnd(S.brett.laenge_x - e.x);
        S.elemente.push(c); sel = c.id; renderAll(); merke();
      });
    }
    Object.keys(namen).forEach(function (k) {
      var r = $("#hbk-e-" + k, editor), n = $("#hbk-e-" + k + "n", editor);
      r.min = lim[k][0]; r.max = lim[k][1]; r.step = lim[k][2]; r.value = el[k]; fuelle(r);
      if (document.activeElement !== n) n.value = fmt(el[k]);
    });
    ["x", "y"].forEach(function (k) { var n = $('[data-e="' + k + '"]', editor); if (document.activeElement !== n) n.value = fmt(el[k]); });
    var nm = $('[data-e="name"]', editor); if (document.activeElement !== nm) nm.value = el.name;
    var pk = partnerVon(el), pz = $('[data-e="paar"]', editor);
    $('[data-e="spiegeln"]', editor).hidden = spiegel;
    if (spiegel && pk) { pz.hidden = false; pz.textContent = "Gespiegelt mit „" + pk.name + "“: Größe und Lage ändern sich mit, die Tiefe stellst du je Seite einzeln ein."; }
    else if (spiegel && mittig(el)) { pz.hidden = false; pz.textContent = "Sitzt genau in der Mitte, daher ohne Gegenstück."; }
    else if (spiegel) { pz.hidden = false; pz.textContent = "Noch ohne Gegenstück. Einmal verschieben, dann entsteht es automatisch."; }
    else pz.hidden = true;
    var tp = $('[data-e="tipp"]', editor), th = tippCache.filter(function (t) { return t.ids.indexOf(el.id) >= 0; })[0];
    tp.hidden = !th; if (th) tp.textContent = th.msg;
    var nr = Core.werkzeugFuer(CFG, el), vnr = el.sloper ? Core.vWerkzeug(CFG, el.sloper) : null;
    $('[data-e="wz"]', editor).textContent = "Fräser Ø " + CFG.werkzeuge[nr].durchmesser + " mm" + (vnr ? " + V " + CFG.werkzeuge[vnr].winkel + "°" : "");
    $$('[data-e="sloper"] input', editor).forEach(function (inp) {
      var an = +inp.value === (el.sloper || 0);
      if (inp.checked !== an) { inp.checked = an; if (an && glideStop) inp.dispatchEvent(new Event("change", { bubbles: true })); }
    });
    if (!glideStop && typeof window.fxGlide === "function") glideStop = window.fxGlide(editor);
    var si = $('[data-e="sloperinfo"]', editor);
    if (si) si.textContent = vnr ? "Die untere Auflagefläche fällt nach vorne um " + fmt(el.sloper) + "° ab (" + fmt(Core.keil(CFG, el)) + " mm auf " + fmt(el.tiefe) + " mm Tiefe). Gefräst mit einem V-Fräser " + CFG.werkzeuge[vnr].winkel + "° in mehreren Ebenen." : "Gerade Leiste: waagrechte Auflage, senkrechte Wand.";
  }
  function setzeMass(k, v) {
    var el = gewaehlt(); if (!el) return;
    var pk = spiegel ? partnerVon(el) : null;
    el[k] = rnd(v); vorlageAktiv = null;
    var maxR = Math.min(el.breite, el.hoehe) / 2;
    if (el.eckradius > maxR) el.eckradius = rnd(Math.floor(maxR * 2) / 2);
    if (pk && k !== "tiefe") gleiche(el, pk);   // Tiefe bleibt je Seite einstellbar
  }

  function griffListe() {
    var ul = $("[data-griffliste]"), bad = {};
    fehlerCache.forEach(function (f) { f.ids.forEach(function (i) { bad[i] = 1; }); });
    if (!S.elemente.length) { ul.innerHTML = '<li class="hbk-leer">Noch keine Griffe.</li>'; return; }
    ul.innerHTML = S.elemente.map(function (e) {
      return '<li><button type="button" data-griff="' + e.id + '" class="' + (e.id === sel ? "ist-gewaehlt" : "") + (bad[e.id] ? " ist-fehler" : "") + '"><span class="hbk-griffliste__name">' + esc(e.name) + '</span><span class="hbk-griffliste__mass">' + fmt(e.breite) + " × " + fmt(e.hoehe) + " · T " + fmt(e.tiefe) + "</span></button></li>";
    }).join("");
    $$("[data-griff]", ul).forEach(function (b) { b.addEventListener("click", function () { sel = +b.dataset.griff; renderAll(); }); });
  }

  /* ------------------------------------------------------------ Summe */
  var preisAktuell = 0;
  function renderSumme() {
    var p = Core.preis(CFG, S), setsSumme = 0, ids = Object.keys(sets);
    ids.forEach(function (id) { setsSumme += sets[id].preis; });
    var menge = Math.max(1, Math.min(20, parseInt($("[data-menge-feld]").value, 10) || 1));
    preisAktuell = p.summe;
    var gesamt = p.summe * menge + setsSumme;
    $("[data-preis]").textContent = eur(gesamt);
    $("[data-preis-mobil]").textContent = eur(gesamt);
    $("[data-steuer]").innerHTML = esc(D.steuer) + (D.versand ? ', zzgl. <a href="' + esc(D.versand) + '">Versand</a>' : ", zzgl. Versand");
    var rows = p.zeilen.map(function (z) { return "<tr><td>" + esc(z[0]) + "</td><td>" + eur(z[1]) + "</td></tr>"; });
    rows.push('<tr class="hbk-zwischen"><td>Brett' + (menge > 1 ? " × " + menge : "") + "</td><td>" + eur(p.summe * menge) + "</td></tr>");
    ids.forEach(function (id) { rows.push("<tr><td>" + esc(sets[id].name) + "</td><td>" + eur(sets[id].preis) + "</td></tr>"); });
    $("[data-aufstellung]").innerHTML = rows.join("");
    var kg = Core.gewicht(CFG, S);
    $("[data-fakten]").innerHTML = "<div><dt>Maße</dt><dd>" + fmt(S.brett.laenge_x) + " × " + fmt(S.brett.hoehe_y) + " × " + fmt(S.brett.dicke_z) + " mm</dd></div>" +
      "<div><dt>Gewicht " + infoKnopf("gewicht") + "</dt><dd>ca. " + kg.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " kg</dd></div>" +
      "<div><dt>Griffe</dt><dd>" + S.elemente.length + (S.griffkante ? " + Oberkante" : "") + "</dd></div>";
    var felder = $("[data-feld-sets]"); felder.innerHTML = ids.map(function (id) { return '<input type="hidden" name="hbs_sets[]" value="' + +id + '">'; }).join("");
  }
  function renderStatus() {
    var F = fehlerCache, ok = !F.length, st = $("[data-status]");
    st.className = "hbk-status " + (ok ? "ist-ok" : "ist-fehler");
    st.innerHTML = ok ? '<span class="hbk-punkt"></span>Fräsbar' : '<span class="hbk-punkt"></span>' + F.length + (F.length === 1 ? " Hinweis" : " Hinweise");
    $("[data-status-mobil]").textContent = ok ? "· fräsbar" : "· " + F.length + (F.length === 1 ? " Hinweis" : " Hinweise");
    var box2 = $("[data-fehler]");
    box2.innerHTML = ok ? "" : '<ul class="hbk-fehler">' + F.slice(0, 8).map(function (f) { return "<li>" + esc(f.msg) + (f.ids.length ? ' <button type="button" data-zeige="' + f.ids[0] + '">zeigen</button>' : "") + "</li>"; }).join("") + (F.length > 8 ? "<li>… und " + (F.length - 8) + " weitere</li>" : "") + "</ul>";
    $$("[data-zeige]", box2).forEach(function (b) { b.addEventListener("click", function () { sel = +b.dataset.zeige; zeigeTab("griffe"); renderAll(); svg.scrollIntoView({ behavior: "smooth", block: "center" }); }); });
    var tb = $("[data-tipps]");
    tb.innerHTML = tippCache.length ? '<div class="hbk-tipps"><strong>Gut zu wissen</strong><ul>' + tippCache.map(function (t) { return "<li>" + esc(t.msg) + (t.ids.length ? ' <button type="button" data-zeige="' + t.ids[0] + '">zeigen</button>' : "") + "</li>"; }).join("") + "</ul></div>" : "";
    $$("[data-zeige]", tb).forEach(function (b) { b.addEventListener("click", function () { sel = +b.dataset.zeige; zeigeTab("griffe"); renderAll(); svg.scrollIntoView({ behavior: "smooth", block: "center" }); }); });
    var k = $("[data-kaufen]"); k.disabled = !ok; k.textContent = ok ? (root.classList.contains("ist-ersetzen") ? "Änderung übernehmen" : "In den Warenkorb") : "Bitte Hinweise beheben";
  }

  /* ------------------------------------------------------------ Render */
  var drei = null, dreiLaedt = false;
  function renderAll(opt) {
    opt = opt || {};
    fehlerCache = Core.pruefe(CFG, S);
    tippCache = Core.trainingshinweise(CFG, S);
    zeichne();
    brettUpd.forEach(function (f) { f(); });
    $$('input[name="hbk-holz"]').forEach(function (r) { r.checked = r.value === S.brett.material; });
    var ri = $("[data-randinfo]"), rR = Core.randRadius(CFG);
    if (ri && rR) ri.textContent = "Alle Griffränder fräsen wir mit einem Radius von " + fmt(rR) + " mm rund, sauber und ohne scharfe Kante. Danach wird das Brett geschliffen und mit Hartwachsöl geölt.";
    faseRegler();
    $("[data-brett-info]").textContent = fmt(S.brett.laenge_x) + " × " + fmt(S.brett.hoehe_y) + " × " + fmt(S.brett.dicke_z) + " mm";
    $("[data-griffe-info]").textContent = S.elemente.length + (S.elemente.length === 1 ? " Griff" : " Griffe");
    $$("[data-vorlage]").forEach(function (b) { b.classList.toggle("ist-aktiv", b.dataset.vorlage === vorlageAktiv); });
    if (!opt.schnell) { griffEditor(); griffListe(); }
    else { griffEditor(); }
    renderStatus(); renderSumme();
    var hw = $("[data-spiegelhinweis]"); hw.hidden = spiegel;
    if (!spiegel) { var a = asymmetrisch().length; $("[data-asym]", hw).textContent = a ? a + (a === 1 ? " Griff hat" : " Griffe haben") + " kein gleiches Gegenstück auf der anderen Seite." : "Im Moment ist alles symmetrisch."; }
    $("[data-feld-zustand]").value = JSON.stringify(Core.kompakt(S));
    if (ansicht === "3d" && drei) dreiSpaeter();
    if (D.admin) adminJson();
    speichern();
  }

  /* 3D neu aufbauen, aber hoechstens alle 150 ms (das Ausfraesen der Griffe kostet Rechenzeit) */
  var dreiTimer = null;
  function dreiSpaeter() {
    if (dreiTimer) return;
    dreiTimer = setTimeout(function () { dreiTimer = null; if (drei && ansicht === "3d") drei.aktualisiere(S, CFG); }, 150);
  }

  /* Ansicht 2D/3D */
  function setzeAnsicht(a) {
    ansicht = a;
    $$("[data-ansicht]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.ansicht === a)); });
    svg.toggleAttribute("hidden", a !== "2d"); $("[data-3d]").hidden = a !== "3d";
    if (a === "3d") lade3d();
  }
  $$("[data-ansicht]").forEach(function (b) { b.addEventListener("click", function () { setzeAnsicht(b.dataset.ansicht); }); });
  function lade3d() {
    if (drei) { drei.aktualisiere(S, CFG); return; }
    if (dreiLaedt) return; dreiLaedt = true;
    var host = $("[data-3d]");
    import(D.drei_d).then(function (m) {
      drei = m.erstelle(host, {});
      host.classList.add("ist-bereit");
      drei.aktualisiere(S, CFG);
    }).catch(function () {
      host.querySelector(".hbk-3d__lade").textContent = "Die 3D-Ansicht konnte nicht geladen werden. Die Zeichnung zeigt alle Maße.";
    });
  }
  $("[data-aktion=foto]").addEventListener("click", function () {
    if (!drei) return;
    var a = document.createElement("a"); a.href = drei.foto(); a.download = "mein-hangboard.png"; document.body.appendChild(a); a.click(); a.remove();
  });

  /* Raster */
  $$("[data-raster]").forEach(function (b) {
    b.addEventListener("click", function () { snap = +b.dataset.raster; $$("[data-raster]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); });
  });

  /* Menge */
  var mengeFeld = $("[data-menge-feld]");
  $$("[data-menge]").forEach(function (b) { b.addEventListener("click", function () { mengeFeld.value = Math.max(1, Math.min(20, (parseInt(mengeFeld.value, 10) || 1) + +b.dataset.menge)); renderSumme(); }); });
  mengeFeld.addEventListener("change", renderSumme);

  /* Teilen */
  var toastT;
  function toast(msg) { var t = $("[data-toast]"); t.textContent = msg; t.classList.add("ist-sichtbar"); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove("ist-sichtbar"); }, 3800); }
  function teileLink(url) {
    var fertig = function () { toast("Link kopiert. Damit öffnet sich genau dieses Brett, auch auf einem anderen Gerät."); };
    var zeigen = function () { history.replaceState(null, "", url); toast("Link steht jetzt in der Adresszeile, von dort kopieren."); };
    if (navigator.share && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)) { navigator.share({ title: "Mein Hangboard", text: "Schau dir mein Hangboard an:", url: url }).catch(function () {}); return; }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(fertig, zeigen);
    else zeigen();
  }
  $("[data-aktion=teilen]").addEventListener("click", function () {
    teileLink(location.origin + location.pathname + "#k=" + Core.b64urlEncode(JSON.stringify(Core.kompakt(S))));
  });
  $("[data-aktion=undo]").addEventListener("click", function () { springe(verlauf, zukunft); });
  $("[data-aktion=redo]").addEventListener("click", function () { springe(zukunft, verlauf); });
  $("[data-aktion=zum-kauf]").addEventListener("click", function () { $("[data-summe]").scrollIntoView({ behavior: "smooth", block: "center" }); });

  /* Absenden */
  $("[data-form]").addEventListener("submit", function (e) {
    fehlerCache = Core.pruefe(CFG, S);
    if (fehlerCache.length) { e.preventDefault(); renderStatus(); toast("Bitte zuerst die Hinweise beheben."); return; }
    $("[data-feld-zustand]").value = JSON.stringify(Core.kompakt(S));
    var k = $("[data-kaufen]"); k.disabled = true; k.textContent = "Wird geprüft …";
    if (window.hbsTrack) window.hbsTrack("add_to_cart", { currency: D.waehrung, value: preisAktuell * (parseInt(mengeFeld.value, 10) || 1), items: [{ item_id: D.produkt, item_name: "Hangboard", price: preisAktuell, quantity: parseInt(mengeFeld.value, 10) || 1 }] });
  });

  /* Mobile Leiste nur zeigen, solange die Summe nicht sichtbar ist */
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { es.forEach(function (x) { root.classList.toggle("summe-sichtbar", x.isIntersecting); }); }, { threshold: 0.2 }).observe($("[data-summe]"));
  }

  /* Admin: Fertigungs-JSON sehen (nur für angemeldete Shop-Manager) */
  var adminBox = null;
  function adminJson() {
    if (!adminBox) {
      adminBox = document.createElement("details"); adminBox.className = "hbk-admin";
      adminBox.innerHTML = "<summary>Fertigungs-JSON (nur für Shop-Manager sichtbar)</summary><pre></pre>";
      $("[data-summe]").appendChild(adminBox);
    }
    adminBox.querySelector("pre").textContent = JSON.stringify(Core.bestellung(CFG, S, "HB-ENTWURF"), null, 1);
  }

  /* ------------------------------------------------------------ Info-Symbole */
  var pop = $("[data-infopop]"), popFuer = null;
  function infoZu() { if (!popFuer) return; popFuer.setAttribute("aria-expanded", "false"); pop.hidden = true; popFuer = null; }
  function infoAuf(btn) {
    var t = INFO[btn.dataset.info]; if (!t) return;
    if (popFuer === btn) { infoZu(); return; }
    infoZu(); popFuer = btn; btn.setAttribute("aria-expanded", "true");
    $("[data-infopop-titel]", pop).textContent = t[0]; $("[data-infopop-text]", pop).textContent = t[1];
    pop.hidden = false;
    var r = btn.getBoundingClientRect(), R = root.getBoundingClientRect(), bw = Math.min(320, R.width - 16);
    pop.style.width = bw + "px";
    var left = Math.max(8, Math.min(R.width - bw - 8, r.left - R.left - bw / 2 + r.width / 2));
    pop.style.left = left + "px"; pop.style.top = (r.bottom - R.top + 8) + "px";
  }
  root.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".hbk-info");
    if (b) { e.preventDefault(); e.stopPropagation(); infoAuf(b); return; }
  });
  document.addEventListener("click", function (e) { if (popFuer && !pop.contains(e.target) && !(e.target.closest && e.target.closest(".hbk-info"))) infoZu(); });
  $("[data-infopop-zu]").addEventListener("click", infoZu);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && popFuer) { var b = popFuer; infoZu(); b.focus(); } });
  window.addEventListener("resize", infoZu);

  /* ------------------------------------------------------------ Speichern (in diesem Browser) */
  var MERK = "hbs-gemerkt-v1";
  function gemerkt() { try { var l = JSON.parse(localStorage.getItem(MERK) || "[]"); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function merkeListe(l) { try { localStorage.setItem(MERK, JSON.stringify(l.slice(0, 20))); return true; } catch (e) { return false; } }
  var merkForm = $("[data-merken-form]"), merkName = $("[data-merken-name]");
  function renderGemerkt() {
    var l = gemerkt(), box3 = $("[data-gemerkt]");
    box3.hidden = !l.length;
    $("[data-gemerkt-anzahl]").textContent = "(" + l.length + ")";
    $("[data-gemerkt-liste]").innerHTML = l.map(function (g, i) {
      var d = new Date(g.zeit || Date.now());
      return '<li><span><strong>' + esc(g.name) + "</strong><small>" + d.toLocaleDateString("de-DE") + " · " + fmt(g.k.brett.laenge_x) + " mm · " + esc(g.k.brett.material) + " · " + g.k.elemente.length + ' Griffe</small></span><span class="hbk-gemerkt__aktionen"><button type="button" class="hbk-btn hbk-btn--klein" data-g-laden="' + i + '">Öffnen</button><button type="button" class="hbk-btn hbk-btn--klein" data-g-link="' + i + '">Link</button><button type="button" class="hbk-btn hbk-btn--klein hbk-btn--gefahr" data-g-weg="' + i + '" aria-label="' + esc(g.name) + ' löschen">Löschen</button></span></li>';
    }).join("");
  }
  $("[data-aktion=merken]").addEventListener("click", function () {
    merkForm.hidden = !merkForm.hidden;
    if (!merkForm.hidden) { merkName.value = merkName.value || "Mein Board " + (gemerkt().length + 1); merkName.focus(); merkName.select(); }
  });
  $("[data-merken-abbrechen]").addEventListener("click", function () { merkForm.hidden = true; });
  $("[data-merken-submit]").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = merkName.value.trim().slice(0, 40) || "Mein Board";
    var l = gemerkt().filter(function (g) { return g.name !== name; });
    l.unshift({ name: name, zeit: Date.now(), k: Core.kompakt(S) });
    if (!merkeListe(l)) { toast("Speichern nicht möglich (privater Modus?). Nutze „Link teilen“."); return; }
    merkForm.hidden = true; renderGemerkt(); toast("„" + name + "“ gespeichert. Du findest es oben unter „Meine gespeicherten Boards“.");
  });
  $("[data-gemerkt-liste]").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    var l = gemerkt(), i;
    if (b.dataset.gLaden !== undefined) { i = +b.dataset.gLaden; var st = Core.ausDaten(CFG, l[i].k); if (st) { S = mitIds(st); sel = null; vorlageAktiv = null; renderAll(); merke(); toast("„" + l[i].name + "“ geöffnet."); } }
    else if (b.dataset.gLink !== undefined) { i = +b.dataset.gLink; teileLink(location.origin + location.pathname + "#k=" + Core.b64urlEncode(JSON.stringify(l[i].k))); }
    else if (b.dataset.gWeg !== undefined) { i = +b.dataset.gWeg; var weg = l.splice(i, 1)[0]; merkeListe(l); renderGemerkt(); toast("„" + weg.name + "“ gelöscht."); }
  });

  /* ------------------------------------------------------------ Lieferung */
  function feiertage(jahr) {
    var a = jahr % 19, b = Math.floor(jahr / 100), c = jahr % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    var h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    var monat = Math.floor((h + l - 7 * m + 114) / 31), tag = (h + l - 7 * m + 114) % 31 + 1, ostern = new Date(jahr, monat - 1, tag);
    var rel = function (n) { var x = new Date(ostern); x.setDate(x.getDate() + n); return x; };
    return [new Date(jahr, 0, 1), rel(-2), rel(1), new Date(jahr, 4, 1), rel(39), rel(50), new Date(jahr, 9, 3), new Date(jahr, 11, 25), new Date(jahr, 11, 26)].map(function (x) { return x.toDateString(); });
  }
  function plusWerktage(start, n) {
    var d = new Date(start), ft = {};
    var istFrei = function (x) { var j = x.getFullYear(); if (!ft[j]) ft[j] = feiertage(j); return x.getDay() === 0 || x.getDay() === 6 || ft[j].indexOf(x.toDateString()) >= 0; };
    if (d.getHours() >= 14 || istFrei(d)) { do { d.setDate(d.getDate() + 1); } while (istFrei(d)); }
    while (n > 0) { d.setDate(d.getDate() + 1); if (!istFrei(d)) n--; }
    return d;
  }
  function lieferung() {
    var L = D.lieferung || {}, el = $("[data-versanddatum]");
    if (!(L.max > 0)) { el.textContent = ""; return; }
    var jetzt = new Date(), a = plusWerktage(jetzt, L.min || L.max), b = plusWerktage(jetzt, L.max);
    var f = function (x) { return x.toLocaleDateString("de-DE", { weekday: "short", day: "numeric", month: "numeric" }); };
    el.textContent = "Bei Bestellung heute voraussichtlich versandbereit " + (a.getTime() === b.getTime() ? "am " + f(b) : "zwischen " + f(a) + " und " + f(b));
  }
  $("[data-versand-info]").textContent = D.versand_info || "";

  /* Aus dem Warenkorb zum Ändern geöffnet: beim Absenden das alte Board ersetzen */
  var ersetze = new URLSearchParams(location.search).get("ersetze");
  if (ersetze && /^[a-f0-9]{32}$/.test(ersetze)) {
    var fe = document.createElement("input"); fe.type = "hidden"; fe.name = "hbs_ersetze"; fe.value = ersetze; $("[data-form]").appendChild(fe);
    root.classList.add("ist-ersetzen");
  } else ersetze = null;
  if (ersetze) toast("Du änderst ein Board aus deinem Warenkorb. Mit „Änderung übernehmen“ wird es ersetzt.");
  else if (location.hash.indexOf("k=") >= 0) toast("Geteilte Konfiguration geladen.");
  renderGemerkt();
  lieferung();
  $("[data-lieferzeit]").textContent = D.lieferzeit || "";
  knoepfeVerlauf();
  if (!(CFG.maschine.spannzone_unten_y > 0)) $$("[data-legende-zone]").forEach(function (x) { x.hidden = true; });
  setzeSpiegel(spiegel, true);
  renderAll();
  if (window.matchMedia && window.matchMedia("(min-width: 1100px)").matches && new URLSearchParams(location.search).get("ansicht") === "3d") setzeAnsicht("3d");
  window.__hbk = { drei: function () { return drei; }, zustand: function () { return S; }, setze: function (st) { S = mitIds(Core.ausDaten(CFG, st)); sel = null; renderAll(); merke(); }, ansicht: setzeAnsicht, pruefe: function () { return Core.pruefe(CFG, S); }, spiegel: setzeSpiegel };
})();
