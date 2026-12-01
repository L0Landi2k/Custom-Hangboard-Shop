"""
Fotorealistisches Produktbild eines Hangboards mit Blender/Cycles (kostenlos, ohne Fremdbilder).

    uv venv --python 3.13 .venv && uv pip install --python .venv/bin/python bpy==5.2.5
    .venv/bin/python tools/foto/render_foto.py --vorlage classic --aus hero-foto.png

Das Brett wird aus denselben Maßen gebaut wie im Konfigurator (config/vorlagen.json):
Rohling mit geschliffenen Kanten, Oberkante R10, Taschen mit gerundeter Lippe.
Holz, Leimfugen, Öl-Finish, Wand, Licht und Tiefenschärfe sind prozedural.
"""
import argparse, json, math, os, sys
import bpy, bmesh
import numpy as np
from mathutils import Vector

HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
import holztextur, tempfile
TMP = tempfile.mkdtemp(prefix="hbfoto")
REPO = os.path.normpath(os.path.join(HIER, "..", ".."))

ap = argparse.ArgumentParser()
ap.add_argument("--vorlage", default="classic")
ap.add_argument("--aus", default=os.path.join(HIER, "out", "hero-foto.png"))
ap.add_argument("--breite", type=int, default=1600)
ap.add_argument("--hoehe", type=int, default=1100)
ap.add_argument("--samples", type=int, default=160)
ap.add_argument("--holz", default=None, help="Buche, Esche oder Ahorn (Standard: aus der Vorlage)")
ap.add_argument("--kamera", default="schraeg", choices=["schraeg", "nah", "frontal"])
ap.add_argument("--szene", default="hell", choices=["hell", "dunkel"], help="hell: weiß gestrichene Wand (Produktfoto), dunkel: Putzwand")
ap.add_argument("--schrauben", action="store_true", help="Montageschrauben zeigen (Standard: aus)")
args = ap.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:])

vorlagen = json.load(open(os.path.join(REPO, "wp-content/plugins/hangboard-shop/config/vorlagen.json"), encoding="utf-8"))
V = next(v for v in vorlagen if v["key"] == args.vorlage)["zustand"]
B = V["brett"]
DX, DY, DZ = B["laenge_x"], B["hoehe_y"], B["dicke_z"]
HOLZ = args.holz or B["material"]
R_KANTE = 10.0

# ------------------------------------------------------------------ Szene leeren
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def neues_objekt(name, mesh):
    o = bpy.data.objects.new(name, mesh)
    sc.collection.objects.link(o)
    return o

# ------------------------------------------------------------------ Rohling (mm, x=Länge, y=Höhe, z=Dicke, Front bei z=DZ)
bm = bmesh.new()
bmesh.ops.create_cube(bm, size=1.0)
for v in bm.verts:
    v.co = Vector(((v.co.x + 0.5) * DX, (v.co.y + 0.5) * DY, (v.co.z + 0.5) * DZ))
bm.edges.ensure_lookup_table()
if V.get("griffkante", True):
    kante = [e for e in bm.edges if all(abs(v.co.y - DY) < 1e-6 and abs(v.co.z - DZ) < 1e-6 for v in e.verts)]
    bmesh.ops.bevel(bm, geom=kante, offset=R_KANTE, offset_type="OFFSET", segments=20, profile=0.5, affect="EDGES", clamp_overlap=True)
me = bpy.data.meshes.new("Brett")
bm.to_mesh(me); bm.free()
brett = neues_objekt("Brett", me)
bev = brett.modifiers.new("Kanten", "BEVEL")
bev.width = 2.5; bev.segments = 4; bev.limit_method = "ANGLE"; bev.angle_limit = math.radians(35)
bpy.context.view_layer.objects.active = brett
bpy.ops.object.modifier_apply(modifier="Kanten")

