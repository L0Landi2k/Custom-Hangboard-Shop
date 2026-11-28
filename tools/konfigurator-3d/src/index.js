/*
 * 3D-Ansicht fuer den Hangboard-Konfigurator (wird erst beim Klick auf "3D-Ansicht" geladen).
 * Bauen: cd tools/konfigurator-3d && npm install && npm run build
 *
 * Koordinaten wie die Maschine: X = Laenge, Y = Hoehe (Y0 = Unterkante), Z = Dicke (Sichtseite vorn bei Z = DZ).
 */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, Shape, Path, ExtrudeGeometry, BoxGeometry, PlaneGeometry,
  MeshStandardMaterial, ShadowMaterial, DirectionalLight, HemisphereLight, CanvasTexture, RepeatWrapping, SRGBColorSpace,
  ACESFilmicToneMapping, PCFSoftShadowMap, PMREMGenerator, Color, Matrix4, Vector3
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export function holzTextur(farbe) {
  const c = document.createElement("canvas");
  c.width = 2048; c.height = 512;
  const x = c.getContext("2d");
  const basis = new Color(farbe);
  x.fillStyle = "#" + basis.getHexString();
  x.fillRect(0, 0, c.width, c.height);
  let seed = 11;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  // Breite, weiche Farbbaender
  for (let i = 0; i < 18; i++) {
    const y0 = rand() * 512, h = 20 + rand() * 80;
    const g = x.createLinearGradient(0, y0, 0, y0 + h);
    const a = 0.04 + rand() * 0.06;
    g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.5, `rgba(${rand() < 0.5 ? "90,55,20" : "255,240,215"},${a})`); g.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = g; x.fillRect(0, y0, 2048, h);
  }
  // Feine Maserlinien
  for (let i = 0; i < 160; i++) {
    const y0 = rand() * 512, amp = 1.5 + rand() * 7, f = 0.0015 + rand() * 0.006, ph = rand() * 6;
    x.strokeStyle = `rgba(${70 + rand() * 50},${40 + rand() * 30},${15 + rand() * 20},${0.05 + rand() * 0.16})`;
    x.lineWidth = 0.5 + rand() * 1.8;
    x.beginPath();
    for (let px = 0; px <= 2048; px += 8) {
      const py = y0 + Math.sin(px * f + ph) * amp + Math.sin(px * f * 3.1 + ph * 2) * amp * 0.25;
      px ? x.lineTo(px, py) : x.moveTo(px, py);
    }
    x.stroke();
  }
  // Poren
  for (let i = 0; i < 2600; i++) {
    x.fillStyle = `rgba(60,35,15,${0.05 + rand() * 0.12})`;
    x.fillRect(rand() * 2048, rand() * 512, 2 + rand() * 6, 0.8);
  }
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(1 / 700, 1 / 175);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function rrShape(s, x0, y0, x1, y1, r) {
  s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.absarc(x1 - r, y0 + r, r, -Math.PI / 2, 0, false);
  s.lineTo(x1, y1 - r); s.absarc(x1 - r, y1 - r, r, 0, Math.PI / 2, false);
  s.lineTo(x0 + r, y1); s.absarc(x0 + r, y1 - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(x0, y0 + r); s.absarc(x0 + r, y0 + r, r, Math.PI, Math.PI * 1.5, false);
  return s;
}
const box = (el) => [el.x - el.breite / 2, el.y - el.hoehe / 2, el.x + el.breite / 2, el.y + el.hoehe / 2];

export function erstelle(host) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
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
      mats[farbe] = {
        flaeche: new MeshStandardMaterial({ map: tex, roughness: 0.62, metalness: 0, envMapIntensity: 0.7 }),
        boden: new MeshStandardMaterial({ map: tex, roughness: 0.8, metalness: 0, color: 0xd2bfa4 })
      };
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
    const R = CFG.werkzeuge[CFG.griffkante_werkzeug].radius, gkAn = S.griffkante && R < DZ;
    const oben = gkAn ? DY - R : DY;
    const m = (CFG.materialien || []).filter((x) => x.name === b.material)[0];
    const { flaeche, boden } = material(m ? m.farbe : "#d9b68a");

    const ok = [];
    for (const el of S.elemente) {
      const a = box(el);
      if (a[0] < 0.5 || a[2] > DX - 0.5 || a[1] < 0.5 || a[3] > oben - 0.5) continue;
      if (ok.some((o) => { const c = box(o); return Math.max(c[0] - a[2], a[0] - c[2], c[1] - a[3], a[1] - c[3]) < 0.5; })) continue;
      ok.push(el);
    }
    const umriss = new Shape();
    umriss.moveTo(0, 0); umriss.lineTo(DX, 0); umriss.lineTo(DX, oben); umriss.lineTo(0, oben); umriss.lineTo(0, 0);
    const mesh = (geo, mat) => { const x = new Mesh(geo, mat); x.castShadow = true; x.receiveShadow = true; gruppe.add(x); return x; };
    for (const el of ok) {
      const [x0, y0, x1, y1] = box(el), r = Math.max(0.2, Math.min(el.eckradius, (x1 - x0) / 2 - 0.01, (y1 - y0) / 2 - 0.01));
      umriss.holes.push(rrShape(new Path(), x0, y0, x1, y1, r));
      const tiefe = Math.min(el.tiefe, DZ - 1);
      mesh(new ExtrudeGeometry(rrShape(new Shape(), x0, y0, x1, y1, r), { depth: DZ - tiefe, bevelEnabled: false, curveSegments: 12 }), boden);
    }
    mesh(new ExtrudeGeometry(umriss, { depth: DZ, bevelEnabled: false, curveSegments: 12 }), flaeche);
    if (gkAn) {
      const leiste = new BoxGeometry(DX, R, DZ - R);
      leiste.translate(DX / 2, DY - R / 2, (DZ - R) / 2);
      mesh(leiste, flaeche);
      const q = new Shape();
      q.moveTo(0, 0); q.lineTo(R, 0); q.absarc(0, 0, R, 0, Math.PI / 2, false); q.lineTo(0, 0);
      const qg = new ExtrudeGeometry(q, { depth: DX, bevelEnabled: false, curveSegments: 28 });
      qg.applyMatrix4(new Matrix4().set(0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1));
      qg.translate(0, DY - R, DZ - R);
      mesh(qg, flaeche);
    }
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
