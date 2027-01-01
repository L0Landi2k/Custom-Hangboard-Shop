/*
 * 3D-Ansicht fuer den Hangboard-Konfigurator (wird erst beim Klick auf "3D-Ansicht" geladen).
 * Bauen: cd tools/konfigurator-3d && npm install && npm run build
 *
 * Koordinaten wie die Maschine: X = Laenge, Y = Hoehe (Y0 = Unterkante), Z = Dicke (Sichtseite vorn bei Z = DZ).
 */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, PlaneGeometry, BufferGeometry, Float32BufferAttribute,
  MeshPhysicalMaterial, ShadowMaterial, DirectionalLight, HemisphereLight, CanvasTexture, RepeatWrapping, SRGBColorSpace,
  NoColorSpace, ACESFilmicToneMapping, PCFSoftShadowMap, PMREMGenerator, Color, Vector2, Vector3, ShapeUtils
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Brush, Evaluator, SUBTRACTION } from "three-bvh-csg";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/*
 * Holztextur fuer Leimholz: 4 verleimte Lamellen je Kachel (Kachel = 700 x 175 mm), jede mit eigenem Farbton
 * und eigener Maserung, feine Leimfugen dazwischen. Rueckgabe: { farbe, relief } (Farbbild + Reliefkarte).
 */
export function holzTextur(farbe) {
  const W = 2048, H = 512;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const r = document.createElement("canvas"); r.width = W; r.height = H;
  const x = c.getContext("2d"), y = r.getContext("2d");
  const basis = new Color(farbe);
  let seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  y.fillStyle = "#808080"; y.fillRect(0, 0, W, H);
  const lamellen = 4, hL = H / lamellen;
  for (let l = 0; l < lamellen; l++) {
    const y0 = l * hL;
    const ton = basis.clone().offsetHSL((rand() - 0.5) * 0.016, (rand() - 0.5) * 0.08 + 0.03, (rand() - 0.5) * 0.09 - 0.02);
    x.fillStyle = "#" + ton.getHexString(); x.fillRect(0, y0, W, hL);
    // weiche Farbwolken laengs
    for (let i = 0; i < 7; i++) {
      const yy = y0 + rand() * hL, h = 8 + rand() * 30;
      const g = x.createLinearGradient(0, yy, 0, yy + h);
      const a = 0.04 + rand() * 0.07;
      g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.5, rand() < 0.55 ? `rgba(110,62,22,${a})` : `rgba(255,244,222,${a})`); g.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = g; x.fillRect(0, yy, W, h);
    }
    // Jahresringe: lange, leicht wellige Linien, gelegentlich "Flammen"
    const linien = 10 + Math.floor(rand() * 10);
    for (let i = 0; i < linien; i++) {
      const yy = y0 + 2 + rand() * (hL - 4), amp = 0.8 + rand() * 4, f = 0.001 + rand() * 0.004, ph = rand() * 6;
      const flamme = rand() < 0.18, fx = rand() * W, fb = 120 + rand() * 300, fh = 6 + rand() * 14;
      const a = 0.035 + rand() * 0.09, w = 0.8 + rand() * 2.2;
      const pfad = (ctx) => {
        ctx.beginPath();
        for (let px = 0; px <= W; px += 6) {
          let py = yy + Math.sin(px * f + ph) * amp + Math.sin(px * f * 3.7 + ph * 2) * amp * 0.2;
          if (flamme) { const d = (px - fx) / fb; py -= Math.exp(-d * d * 4) * fh; }
          py = Math.max(y0 + 1, Math.min(y0 + hL - 1, py));
          px ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
      };
      x.strokeStyle = `rgba(${86 + rand() * 40},${48 + rand() * 25},${18 + rand() * 15},${a})`; x.lineWidth = w; pfad(x); x.stroke();
      y.strokeStyle = `rgba(0,0,0,${a * 0.9})`; y.lineWidth = w * 1.4; pfad(y); y.stroke();
    }
    // Poren / Markstrahlen (Buche: kurze dunkle Striche)
    for (let i = 0; i < 1400; i++) {
      const px = rand() * W, py = y0 + rand() * hL, len = 2 + rand() * 7;
      x.fillStyle = `rgba(120,62,30,${0.05 + rand() * 0.12})`; x.fillRect(px, py, len * 0.6, 1.4);
      y.fillStyle = "rgba(0,0,0,0.25)"; y.fillRect(px, py, len, 1);
    }
    // Leimfuge
    x.fillStyle = "rgba(60,36,16,0.22)"; x.fillRect(0, y0, W, 1.2);
    y.fillStyle = "rgba(0,0,0,0.5)"; y.fillRect(0, y0, W, 1.5);
  }
  const mach = (cv, farbig) => {
    const t = new CanvasTexture(cv);
    t.wrapS = t.wrapT = RepeatWrapping;
    t.repeat.set(1 / 700, 1 / 175);
    t.colorSpace = farbig ? SRGBColorSpace : NoColorSpace;
    t.anisotropy = 8;
    return t;
  };
  const farbeT = mach(c, true);
  farbeT.relief = mach(r, false);
  return farbeT;
}