# ------------------------------------------------------------------ Taschen-Fräskörper
def ring(x0, y0, x1, y1, r, e, seg=8):
    R = r + e; X0, Y0, X1, Y1 = x0 - e, y0 - e, x1 + e, y1 + e
    pts = []
    for cx, cy, a0 in ((X1 - R, Y0 + R, -math.pi / 2), (X1 - R, Y1 - R, 0), (X0 + R, Y1 - R, math.pi / 2), (X0 + R, Y0 + R, math.pi)):
        for i in range(seg + 1):
            a = a0 + i / seg * math.pi / 2
            pts.append((cx + math.cos(a) * R, cy + math.sin(a) * R))
    return pts

def tasche(el):
    x0, y0 = el["x"] - el["breite"] / 2, el["y"] - el["hoehe"] / 2
    x1, y1 = el["x"] + el["breite"] / 2, el["y"] + el["hoehe"] / 2
    r = max(0.5, min(el["eckradius"], (x1 - x0) / 2 - 0.01, (y1 - y0) / 2 - 0.01))
    tiefe = min(el["tiefe"], DZ - 1)
    rl = max(0.5, min(5.0, tiefe - 2, (x1 - x0) / 4, (y1 - y0) / 4))
    ts = math.tan(math.radians(el.get("sloper", 0) or 0))   # Sloper: untere Wand faellt nach vorne ab
    if ts:
        rl = min(rl, 2.0)
    ringe = [(DZ - tiefe, 0.0), (DZ - rl, 0.0)]
    for i in range(1, 9):
        t = i / 8 * math.pi / 2
        ringe.append((DZ - rl + math.sin(t) * rl, rl - math.cos(t) * rl))
    ringe.append((DZ + 5, rl))
    verts, faces = [], []
    n = None
    for z, e in ringe:
        yu = y0 + max(0.0, DZ - z) * ts
        p = ring(x0, yu, x1, y1, max(0.3, min(r, (y1 - yu) / 2 - 0.01)), e); n = len(p)
        verts += [(px, py, z) for px, py in p]
    for k in range(len(ringe) - 1):
        for j in range(n):
            a, b = k * n + j, k * n + (j + 1) % n
            faces.append((a, b, b + n, a + n))
    faces.append(tuple(reversed(range(n))))
    faces.append(tuple(range((len(ringe) - 1) * n, len(ringe) * n)))
    m = bpy.data.meshes.new("Tasche"); m.from_pydata(verts, [], faces); m.update()
    for p in m.polygons: p.use_smooth = True
    return neues_objekt("Tasche", m)

for el in V["elemente"]:
    t = tasche(el)
    mod = brett.modifiers.new("Fraesen", "BOOLEAN")
    mod.operation = "DIFFERENCE"; mod.solver = "EXACT"; mod.object = t
    bpy.ops.object.modifier_apply(modifier=mod.name)
    bpy.data.objects.remove(t, do_unlink=True)

for p in brett.data.polygons: p.use_smooth = True
ws = brett.modifiers.new("Glatt", "WEIGHTED_NORMAL"); ws.keep_sharp = True
try:
    brett.data.set_sharp_from_angle(angle=math.radians(40))
except Exception:
    pass

# in Weltkoordinaten (Meter, Z oben, Front zeigt nach -Y), 1,5 m über Boden an der Wand
brett.scale = (0.001, 0.001, 0.001)
brett.rotation_euler = (math.radians(90), 0, 0)
H0 = 1.5
brett.location = (-DX / 2000, -0.003, H0)

# ------------------------------------------------------------------ Holz (prozedural)
def bild(name, arr):
    """numpy -> 16-Bit-PNG (Farbe in sRGB kodiert, Höhe als Non-Color) -> Blender-Bild."""
    h, w = arr.shape[:2]
    farbig = arr.ndim == 3
    if farbig:
        arr = np.where(arr <= 0.0031308, arr * 12.92, 1.055 * np.power(arr, 1 / 2.4) - 0.055)
    img = bpy.data.images.new(name, w, h, alpha=False, float_buffer=False)
    rgba = np.ones((h, w, 4), np.float32)
    if farbig:
        rgba[..., :3] = arr
    else:
        rgba[..., 0] = rgba[..., 1] = rgba[..., 2] = arr / max(1e-6, float(arr.max()))
    img.pixels.foreach_set(rgba.ravel())
    pfad = os.path.join(TMP, name + ".png")
    img.filepath_raw = pfad; img.file_format = "PNG"; img.save()
    bpy.data.images.remove(img)
    img = bpy.data.images.load(pfad)
    img.colorspace_settings.name = "sRGB" if farbig else "Non-Color"
    return img

