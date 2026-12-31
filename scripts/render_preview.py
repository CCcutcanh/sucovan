"""Render nhanh 3 góc nhìn của GLB bằng rasterizer phần mềm để kiểm tra hình học."""
import math
import os
import numpy as np
from PIL import Image
import trimesh

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GLB = os.path.join(ROOT, "models", "tuong-le-thanh-tong.glb")
OUT = os.path.join(ROOT, "models", "tuong-le-thanh-tong-preview.png")

scene = trimesh.load(GLB)
# Gom tất cả geometry về một mảng
V, F, C = [], [], []
offset = 0
for name, g in scene.geometry.items():
    v = np.asarray(g.vertices, dtype=float)
    f = np.asarray(g.faces, dtype=int) + offset
    if hasattr(g.visual, "vertex_colors") and g.visual.vertex_colors is not None:
        c = np.asarray(g.visual.vertex_colors, dtype=float)[:, :3]
    else:
        c = np.asarray(g.visual.vertex_attributes["color"], dtype=float)[:, :3]
    if c.max() > 1.0:
        c /= 255.0
    mat = g.visual.material
    if mat is not None and getattr(mat, "baseColorFactor", None) is not None:
        base = np.asarray(mat.baseColorFactor[:3], dtype=float)
        if base.max() > 1.0:
            base /= 255.0
        c = c * base[None, :]
    V.append(v); F.append(f); C.append(c)
    offset += len(v)
V = np.vstack(V); F = np.vstack(F); C = np.vstack(C)
# Pháp tuyến đỉnh tính theo diện tích góc tam giác (khớp smooth normals của GLB)
VN = np.zeros_like(V)
for tri in F:
    fn = np.cross(V[tri[1]] - V[tri[0]], V[tri[2]] - V[tri[0]])
    for k in range(3):
        VN[tri[k]] += fn
VN /= np.maximum(np.linalg.norm(VN, axis=1, keepdims=True), 1e-9)


def render(view_dir, W=420, H=680, bg=(232, 226, 214)):
    d = np.asarray(view_dir, dtype=float)
    d /= np.linalg.norm(d)
    up = np.array([0.0, 1.0, 0.0])
    right = np.cross(up, d)  # d hướng từ mô hình tới camera
    right /= np.linalg.norm(right)
    cam_up = np.cross(d, right)

    center = np.array([0.0, 1.0, 0.0])
    scale = 2.25  # mét theo chiều cao khung hình
    img = np.tile(np.array(bg, dtype=float), (H, W, 1))
    zbuf = np.full((H, W), -np.inf)

    # Chiếu
    rel = V - center
    px = (rel @ right) / scale * H + W / 2
    py = H / 2 - (rel @ cam_up) / scale * H
    pz = rel @ d
    P = np.column_stack([px, py, pz])

    # Ánh sáng: từ trên-trước-phải
    light = np.array([0.45, 0.75, 0.55]); light /= np.linalg.norm(light)
    shade = 0.28 + 0.72 * np.clip(VN @ light, 0, 1)

    # Raster từng tam giác (bounding box)
    for tri in F:
        a, b, c = P[tri]
        x0 = max(0, int(np.floor(min(a[0], b[0], c[0]))))
        x1 = min(W - 1, int(np.ceil(max(a[0], b[0], c[0]))))
        y0 = max(0, int(np.floor(min(a[1], b[1], c[1]))))
        y1 = min(H - 1, int(np.ceil(max(a[1], b[1], c[1]))))
        if x1 < x0 or y1 < y0:
            continue
        ax, ay, az = a; bx, by, bz = b; cx, cy, cz = c
        den = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy)
        if abs(den) < 1e-9:
            continue
        yy, xx = np.mgrid[y0:y1 + 1, x0:x1 + 1]
        w0 = ((by - cy) * (xx - cx) + (cx - bx) * (yy - cy)) / den
        w1 = ((cy - ay) * (xx - cx) + (ax - cx) * (yy - cy)) / den
        w2 = 1 - w0 - w1
        inside = (w0 >= -1e-6) & (w1 >= -1e-6) & (w2 >= -1e-6)
        if not inside.any():
            continue
        z = w0 * az + w1 * bz + w2 * cz
        sub = zbuf[y0:y1 + 1, x0:x1 + 1]
        vis = inside & (z > sub)
        if not vis.any():
            continue
        sub[vis] = z[vis]
        col = (w0[..., None] * (C[tri[0]] * shade[tri[0]])
               + w1[..., None] * (C[tri[1]] * shade[tri[1]])
               + w2[..., None] * (C[tri[2]] * shade[tri[2]]))
        region = img[y0:y1 + 1, x0:x1 + 1]
        # glTF lưu màu tuyến tính; xuất sang sRGB để xem đúng như trình duyệt
        region[vis] = np.clip(np.power(np.clip(col[vis], 0, 1), 1 / 2.2) * 255, 0, 255)
    return Image.fromarray(img.astype(np.uint8))


views = [
    ("Trước", (0, 0.08, 1)),
    ("3/4", (0.65, 0.10, 0.76)),
    ("Sau", (0, 0.08, -1)),
]
imgs = [render(v) for _, v in views]
W, H = imgs[0].size
canvas = Image.new("RGB", (W * 3, H), (232, 226, 214))
for i, im in enumerate(imgs):
    canvas.paste(im, (i * W, 0))
canvas.save(OUT)
print("Đã render:", OUT)