/* Abgerundetes Rechteck (um e vergroessert) als Punktliste gegen den Uhrzeigersinn, feste Punktzahl. */
function ringPunkte(x0, y0, x1, y1, r, e, seg) {
  const R = r + e, X0 = x0 - e, Y0 = y0 - e, X1 = x1 + e, Y1 = y1 + e, p = [];
  const ecken = [[X1 - R, Y0 + R, -Math.PI / 2], [X1 - R, Y1 - R, 0], [X0 + R, Y1 - R, Math.PI / 2], [X0 + R, Y0 + R, Math.PI]];
  for (const [cx, cy, a0] of ecken) for (let i = 0; i <= seg; i++) { const a = a0 + (i / seg) * Math.PI / 2; p.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]); }
  return p;
}

/*
 * Fraeskoerper fuer eine Tasche: gerade Wand bis kurz unter die Oberflaeche, dann eine Abrundung (Radius rl)
 * nach aussen, damit die Griffkante gerundet ist wie bei echten Holzboards. Geschlossenes Netz, glatte Normalen.
 */
export function taschenKoerper(x0, y0, x1, y1, r, zBoden, zOben, rl, tanSloper = 0) {
  const seg = 6, schritte = 7, ringe = [];
  ringe.push([zBoden, 0], [zOben - rl, 0]);
  for (let i = 1; i <= schritte; i++) { const t = (i / schritte) * Math.PI / 2; ringe.push([zOben - rl + Math.sin(t) * rl, rl - Math.cos(t) * rl]); }
  ringe.push([zOben + 4, rl]);
  // Sloper: die untere Wand faellt nach vorne ab (je tiefer, desto hoeher liegt sie)
  const ring = (z, e) => {
    const yu = y0 + Math.max(0, zOben - z) * tanSloper;
    const rr = Math.max(0.3, Math.min(r, (y1 - yu) / 2 - 0.01));
    return ringPunkte(x0, yu, x1, y1, rr, e, seg);
  };
  const pos = [], idx = [];
  const n = 4 * (seg + 1);
  ringe.forEach(([z, e]) => ring(z, e).forEach(([px, py]) => pos.push(px, py, z)));
  for (let k = 0; k < ringe.length - 1; k++) for (let j = 0; j < n; j++) {
    const a = k * n + j, b = k * n + ((j + 1) % n), c = (k + 1) * n + ((j + 1) % n), d = (k + 1) * n + j;
    idx.push(a, b, c, a, c, d);
  }
  const deckel = (k, oben) => {
    const basis = pos.length / 3, pts = ring(ringe[k][0], ringe[k][1]);
    pts.forEach(([px, py]) => pos.push(px, py, ringe[k][0]));
    ShapeUtils.triangulateShape(pts.map(([a, b]) => new Vector2(a, b)), []).forEach(([a, b, c]) => {
      const ccw = (pts[b][0] - pts[a][0]) * (pts[c][1] - pts[a][1]) - (pts[b][1] - pts[a][1]) * (pts[c][0] - pts[a][0]) > 0;
      ccw === oben ? idx.push(basis + a, basis + b, basis + c) : idx.push(basis + a, basis + c, basis + b);
    });
  };
  deckel(0, false); deckel(ringe.length - 1, true);
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/* Fraeskoerper fuer die obere Griffkante: alles ausserhalb eines Viertelkreises (Radius R) an der Kante oben vorn.
   Mit fase = {tiefe, tan}: stattdessen eine Schraege, die vorne um tiefe*tan tiefer liegt (V-Fraeser). */
export function kantenKoerper(DX, DY, DZ, R, fase) {
  let P, bogen = !fase;
  if (fase) {
    const a = fase.tiefe * fase.tan;
    P = [[DZ + 5, DY - a], [DZ + 5, DY + 5], [DZ - fase.tiefe, DY + 5], [DZ - fase.tiefe, DY], [DZ, DY - a]];
  } else {
    const prof = [[DZ + 5, DY - R], [DZ + 5, DY + 5], [DZ - R, DY + 5]];
    const arc = [];
    for (let i = 0; i <= 24; i++) { const t = Math.PI / 2 - (i / 24) * Math.PI / 2; arc.push([DZ - R + Math.cos(t) * R, DY - R + Math.sin(t) * R]); }
    P = prof.concat(arc); // geschlossen, zurueck zu (DZ+5, DY-R) ueber (DZ, DY-R)
  }
  const xs = [-10, DX + 10], pos = [], nor = [], idx = [];
  const n = P.length;
  // Mantel: je Kante eigene Vertices, Bogen mit Normalen zum Kreismittelpunkt
  for (let j = 0; j < n; j++) {
    const [z0, y0] = P[j], [z1, y1] = P[(j + 1) % n];
    const istBogen = bogen && j >= 3 && j < n - 1;
    const nz = y1 - y0, ny = -(z1 - z0); // Aussennormale fuer Umlauf im Uhrzeigersinn in (z,y)
    const l = Math.hypot(nz, ny) || 1;
    const nPkt = (z, yy) => istBogen ? (() => { const a = DZ - R - z, b = DY - R - yy, m = Math.hypot(a, b) || 1; return [0, b / m, a / m]; })() : [0, ny / l, nz / l];
    const base = pos.length / 3;
    for (const xx of xs) for (const [z, yy] of [[z0, y0], [z1, y1]]) { pos.push(xx, yy, z); nor.push(...nPkt(z, yy)); }
    idx.push(base, base + 3, base + 1, base, base + 2, base + 3);
  }
  // Stirnseiten
  [0, 1].forEach((s) => {
    const base = pos.length / 3;
    P.forEach(([z, yy]) => { pos.push(xs[s], yy, z); nor.push(s ? 1 : -1, 0, 0); });
    ShapeUtils.triangulateShape(P.map(([z, yy]) => new Vector2(z, yy)), []).forEach(([a, b, c]) => {
      // gegen den Uhrzeigersinn in (z,y) zeigt nach -x
      const ccw = (P[b][0] - P[a][0]) * (P[c][1] - P[a][1]) - (P[b][1] - P[a][1]) * (P[c][0] - P[a][0]) > 0;
      ccw !== !!s ? idx.push(base + a, base + b, base + c) : idx.push(base + a, base + c, base + b);
    });
  });
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

/* UV-Koordinaten in mm (Projektion je nach Flaechenrichtung) und dunklere Taschen (Umgebungsverdeckung). */
function uvUndSchatten(g, DZ, taschen) {
  const p = g.attributes.position, nrm = g.attributes.normal, uv = [], col = [];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), nx = Math.abs(nrm.getX(i)), ny = Math.abs(nrm.getY(i)), nz = Math.abs(nrm.getZ(i));
    if (nz >= nx && nz >= ny) uv.push(x, y);
    else if (ny >= nx) uv.push(x, 37 + z * 0.9);
    else uv.push(z * 2.2 + 300, y);
    let f = 1;
    const tiefe = DZ - z;
    if (tiefe > 0.6 && taschen.some((t) => x > t[0] - 1 && x < t[2] + 1 && y > t[1] - 1 && y < t[3] + 1)) f = Math.max(0.52, 1 - tiefe * 0.022);
    col.push(f, f * 0.985, f * 0.97);
  }
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setAttribute("color", new Float32BufferAttribute(col, 3));
}