def holz_material():
    TL, TH = DX + 40, DY + 40          # Texturfläche in mm
    farbe, hoehe = holztextur.erzeuge(TL, TH, px_mm=6, holz=HOLZ)
    m = bpy.data.materials.new("Holz"); m.use_nodes = True
    nt = m.node_tree; N = nt.nodes; L = nt.links
    bsdf = N["Principled BSDF"]
    tc = N.new("ShaderNodeTexCoord")
    mp = N.new("ShaderNodeMapping"); mp.inputs["Location"].default_value = (20 / TL, 20 / TH, 0.3)
    mp.inputs["Scale"].default_value = (1 / TL, 1 / TH, 1 / TH)
    L.new(tc.outputs["Object"], mp.inputs[0])
    tf = N.new("ShaderNodeTexImage"); tf.image = bild("HolzFarbe", farbe); tf.interpolation = "Cubic"
    th = N.new("ShaderNodeTexImage"); th.image = bild("HolzHoehe", hoehe); 
    L.new(mp.outputs[0], tf.inputs[0]); L.new(mp.outputs[0], th.inputs[0])
    oel = N.new("ShaderNodeMixRGB"); oel.blend_type = "MULTIPLY"; oel.inputs[0].default_value = 1.0
    oel.inputs[2].default_value = (0.93, 0.82, 0.62, 1)   # Hartwachsöl: etwas dunkler und wärmer
    L.new(tf.outputs["Color"], oel.inputs[1]); L.new(oel.outputs[0], bsdf.inputs["Base Color"])
    rg = N.new("ShaderNodeMapRange"); rg.inputs[1].default_value = 0; rg.inputs[2].default_value = 1.2
    rg.inputs[3].default_value = 0.46; rg.inputs[4].default_value = 0.62
    L.new(th.outputs["Color"], rg.inputs[0]); L.new(rg.outputs[0], bsdf.inputs["Roughness"])
    bsdf.inputs["Coat Weight"].default_value = 0.12; bsdf.inputs["Coat Roughness"].default_value = 0.35
    bump = N.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.18; bump.inputs["Distance"].default_value = 0.0003
    L.new(th.outputs["Color"], bump.inputs["Height"]); L.new(bump.outputs[0], bsdf.inputs["Normal"])
    return m

def hirnholz_material():
    """Stirnseiten: Jahresringe als Bögen, dunkler und rauer als die Längsseiten."""
    m = bpy.data.materials.new("Hirnholz"); m.use_nodes = True
    nt = m.node_tree; N = nt.nodes; L = nt.links
    bsdf = N["Principled BSDF"]
    tc = N.new("ShaderNodeTexCoord")
    mp = N.new("ShaderNodeMapping"); mp.inputs["Location"].default_value = (0, 0.12, 0.25)
    mp.inputs["Scale"].default_value = (1, 1, 1)
    L.new(tc.outputs["Object"], mp.inputs[0])
    wv = N.new("ShaderNodeTexWave"); wv.wave_type = "RINGS"; wv.rings_direction = "X"
    wv.inputs["Scale"].default_value = 0.9; wv.inputs["Distortion"].default_value = 2.5; wv.inputs["Detail"].default_value = 3
    L.new(mp.outputs[0], wv.inputs[0])
    cr = N.new("ShaderNodeValToRGB")
    g = [c ** 2.2 for c in holztextur.HOLZARTEN.get(HOLZ, holztextur.HOLZARTEN["Buche"])[0]]
    cr.color_ramp.elements[0].color = (g[0] * 0.62, g[1] * 0.58, g[2] * 0.55, 1)
    cr.color_ramp.elements[1].color = (g[0] * 0.8, g[1] * 0.76, g[2] * 0.72, 1)
    L.new(wv.outputs["Fac"], cr.inputs[0]); L.new(cr.outputs[0], bsdf.inputs["Base Color"])
    bsdf.inputs["Roughness"].default_value = 0.72
    nz = N.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 4000; nz.inputs["Detail"].default_value = 2
    bump = N.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = 0.25; bump.inputs["Distance"].default_value = 0.0002
    L.new(nz.outputs["Fac"], bump.inputs["Height"]); L.new(bump.outputs[0], bsdf.inputs["Normal"])
    return m