const box = (el) => [el.x - el.breite / 2, el.y - el.hoehe / 2, el.x + el.breite / 2, el.y + el.hoehe / 2];

export function erstelle(host) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const camera = new PerspectiveCamera(28, 16 / 9, 5, 20000);
  scene.add(new HemisphereLight(0xfff6ea, 0x6b5a48, 0.55));
  const sonne = new DirectionalLight(0xfff1de, 2.1);
  sonne.position.set(-600, 1100, 1300);
  sonne.castShadow = true;
  sonne.shadow.mapSize.set(2048, 2048);
  sonne.shadow.radius = 6;
  sonne.shadow.bias = -0.0004;
  scene.add(sonne);
  scene.add(sonne.target);

  // Wand hinter dem Brett, nimmt nur den Schatten auf
  const wand = new Mesh(new PlaneGeometry(6000, 3000), new ShadowMaterial({ opacity: 0.16 }));
  wand.receiveShadow = true;
  scene.add(wand);

  const gruppe = new Group();
  scene.add(gruppe);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minPolarAngle = 0.35;
  controls.maxPolarAngle = Math.PI - 0.35;
  controls.minAzimuthAngle = -1.25;
  controls.maxAzimuthAngle = 1.25;
  controls.enablePan = false;

  let texturen = {}, mats = {}, groesse = 600, ersteKamera = true, laeuft = false;

  function material(farbe) {
    if (!mats[farbe]) {
      const tex = texturen[farbe] || (texturen[farbe] = holzTextur(farbe));
      mats[farbe] = new MeshPhysicalMaterial({
        map: tex, bumpMap: tex.relief, bumpScale: 0.3, vertexColors: true, color: new Color(1, 0.9, 0.8),
        roughness: 0.6, metalness: 0, clearcoat: 0.15, clearcoatRoughness: 0.6, envMapIntensity: 0.6
      });
    }
    return mats[farbe];
  }

  function render() { renderer.render(scene, camera); }
  function schleife() {
    const bewegt = controls.update();
    render();
    if (bewegt || laeuft) requestAnimationFrame(schleife); else laeuftLoop = false;
  }
  let laeuftLoop = false;
  function anstossen() { if (!laeuftLoop) { laeuftLoop = true; requestAnimationFrame(schleife); } }
  controls.addEventListener("start", () => { laeuft = true; anstossen(); });
  controls.addEventListener("end", () => { laeuft = false; anstossen(); });
  controls.addEventListener("change", anstossen);

  function groesseAnpassen() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    anstossen();
  }
  if (window.ResizeObserver) new ResizeObserver(groesseAnpassen).observe(host);

  function aktualisiere(S, CFG) {
    while (gruppe.children.length) { const c = gruppe.children.pop(); c.geometry.dispose(); }
    const b = S.brett, DX = b.laenge_x, DY = b.hoehe_y, DZ = b.dicke_z;
    const kwNr = S.kante && CFG.werkzeuge[S.kante] && /^(radius|v)$/.test(CFG.werkzeuge[S.kante].typ) ? S.kante : CFG.griffkante_werkzeug;
    const kw = CFG.werkzeuge[kwNr], tanG = (g) => Math.tan(g * (Math.PI / 180));
    const fase = kw.typ === "v" ? { tiefe: Math.min(S.fase_tiefe || 15, DZ - 1), tan: tanG(kw.winkel / 2) } : null;
    const R = fase ? fase.tiefe * fase.tan : kw.radius, gkAn = S.griffkante && (fase ? fase.tiefe < DZ : R < DZ);
    const oben = gkAn ? DY - R : DY;
    const ok = [];
    for (const el of S.elemente) {
      const q = box(el);
      if (q[0] < 0.5 || q[2] > DX - 0.5 || q[1] < 0.5 || q[3] > oben - 0.5) continue;
      if (ok.some((o) => { const c = box(o); return Math.max(c[0] - q[2], q[0] - c[2], c[1] - q[3], q[1] - c[3]) < 0.5; })) continue;
      ok.push(el);
    }
    // Rohling mit leicht gerundeten Kanten (geschliffen), dann Griffkante und Taschen herausfraesen.
    const roh = new RoundedBoxGeometry(DX, DY, DZ, 4, Math.min(3, DZ / 4));
    roh.translate(DX / 2, DY / 2, DZ / 2);
    roh.deleteAttribute("uv");
    const ev = new Evaluator();
    ev.attributes = ["position", "normal"];
    ev.useGroups = false;
    let koerper = new Brush(roh);
    koerper.updateMatrixWorld();
    if (gkAn) {
      const k = new Brush(kantenKoerper(DX, DY, DZ, R, fase)); k.updateMatrixWorld();
      koerper = ev.evaluate(koerper, k, SUBTRACTION);
    }
    const taschen = [];
    for (const el of ok) {
      const [x0, y0, x1, y1] = box(el), r = Math.max(0.5, Math.min(el.eckradius, (x1 - x0) / 2 - 0.01, (y1 - y0) / 2 - 0.01));
      const tiefe = Math.min(el.tiefe, DZ - 1);
      // Kantenrundung der Griffe = Radius des Abrundfraesers (standard.taschenrand), sonst nur leicht gebrochen
      const rw = CFG.werkzeuge[CFG.taschenrand_werkzeug], rRand = rw && rw.typ === "radius" ? rw.radius : 0.5;
      const rl = Math.max(0.5, Math.min(rRand, tiefe - 0.5, (x1 - x0) / 2 - 0.5, (y1 - y0) / 2 - 0.5));
      taschen.push([x0, y0, x1, y1]);
      const ts = el.sloper > 0 && el.sloper < 60 ? tanG(el.sloper) : 0;
      const t = new Brush(taschenKoerper(x0, y0, x1, y1, r, DZ - tiefe, DZ, rl, ts)); t.updateMatrixWorld();
      koerper = ev.evaluate(koerper, t, SUBTRACTION);
    }
    const geo = koerper.geometry;
    uvUndSchatten(geo, DZ, taschen);
    const m = (CFG.materialien || []).filter((x) => x.name === b.material)[0];
    const brett = new Mesh(geo, material(m ? m.farbe : "#d9b68a"));
    brett.castShadow = true; brett.receiveShadow = true;
    gruppe.add(brett);
    gruppe.position.set(-DX / 2, -DY / 2, -DZ / 2);
    wand.position.set(0, 0, -DZ / 2 - 0.5);
    sonne.target.position.set(0, 0, 0);
    const d = Math.max(DX, DY * 2.4);
    sonne.shadow.camera.left = -d; sonne.shadow.camera.right = d; sonne.shadow.camera.top = d; sonne.shadow.camera.bottom = -d;
    sonne.shadow.camera.near = 10; sonne.shadow.camera.far = 5000; sonne.shadow.camera.updateProjectionMatrix();
    const neu = Math.abs(d - groesse) / groesse > 0.15;
    groesse = d;
    if (ersteKamera || neu) {
      const dist = d * 1.55;
      camera.position.copy(new Vector3(-0.32, 0.26, 1).normalize().multiplyScalar(dist));
      controls.target.set(0, 0, 0);
      controls.minDistance = d * 0.5;
      controls.maxDistance = d * 3.2;
      ersteKamera = false;
    }
    groesseAnpassen();
    anstossen();
  }

  function foto() {
    render();
    return renderer.domElement.toDataURL("image/png");
  }

  return { aktualisiere, foto, renderer, camera, controls, render: () => { controls.update(); render(); } };
}