brett.data.materials.clear()
brett.data.materials.append(holz_material())
brett.data.materials.append(hirnholz_material())
for p in brett.data.polygons:   # Stirnseiten links/rechts = Hirnholz
    c = p.center
    if abs(p.normal.x) > 0.6 and (c.x < 1.0 or c.x > DX - 1.0):
        p.material_index = 1

# ------------------------------------------------------------------ Schrauben in der unteren Leiste (Montage)
def schraube(x_mm):
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.0042, depth=0.0016, location=(-DX / 2000 + x_mm / 1000, -0.003 - DZ / 1000 + 0.0006, H0 + 0.019), rotation=(math.radians(90), 0, 0))
    s = bpy.context.object
    m = bpy.data.materials.new("Stahl"); m.use_nodes = True
    p = m.node_tree.nodes["Principled BSDF"]; p.inputs["Base Color"].default_value = (0.55, 0.55, 0.56, 1); p.inputs["Metallic"].default_value = 1.0; p.inputs["Roughness"].default_value = 0.32
    s.data.materials.append(m)
    bpy.ops.object.shade_smooth()
    # Kreuzschlitz
    for rot in (0, 90):
        bpy.ops.mesh.primitive_cube_add(size=1, location=s.location + Vector((0, -0.0008, 0)), rotation=(0, math.radians(rot), 0))
        c = bpy.context.object; c.scale = (0.0045, 0.0012, 0.0008)
        mod = s.modifiers.new("Schlitz", "BOOLEAN"); mod.operation = "DIFFERENCE"; mod.object = c
        bpy.context.view_layer.objects.active = s; bpy.ops.object.modifier_apply(modifier=mod.name)
        bpy.data.objects.remove(c, do_unlink=True)

if args.schrauben:
    for xs in (DX * 0.12, DX * 0.5, DX * 0.88):
        schraube(xs)

# ------------------------------------------------------------------ Wand (Putz) und Boden
bpy.ops.mesh.primitive_plane_add(size=6, location=(0, 0.0, H0), rotation=(math.radians(90), 0, 0))
wand = bpy.context.object
wm = bpy.data.materials.new("Putz"); wm.use_nodes = True
nt = wm.node_tree; p = nt.nodes["Principled BSDF"]
p.inputs["Base Color"].default_value = (0.16, 0.145, 0.13, 1); p.inputs["Roughness"].default_value = 0.92
HELL = args.szene == "hell"
nz = nt.nodes.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 220; nz.inputs["Detail"].default_value = 10
bp = nt.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.25; bp.inputs["Distance"].default_value = 0.0006
nt.links.new(nz.outputs["Fac"], bp.inputs["Height"]); nt.links.new(bp.outputs[0], p.inputs["Normal"])
nz2 = nt.nodes.new("ShaderNodeTexNoise"); nz2.inputs["Scale"].default_value = 3
cr = nt.nodes.new("ShaderNodeValToRGB")
if HELL:   # weiß gestrichene, leicht strukturierte Wand
    cr.color_ramp.elements[0].color = (0.62, 0.6, 0.57, 1); cr.color_ramp.elements[1].color = (0.7, 0.68, 0.645, 1)
    nz.inputs["Scale"].default_value = 600; bp.inputs["Strength"].default_value = 0.12
else:
    cr.color_ramp.elements[0].color = (0.13, 0.118, 0.105, 1); cr.color_ramp.elements[1].color = (0.19, 0.172, 0.152, 1)
nt.links.new(nz2.outputs["Fac"], cr.inputs[0]); nt.links.new(cr.outputs[0], p.inputs["Base Color"])
wand.data.materials.append(wm)

# ------------------------------------------------------------------ Licht: großes weiches Fensterlicht von links oben + Aufheller
def flaechenlicht(name, loc, ziel, groesse, leistung, farbe):
    l = bpy.data.lights.new(name, "AREA"); l.shape = "RECTANGLE"; l.size = groesse[0]; l.size_y = groesse[1]; l.energy = leistung; l.color = farbe
    o = bpy.data.objects.new(name, l); sc.collection.objects.link(o); o.location = loc
    d = Vector(ziel) - Vector(loc); o.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()
    return o

mitte = (0, -DZ / 2000, H0 + DY / 2000)
if HELL:   # großes Fenster links, weiche Schatten, wenig Aufhellung (wie Tageslicht im Raum)
    flaechenlicht("Fenster", (-1.5, -0.9, H0 + 1.0), mitte, (0.7, 1.0), 95, (1.0, 0.94, 0.85))
    flaechenlicht("Himmel", (0.4, -2.6, H0 + 0.5), mitte, (2.5, 1.8), 14, (0.92, 0.96, 1.0))
    flaechenlicht("Kante", (0.3, -0.35, H0 + 1.3), mitte, (0.8, 0.3), 3, (1.0, 0.96, 0.9))
else:
    flaechenlicht("Fenster", (-0.95, -0.75, H0 + 0.85), mitte, (0.3, 0.45), 32, (1.0, 0.9, 0.78))
    flaechenlicht("Himmel", (-0.3, -2.2, H0 + 1.0), mitte, (2.0, 1.5), 22, (0.9, 0.95, 1.0))
    flaechenlicht("Aufheller", (1.4, -1.6, H0 + 0.2), mitte, (1.5, 1.0), 8, (0.85, 0.9, 1.0))
    flaechenlicht("Kante", (0.2, -0.4, H0 + 1.2), mitte, (0.6, 0.3), 10, (1.0, 0.95, 0.9))
sc.world = bpy.data.worlds.new("Welt"); sc.world.use_nodes = True
sc.world.node_tree.nodes["Background"].inputs[0].default_value = (0.05, 0.05, 0.048, 1) if HELL else (0.012, 0.011, 0.01, 1)

# ------------------------------------------------------------------ Kamera
cam = bpy.data.cameras.new("Kamera"); co = bpy.data.objects.new("Kamera", cam); sc.collection.objects.link(co); sc.camera = co
breite_m = DX / 1000
if args.kamera == "schraeg":
    pos = Vector((-0.50 * breite_m / 0.58, -1.15 * breite_m / 0.58, H0 + 0.38)); ziel = Vector(mitte) + Vector((-0.01, 0, -0.012)); cam.lens = 62
elif args.kamera == "nah":
    pos = Vector((-0.30, -0.36, H0 + 0.24)); ziel = Vector((-DX / 2000 + 0.17, -0.02, H0 + 0.14)); cam.lens = 85
else:
    pos = Vector((0, -1.4 * breite_m / 0.58, H0 + DY / 2000 + 0.05)); ziel = Vector(mitte); cam.lens = 85
co.location = pos
co.rotation_euler = (ziel - pos).to_track_quat("-Z", "Y").to_euler()
cam.dof.use_dof = True; cam.dof.focus_distance = (ziel - pos).length; cam.dof.aperture_fstop = (4.0 if HELL else 2.2) if args.kamera != "nah" else 8.0
cam.sensor_width = 36

# ------------------------------------------------------------------ Rendern
sc.render.engine = "CYCLES"
sc.cycles.device = "CPU"
sc.cycles.samples = args.samples
sc.cycles.use_denoising = True
sc.cycles.max_bounces = 8
sc.render.resolution_x = args.breite; sc.render.resolution_y = args.hoehe
sc.render.film_transparent = False
sc.view_settings.view_transform = "AgX"
try:
    sc.view_settings.look = "AgX - Medium High Contrast"
except Exception:
    pass
sc.render.image_settings.file_format = "PNG"
os.makedirs(os.path.dirname(os.path.abspath(args.aus)), exist_ok=True)
sc.render.filepath = os.path.abspath(args.aus)
bpy.ops.render.render(write_still=True)

print("fertig:", args.aus)
