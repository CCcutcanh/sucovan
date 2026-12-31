"""Tạo mô hình 3D tượng vua Lê Thánh Tông (GLB) cho bảo tàng web.

Tham khảo:
- Silhouette trích xuất từ 4 ảnh tượng thực tế (dáng đứng, mũ cao, long bào rộng, bệ bậc)
- Tượng đồng Lê Thánh Tông tại Bảo tàng Văn học Việt Nam: long bào họa tiết rồng,
  tay trái vuốt nhẹ chòm râu, tay phải chắp sau lưng cầm cuốn sách, nét cười thông tuệ
- Tượng thờ đồng tại Văn Miếu - Quốc Tử Giám (làng Ngũ Xã, 2003, cao 1,4 m)
- Mô tả dung mạo trong Đại Việt sử ký toàn thư: "thiên tư tuyệt đẹp, thần sắc khác
  thường, vẻ người tuấn tú, nhân hậu, rạng rỡ, nghiêm trang"
- Quy chế mũ áo hoàng gia thời Lê sơ / Hồng Đức

Tọa độ: Y lên, mặt tượng hướng +Z, đơn vị mét, cao tổng 2,00 m.
"""

import math
import os
import numpy as np
import trimesh

OUT_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
                        "models", "tuong-le-thanh-tong.glb")

# ---------------------------------------------------------------------------
# Tiện ích hình học
# ---------------------------------------------------------------------------

def fix_winding(mesh):
    """Đảm bảo pháp tuyến hướng ra ngoài (thể tích dương)."""
    if len(mesh.faces) == 0:
        return mesh
    if mesh.is_watertight and mesh.volume < 0:
        mesh.invert()
    return mesh


def loft(rings, cap_start=False, cap_end=False, close_ring=True):
    """Nối các vòng đỉnh (M, N, 3) thành bề mặt."""
    rings = [np.asarray(r, dtype=float) for r in rings]
    M, N = len(rings), len(rings[0])
    verts = np.vstack(rings)
    faces = []
    step = N if close_ring else N - 1
    for j in range(M - 1):
        for i in range(step):
            i2 = (i + 1) % N
            a, b = j * N + i, j * N + i2
            c, d = (j + 1) * N + i2, (j + 1) * N + i
            faces.append([a, b, c])
            faces.append([a, c, d])
    if cap_start and close_ring:
        center = rings[0].mean(axis=0)
        ci = len(verts)
        verts = np.vstack([verts, center[None, :]])
        for i in range(N):
            faces.append([ci, (i + 1) % N, i])
    if cap_end and close_ring:
        center = rings[-1].mean(axis=0)
        ci = len(verts)
        verts = np.vstack([verts, center[None, :]])
        base = (M - 1) * N
        for i in range(N):
            faces.append([ci, base + i, base + (i + 1) % N])
    m = trimesh.Trimesh(vertices=verts, faces=faces, process=False)
    return fix_winding(m)


def tube(points, radii, n_sides=12, cap=True, squash=None):
    """Quét mặt cắt tròn/elip dọc theo đường cong 3D."""
    pts = np.asarray(points, dtype=float)
    K = len(pts)
    if np.isscalar(radii):
        radii = np.full(K, float(radii))
    else:
        radii = np.asarray(radii, dtype=float)
    tangents = np.zeros_like(pts)
    tangents[0] = pts[1] - pts[0]
    tangents[-1] = pts[-1] - pts[-2]
    tangents[1:-1] = pts[2:] - pts[:-2]
    tangents /= np.maximum(np.linalg.norm(tangents, axis=1, keepdims=True), 1e-9)

    # Khung song song (parallel transport)
    up = np.array([0.0, 0.0, 1.0])
    if abs(np.dot(tangents[0], up)) > 0.9:
        up = np.array([1.0, 0.0, 0.0])
    n0 = np.cross(tangents[0], up)
    n0 /= np.linalg.norm(n0)
    normals = [n0]
    for k in range(1, K):
        t0, t1 = tangents[k - 1], tangents[k]
        axis = np.cross(t0, t1)
        s = np.linalg.norm(axis)
        c = np.clip(np.dot(t0, t1), -1.0, 1.0)
        n_prev = normals[-1]
        if s < 1e-8:
            n_new = n_prev.copy()
        else:
            axis /= s
            ang = math.atan2(s, c)
            # Rodrigues
            n_new = (n_prev * math.cos(ang) + np.cross(axis, n_prev) * math.sin(ang)
                     + axis * np.dot(axis, n_prev) * (1 - math.cos(ang)))
        n_new -= t1 * np.dot(n_new, t1)
        n_new /= max(np.linalg.norm(n_new), 1e-9)
        normals.append(n_new)

    rings = []
    for k in range(K):
        n = normals[k]
        b = np.cross(tangents[k], n)
        ring = []
        for i in range(n_sides):
            a = 2 * math.pi * i / n_sides
            r1 = radii[k]
            r2 = radii[k] * (squash[k] if squash is not None else 1.0)
            ring.append(pts[k] + n * (r1 * math.cos(a)) + b * (r2 * math.sin(a)))
        rings.append(ring)
    return loft(rings, cap_start=cap, cap_end=cap)


def ellipsoid(center, radii, nu=40, nv=26, deform=None):
    """Khối elip có thể biến dạng theo hướng (u theo kinh độ, v theo vĩ độ)."""
    cx, cy, cz = center
    rx, ry, rz = radii
    rings = []
    for j in range(nv + 1):
        v = math.pi * j / nv  # 0 đỉnh trên, pi đáy
        y = math.cos(v)
        r = math.sin(v)
        ring = []
        for i in range(nu):
            u = 2 * math.pi * i / nu
            x, z = r * math.cos(u), r * math.sin(u)
            p = np.array([cx + rx * x, cy + ry * y, cz + rz * z])
            if deform is not None:
                p = deform(p, u, v)
            ring.append(p)
        rings.append(ring)
    return loft(rings, cap_start=False, cap_end=False)


def rounded_rect_ring(cx, cz, hx, hz, radius, y, n_corner=6):
    """Vòng chữ nhật bo góc, lấy mẫu đều theo chu vi."""
    r = min(radius, hx * 0.9, hz * 0.9)
    pts = []
    corners = [
        (cx + hx - r, cz + hz - r, 0.0),
        (cx - hx + r, cz + hz - r, math.pi / 2),
        (cx - hx + r, cz - hz + r, math.pi),
        (cx + hx - r, cz - hz + r, 3 * math.pi / 2),
    ]
    for ccx, ccz, a0 in corners:
        for i in range(n_corner + 1):
            a = a0 + (math.pi / 2) * i / n_corner
            pts.append([ccx + r * math.cos(a), y, ccz + r * math.sin(a)])
    return np.array(pts)


def box(center, size, bevel=0.0):
    """Hộp chữ nhật (có bo góc nếu bevel > 0)."""
    cx, cy, cz = center
    sx, sy, sz = size
    if bevel <= 0:
        return trimesh.creation.box(extents=(sx, sy, sz),
                                    transform=trimesh.transformations.translation_matrix(center))
    rings = []
    # 5 tầng từ dưới lên trên để bo cả cạnh ngang
    for yoff, scale in [(-sy / 2, 1 - bevel * 2 / max(sx, sz)),
                        (-sy / 2 + bevel, 1.0),
                        (sy / 2 - bevel, 1.0),
                        (sy / 2, 1 - bevel * 2 / max(sx, sz))]:
        rings.append(rounded_rect_ring(cx, cz, sx / 2 * scale, sz / 2 * scale,
                                       bevel * 2, cy + yoff, n_corner=4))
    return loft(rings, cap_start=True, cap_end=True)


def ribbon(centerline, widths, thickness=0.012, normal_hint=(0, 0, 1)):
    """Dải vải/đai nổi trên bề mặt (dải lõi + độ dày)."""
    pts = np.asarray(centerline, dtype=float)
    K = len(pts)
    if np.isscalar(widths):
        widths = np.full(K, float(widths))
    rings = []
    for k in range(K):
        t = pts[min(k + 1, K - 1)] - pts[max(k - 1, 0)]
        t /= max(np.linalg.norm(t), 1e-9)
        n = np.asarray(normal_hint, dtype=float)
        n -= t * np.dot(n, t)
        if np.linalg.norm(n) < 1e-6:
            n = np.array([0, 0, 1]) - t * t[2]
        n /= np.linalg.norm(n)
        b = np.cross(t, n)
        w = widths[k] / 2
        h = thickness / 2
        ring = [
            pts[k] - b * w - n * h,
            pts[k] + b * w - n * h,
            pts[k] + b * w + n * h,
            pts[k] - b * w + n * h,
        ]
        rings.append(ring)
    return loft(rings, cap_start=True, cap_end=True)


def _apply_rot(obj, fn, pivot):
    if isinstance(obj, trimesh.Trimesh):
        obj.vertices = fn(obj.vertices, pivot)
        return obj
    return fn(np.asarray(obj, dtype=float), pivot)


def rot_z(pts, ang, pivot=(0, 0, 0)):
    def fn(p, pv):
        p = p - np.asarray(pv)
        c, s = math.cos(ang), math.sin(ang)
        out = np.empty_like(p)
        out[..., 0] = p[..., 0] * c - p[..., 1] * s
        out[..., 1] = p[..., 0] * s + p[..., 1] * c
        out[..., 2] = p[..., 2]
        return out + np.asarray(pv)
    return _apply_rot(pts, fn, pivot)


def rot_y(pts, ang, pivot=(0, 0, 0)):
    def fn(p, pv):
        p = p - np.asarray(pv)
        c, s = math.cos(ang), math.sin(ang)
        out = np.empty_like(p)
        out[..., 0] = p[..., 0] * c + p[..., 2] * s
        out[..., 1] = p[..., 1]
        out[..., 2] = -p[..., 0] * s + p[..., 2] * c
        return out + np.asarray(pv)
    return _apply_rot(pts, fn, pivot)


def rot_x(pts, ang, pivot=(0, 0, 0)):
    def fn(p, pv):
        p = p - np.asarray(pv)
        c, s = math.cos(ang), math.sin(ang)
        out = np.empty_like(p)
        out[..., 0] = p[..., 0]
        out[..., 1] = p[..., 1] * c - p[..., 2] * s
        out[..., 2] = p[..., 1] * s + p[..., 2] * c
        return out + np.asarray(pv)
    return _apply_rot(pts, fn, pivot)


# ---------------------------------------------------------------------------
# Bộ sưu tập theo chất liệu
# ---------------------------------------------------------------------------

class Builder:
    def __init__(self):
        self.parts = {"bronze": [], "gilt": [], "stone": []}

    def add(self, material, *meshes):
        for m in meshes:
            if m is not None and len(m.faces) > 0:
                self.parts[material].append(m)

    def build(self):
        scene = trimesh.Scene()
        # baseColorFactor là màu base; COLOR_0 là hệ số nhân (tint) để Three.js
        # không bị nhân đôi màu (glTF: diffuse = baseColorFactor * COLOR_0).
        palette = {
            "bronze": (np.array([0.42, 0.46, 0.40]), np.array([0.36, 0.235, 0.155]), 0.78, 0.44),
            "gilt":   (np.array([0.78, 0.60, 0.30]), np.array([0.74, 0.55, 0.26]),   0.86, 0.30),
            "stone":  (np.array([0.68, 0.64, 0.57]), np.array([0.63, 0.59, 0.52]),   0.02, 0.88),
        }
        for name, meshes in self.parts.items():
            if not meshes:
                continue
            combined = trimesh.util.concatenate(meshes)
            v = combined.vertices
            base, col, metallic, rough = palette[name]
            colors = np.tile(col, (len(v), 1))
            if name == "bronze":
                # patina xanh nhẹ ở chân áo và mặt sau
                patina = np.array([0.30, 0.44, 0.38])
                t = np.clip((0.95 - v[:, 1]) / 0.75, 0, 1) * 0.35
                back = np.clip((-v[:, 2] + 0.05) / 0.30, 0, 1) * 0.12
                m = np.clip(t + back, 0, 0.42)[:, None]
                colors = colors * (1 - m) + patina[None, :] * m
                shade = 0.90 + 0.10 * np.clip((v[:, 1] - 0.3) / 1.6, 0, 1)
                colors *= shade[:, None]
            elif name == "stone":
                mottle = 0.92 + 0.08 * np.sin(v[:, 0] * 11 + v[:, 2] * 7) * np.cos(v[:, 1] * 19)
                colors *= mottle[:, None]
            tint = np.clip(colors / base[None, :], 0.0, 1.0)
            combined.visual = trimesh.visual.ColorVisuals(
                mesh=combined,
                vertex_colors=np.column_stack([tint, np.ones(len(v))]))
            mat = trimesh.visual.material.PBRMaterial(
                baseColorFactor=np.append(base, 1.0).tolist(),
                metallicFactor=metallic,
                roughnessFactor=rough,
                doubleSided=False,
            )
            combined.visual.material = mat
            scene.add_geometry(combined, node_name=name, geom_name=name)
        return scene


# ---------------------------------------------------------------------------
# 1. Bệ đá bậc (0.00 - 0.27 m)
# ---------------------------------------------------------------------------

def build_pedestal(b):
    tiers = [
        # (y0, y1, hx, hz, bevel)
        (0.000, 0.055, 0.48, 0.43, 0.010),
        (0.055, 0.075, 0.45, 0.40, 0.008),
        (0.075, 0.225, 0.41, 0.36, 0.012),
        (0.225, 0.245, 0.44, 0.39, 0.008),
        (0.245, 0.270, 0.46, 0.41, 0.008),
    ]
    for y0, y1, hx, hz, bev in tiers:
        rings = [
            rounded_rect_ring(0, 0, hx - bev * 0.4, hz - bev * 0.4, 0.022, y0),
            rounded_rect_ring(0, 0, hx, hz, 0.024, y0 + bev),
            rounded_rect_ring(0, 0, hx, hz, 0.024, y1 - bev),
            rounded_rect_ring(0, 0, hx - bev * 0.4, hz - bev * 0.4, 0.022, y1),
        ]
        b.add("stone", loft(rings, cap_start=True, cap_end=True))

    # Bảng khắc mặt trước (khung nổi + hoa vân mây)
    b.add("stone", box((0, 0.150, 0.362), (0.50, 0.105, 0.016), bevel=0.005))
    b.add("stone", box((0, 0.150, 0.372), (0.44, 0.072, 0.008), bevel=0.003))
    # Đường viền nổi mảnh quanh bảng
    for (x, y, sx, sy) in [(0, 0.193, 0.47, 0.008), (0, 0.107, 0.47, 0.008),
                           (-0.231, 0.150, 0.008, 0.092), (0.231, 0.150, 0.008, 0.092)]:
        b.add("stone", box((x, y, 0.374), (sx, sy, 0.007), bevel=0.002))
    # Huy hiệu mây/rồng cách điệu giữa bảng (đồng mạ nhẹ)
    for sgn in (-1, 1):
        pts = []
        for i in range(18):
            t = i / 17
            ang = -0.5 + t * 2.4
            pts.append([sgn * (0.02 + 0.11 * t), 0.150 + 0.018 * math.sin(ang * 3), 0.379])
        b.add("gilt", tube(pts, 0.004, n_sides=8))
    b.add("gilt", ellipsoid((0, 0.150, 0.379), (0.018, 0.018, 0.006), nu=16, nv=10))


# ---------------------------------------------------------------------------
# 2. Thân & Long bào (0.27 - 1.55 m)
# ---------------------------------------------------------------------------

def robe_radius(y, theta):
    """Bán kính thân áo theo độ cao và góc, có nếp gấp dọc."""
    # Nội suy các tầng: (y, rx, rz)
    profile = [
        (0.300, 0.305, 0.225),
        (0.360, 0.300, 0.220),
        (0.520, 0.278, 0.205),
        (0.720, 0.258, 0.190),
        (0.900, 0.238, 0.174),
        (1.060, 0.198, 0.148),  # eo
        (1.200, 0.215, 0.156),
        (1.360, 0.242, 0.170),
        (1.460, 0.285, 0.162),  # vai
        (1.520, 0.220, 0.135),
        (1.560, 0.115, 0.105),  # cổ
    ]
    if y <= profile[0][0]:
        rx, rz = profile[0][1], profile[0][2]
    elif y >= profile[-1][0]:
        rx, rz = profile[-1][1], profile[-1][2]
    else:
        for k in range(len(profile) - 1):
            y0, x0, z0 = profile[k]
            y1, x1, z1 = profile[k + 1]
            if y0 <= y <= y1:
                t = (y - y0) / (y1 - y0)
                t = t * t * (3 - 2 * t)  # smoothstep
                rx = x0 + (x1 - x0) * t
                rz = z0 + (z1 - z0) * t
                break
    # Nếp gấp dọc chân áo (mạnh nhất ở gấu, mờ dần lên tới eo)
    fold_strength = 0.020 * np.clip((1.10 - y) / 0.80, 0, 1)
    folds = (math.sin(9 * theta + 0.3) * 0.55 + math.sin(15 * theta - 0.8) * 0.25
             + math.sin(5 * theta + 1.2) * 0.20)
    # Phần trước (hướng +Z) có dải xếp chéo nhẹ
    front = max(0.0, math.sin(theta)) ** 2
    fold = fold_strength * folds * (0.6 + 0.4 * front)
    return rx + fold, rz + fold * 0.85


def build_robe(b):
    N = 96
    ys = np.linspace(0.300, 1.560, 64)
    rings = []
    for y in ys:
        ring = []
        for i in range(N):
            th = 2 * math.pi * i / N
            rx, rz = robe_radius(y, th)
            # Gấu áo hơi lệch để tạo dáng đứng tự nhiên
            x = rx * math.cos(th)
            z = rz * math.sin(th)
            ring.append([x, y, z])
        rings.append(ring)
    b.add("bronze", loft(rings, cap_start=True, cap_end=True))

    # Gấu áo viền nổi (đường chỉ / ren đồng)
    for y_edge, dr in [(0.305, 0.004), (0.335, 0.003)]:
        pts = []
        for i in range(N):
            th = 2 * math.pi * i / N
            rx, rz = robe_radius(y_edge, th)
            pts.append([(rx + dr) * math.cos(th), y_edge, (rz + dr) * math.sin(th)])
        pts.append(pts[0])
        b.add("gilt", tube(pts, 0.0055, n_sides=8))

    # Cổ giao lĩnh (áo khoác chéo hai lớp) - dải nổi từ cổ xuống ngực
    # Lớp trái sang phải (v lineages)
    for sgn in (-1, 1):
        pts = []
        widths = []
        for i in range(24):
            t = i / 23
            y = 1.545 - t * 0.42
            x = sgn * (0.075 + 0.115 * t)
            th = math.atan2(x / 0.22, 0.155)
            rx, rz = robe_radius(y, th)
            # Đặt dải sát bề mặt áo
            z = math.sqrt(max(0.001, 1 - min(0.95, (x / rx) ** 2))) * rz + 0.008
            pts.append([x, y, z])
            widths.append(0.036 + 0.012 * t)
        b.add("gilt", ribbon(pts, widths, thickness=0.010, normal_hint=(0, 0, 1)))

    # Viền cổ trong (lớp lót cổ)
    pts = []
    for i in range(32):
        th = -0.35 + math.pi * 1.7 * i / 31
        rx, rz = robe_radius(1.545, th)
        pts.append([(rx + 0.004) * math.cos(th), 1.548, (rz + 0.004) * math.sin(th)])
    b.add("gilt", tube(pts, 0.009, n_sides=10))

    # Đai lưng (đai ngọc / kim đai) quanh eo y = 1.055
    N2 = 72
    for y_band, dr, rad in [(1.028, 0.006, 0.006), (1.090, 0.006, 0.006)]:
        pts = []
        for i in range(N2 + 1):
            th = 2 * math.pi * i / N2
            rx, rz = robe_radius(y_band, th)
            pts.append([(rx + dr) * math.cos(th), y_band, (rz + dr) * math.sin(th)])
        b.add("gilt", tube(pts, rad, n_sides=8))
    # Thân đai
    rings = []
    for y in np.linspace(1.028, 1.090, 6):
        ring = []
        for i in range(N2):
            th = 2 * math.pi * i / N2
            rx, rz = robe_radius(y, th)
            ring.append([(rx + 0.006) * math.cos(th), y, (rz + 0.006) * math.sin(th)])
        rings.append(ring)
    b.add("gilt", loft(rings))
    # Ô đai nổi (đai phiến) xung quanh
    for i in range(14):
        th = 2 * math.pi * i / 14
        rx, rz = robe_radius(1.059, th)
        p = np.array([(rx + 0.010) * math.cos(th), 1.059, (rz + 0.010) * math.sin(th)])
        plaque = box(p, (0.048, 0.044, 0.010), bevel=0.003)
        plaque = rot_y(plaque, -th + math.pi / 2, pivot=p)
        b.add("gilt", plaque)
    # Khóa đai chính phía trước + tấm ngọc đeo
    b.add("gilt", box((0, 1.059, 0.162), (0.075, 0.068, 0.018), bevel=0.006))
    b.add("bronze", ellipsoid((0, 1.059, 0.174), (0.022, 0.022, 0.008), nu=20, nv=12))
    # Dải đai rủ xuống phía trước (thắt lưng)
    for sgn in (-1, 1):
        pts = []
        for i in range(12):
            t = i / 11
            pts.append([sgn * (0.022 + 0.018 * t), 1.025 - 0.26 * t,
                        0.165 + 0.055 * t])
        b.add("gilt", ribbon(pts, 0.030 - 0.006 * np.linspace(0, 1, 12),
                             thickness=0.008, normal_hint=(0, 0, 1)))

    # Huy hiệu rồng trên ngực & lưng (bổn long hình tròn nổi)
    for zsign, zc in [(1, 0.176), (-1, -0.176)]:
        yc = 1.330
        # Đĩa nền
        disc = ellipsoid((0, yc, zc), (0.092, 0.092, 0.012), nu=36, nv=20)
        b.add("gilt", disc)
        # Viền tròn
        rim = []
        for i in range(41):
            a = 2 * math.pi * i / 40
            rim.append([0.090 * math.cos(a), yc + 0.090 * math.sin(a), zc + zsign * 0.012])
        b.add("gilt", tube(rim, 0.006, n_sides=8))
        # Rồng xoắn cách điệu (đường cong xoắn ốc + đầu + râu + đuôi)
        dragon = []
        for i in range(44):
            t = i / 43
            a = t * 3.6 * math.pi + (0.4 if zsign > 0 else 1.8)
            r = 0.012 + 0.066 * t
            dragon.append([r * math.cos(a), yc + r * math.sin(a),
                           zc + zsign * (0.014 + 0.006 * math.sin(t * math.pi))])
        radii = np.linspace(0.004, 0.011, 44) * (0.7 + 0.5 * np.sin(np.linspace(0, math.pi, 44)))
        b.add("bronze", tube(dragon, radii, n_sides=9))
        # Đầu rồng & sừng
        hp = dragon[-1]
        b.add("bronze", ellipsoid(hp, (0.016, 0.013, 0.011), nu=14, nv=10))
        for sgn in (-1, 1):
            horn = [hp, [hp[0] + sgn * 0.014, hp[1] + 0.018, hp[2]],
                    [hp[0] + sgn * 0.022, hp[1] + 0.030, hp[2]]]
            b.add("bronze", tube(horn, [0.004, 0.003, 0.0015], n_sides=6))

    # Váy / tà áo sau hơi dài hơn, xếp nếp rõ
    for k in range(-3, 4):
        x0 = k * 0.055
        pts = [[x0, 0.34, -0.205], [x0 * 1.05, 0.60, -0.195],
               [x0 * 0.95, 0.85, -0.175]]
        b.add("bronze", tube(pts, [0.006, 0.005, 0.004], n_sides=7))


# ---------------------------------------------------------------------------
# 3. Tay áo rộng, bàn tay & cuốn sách
# ---------------------------------------------------------------------------

def build_sleeve(b, shoulder, elbow, wrist, drape_y, sign):
    """Tay áo rộng buông xuống, có nếp gấp mềm."""
    # Ống tay áo nối vai -> cùi chỏ -> cổ tay (phình to ở giữa)
    path = [shoulder,
            (np.array(shoulder) * 0.5 + np.array(elbow) * 0.5 + np.array([sign * 0.03, 0.01, 0])),
            elbow,
            (np.array(elbow) * 0.5 + np.array(wrist) * 0.5),
            wrist]
    radii = [0.105, 0.120, 0.125, 0.105, 0.068]
    squash = [0.85, 0.90, 0.92, 0.88, 0.82]
    b.add("bronze", tube(path, radii, n_sides=22, squash=squash))

    # Phần vải tay áo buông xuống (từ cùi chỏ/giữa cánh tay tới gấu rộng)
    elbow_a = np.array(elbow)
    wrist_a = np.array(wrist)
    top_center = elbow_a * 0.45 + wrist_a * 0.55
    rings = []
    for j in range(14):
        t = j / 13
        cy = top_center[1] * (1 - t) + drape_y * t
        cx = top_center[0] * (1 - t) + (top_center[0] + sign * 0.045) * t
        cz = top_center[2] * (1 - t) + (top_center[2] - 0.015) * t
        # Hình elip dẹt, mở rộng dần về gấu
        rx = 0.095 + 0.045 * t
        rz = 0.075 + 0.030 * t
        ring = []
        for i in range(30):
            a = 2 * math.pi * i / 30
            fold = 0.008 * t * math.sin(7 * a + sign)
            ring.append([cx + (rx + fold) * math.cos(a),
                         cy + 0.006 * math.sin(3 * a),
                         cz + (rz + fold) * math.sin(a)])
        rings.append(ring)
    b.add("bronze", loft(rings, cap_start=True, cap_end=True))
    # Viền gấu tay áo
    cuff = rings[-1]
    b.add("gilt", tube(list(cuff) + [cuff[0]], 0.006, n_sides=8))


def build_hand(b, wrist, direction, scale=1.0):
    """Bàn tay cách điệu: lòng bàn tay + 4 ngón + ngón cái."""
    w = np.array(wrist, dtype=float)
    d = np.asarray(direction, dtype=float)
    d /= np.linalg.norm(d)
    palm = w + d * (0.045 * scale)
    b.add("bronze", ellipsoid(palm, (0.038 * scale, 0.048 * scale, 0.024 * scale), nu=20, nv=14))
    # 4 ngón tay
    side = np.cross(d, np.array([0, 0, 1.0]))
    if np.linalg.norm(side) < 0.1:
        side = np.array([1.0, 0, 0])
    side /= np.linalg.norm(side)
    for k in range(4):
        off = (k - 1.5) * 0.017 * scale
        p0 = palm + side * off + d * (0.035 * scale)
        p1 = p0 + d * (0.040 * scale) + np.array([0, -0.006 * scale, 0])
        p2 = p1 + d * (0.022 * scale) + np.array([0, -0.012 * scale, 0])
        b.add("bronze", tube([p0, p1, p2], [0.0085 * scale, 0.0075 * scale, 0.005 * scale], n_sides=8))
    # Ngón cái
    t0 = palm + side * (-0.034 * scale) + d * (0.015 * scale)
    t1 = t0 + side * (-0.020 * scale) + d * (0.030 * scale)
    b.add("bronze", tube([t0, t1], [0.010 * scale, 0.007 * scale], n_sides=8))


def build_arms(b):
    # Tay trái (+X): đưa lên vuốt nhẹ chòm râu (theo mô tả Bảo tàng Văn học)
    sh_l = (0.255, 1.445, 0.015)
    el_l = (0.310, 1.245, 0.105)
    wr_l = (0.105, 1.475, 0.195)
    build_sleeve(b, sh_l, el_l, wr_l, drape_y=1.130, sign=1)
    build_hand(b, wr_l, np.array([-0.65, 0.35, 0.65]), scale=0.95)

    # Tay phải (-X): chắp sau lưng cầm cuốn sách
    sh_r = (-0.255, 1.445, 0.015)
    el_r = (-0.320, 1.240, -0.055)
    wr_r = (-0.130, 1.085, -0.215)
    build_sleeve(b, sh_r, el_r, wr_r, drape_y=1.010, sign=-1)
    build_hand(b, wr_r, np.array([0.75, -0.15, -0.60]), scale=0.95)

    # Cuốn sách cầm sau lưng (bìa + gáy + các trang)
    book_center = np.array([-0.055, 1.055, -0.260])
    cover = box(book_center, (0.175, 0.225, 0.030), bevel=0.004)
    cover = rot_y(cover, 0.35, pivot=book_center)
    cover = rot_x(cover, 0.12, pivot=book_center)
    b.add("bronze", cover)
    # Gáy sách nổi
    spine = box(book_center + np.array([-0.078, 0, 0]), (0.022, 0.232, 0.036), bevel=0.003)
    spine = rot_y(spine, 0.35, pivot=book_center)
    b.add("gilt", spine)
    # Ba đường gân trên bìa
    for k in (-1, 0, 1):
        line = box(book_center + np.array([0.015 * k, 0, -0.017]), (0.004, 0.17, 0.004))
        line = rot_y(line, 0.35, pivot=book_center)
        b.add("gilt", line)


# ---------------------------------------------------------------------------
# 4. Giày / chân dưới gấu áo
# ---------------------------------------------------------------------------

def build_feet(b):
    for sgn in (-1, 1):
        cx = sgn * 0.105
        foot = ellipsoid((cx, 0.300, 0.095), (0.078, 0.042, 0.135), nu=24, nv=14)
        b.add("bronze", foot)
        # Mũi giày hơi nhọn lên
        toe = ellipsoid((cx, 0.308, 0.195), (0.052, 0.032, 0.055), nu=18, nv=12)
        b.add("bronze", toe)
        # Viền đế
        sole = ellipsoid((cx, 0.280, 0.105), (0.080, 0.014, 0.140), nu=22, nv=10)
        b.add("gilt", sole)


# ---------------------------------------------------------------------------
# 5. Đầu, mặt, râu & mũ bích vân
# ---------------------------------------------------------------------------

def build_head(b):
    head_c = np.array([0.0, 1.660, 0.005])

    def face_deform(p, u, v):
        # Thuôn cằm, hơi rộng trán và gò má
        yrel = (p[1] - head_c[1]) / 0.115
        if yrel < 0:
            k = 1.0 + 0.28 * yrel  # hẹp dần về cằm
            p[0] = head_c[0] + (p[0] - head_c[0]) * k
        # Gò má nhẹ ở phía trước
        front = max(0.0, p[2] / 0.11)
        if -0.45 < yrel < 0.25:
            p[2] += 0.008 * front * math.cos(yrel * 3.0)
        return p

    b.add("bronze", ellipsoid(head_c, (0.100, 0.120, 0.108), nu=56, nv=36, deform=face_deform))

    # Cổ
    b.add("bronze", tube([[0, 1.515, 0.0], [0, 1.560, 0.005]], [0.062, 0.058], n_sides=24))

    # Tai
    for sgn in (-1, 1):
        b.add("bronze", ellipsoid((sgn * 0.101, 1.665, -0.008),
                                  (0.018, 0.036, 0.022), nu=18, nv=12))
        b.add("bronze", ellipsoid((sgn * 0.110, 1.665, -0.005),
                                  (0.008, 0.022, 0.012), nu=12, nv=8))

    # Sống mũi (hình nêm mềm) + cánh mũi + lỗ mũi
    nose = [
        [0, 1.700, 0.100],
        [0, 1.672, 0.122],
        [0, 1.645, 0.138],
        [0, 1.632, 0.132],
    ]
    b.add("bronze", tube(nose, [0.012, 0.013, 0.015, 0.011], n_sides=12, squash=[0.8, 0.9, 0.9, 0.8]))
    for sgn in (-1, 1):
        b.add("bronze", ellipsoid((sgn * 0.017, 1.635, 0.122), (0.014, 0.010, 0.014), nu=14, nv=10))

    # Mắt: nhãn cầu + mí trên/dưới + lông mày
    for sgn in (-1, 1):
        ec = (sgn * 0.040, 1.687, 0.091)
        b.add("bronze", ellipsoid(ec, (0.021, 0.011, 0.013), nu=18, nv=12))
        # Mí trên nhô nhẹ
        lid = [[sgn * 0.020, 1.692, 0.098],
               [sgn * 0.040, 1.697, 0.104],
               [sgn * 0.060, 1.691, 0.097]]
        b.add("bronze", tube(lid, [0.0035, 0.0045, 0.0035], n_sides=7))
        # Lông mày cong thanh thoát
        brow = [[sgn * 0.016, 1.710, 0.099],
                [sgn * 0.038, 1.716, 0.104],
                [sgn * 0.062, 1.710, 0.095]]
        b.add("gilt", tube(brow, [0.003, 0.0045, 0.0025], n_sides=7))

    # Môi mỉm cười nhẹ (nét cười thông tuệ theo tư liệu)
    upper = [[-0.032, 1.610, 0.103], [0, 1.614, 0.116], [0.032, 1.610, 0.103]]
    lower = [[-0.028, 1.602, 0.101], [0, 1.598, 0.112], [0.028, 1.602, 0.101]]
    b.add("bronze", tube(upper, [0.003, 0.005, 0.003], n_sides=8))
    b.add("bronze", tube(lower, [0.003, 0.0055, 0.003], n_sides=8))

    # Ria & chòm râu thanh thản (bàn tay trái vuốt nhẹ)
    for sgn in (-1, 1):
        mus = [[sgn * 0.005, 1.625, 0.118],
               [sgn * 0.030, 1.621, 0.116],
               [sgn * 0.052, 1.612, 0.100]]
        b.add("bronze", tube(mus, [0.006, 0.006, 0.003], n_sides=8))
    # Chòm râu cằm: nhiều lọn mềm xếp chùm
    beard_locks = [
        ([0.000, 1.590, 0.095], [0.000, 1.550, 0.104], [0.000, 1.515, 0.090]),
        ([-0.020, 1.588, 0.090], [-0.026, 1.548, 0.095], [-0.022, 1.518, 0.080]),
        ([0.020, 1.588, 0.090], [0.026, 1.548, 0.095], [0.022, 1.518, 0.080]),
        ([-0.040, 1.586, 0.080], [-0.046, 1.550, 0.082], [-0.038, 1.526, 0.068]),
        ([0.040, 1.586, 0.080], [0.046, 1.550, 0.082], [0.038, 1.526, 0.068]),
    ]
    for p0, p1, p2 in beard_locks:
        b.add("bronze", tube([p0, p1, p2], [0.011, 0.010, 0.004], n_sides=8))
    b.add("bronze", ellipsoid((0, 1.572, 0.092), (0.048, 0.045, 0.030), nu=24, nv=14))

    # Tóc sau gáy dưới mũ
    b.add("bronze", ellipsoid((0, 1.685, -0.045), (0.095, 0.090, 0.070), nu=28, nv=18))


def build_crown(b):
    """Mũ bích vân / mũ lễ hoàng gia triều Lê sơ: cao, có vành, cánh và đỉnh trang trí."""
    # Vành mũ dưới cùng
    rings = []
    for y, rx, rz in [(1.748, 0.116, 0.122), (1.762, 0.120, 0.126),
                      (1.775, 0.114, 0.120), (1.790, 0.106, 0.112)]:
        rings.append([[rx * math.cos(2 * math.pi * i / 64), y, rz * math.sin(2 * math.pi * i / 64)]
                      for i in range(64)])
    b.add("gilt", loft(rings, cap_start=True, cap_end=True))
    # Đường gân viền vành
    for y, rx, rz in [(1.755, 0.121, 0.127), (1.775, 0.116, 0.122)]:
        pts = [[rx * math.cos(2 * math.pi * i / 64), y, rz * math.sin(2 * math.pi * i / 64)]
               for i in range(65)]
        b.add("gilt", tube(pts, 0.004, n_sides=7))

    # Thân mũ cao (hơi thuôn và bo tròn đỉnh)
    rings = []
    for j in range(18):
        t = j / 17
        y = 1.788 + 0.175 * t
        # Thuôn nhẹ rồi bo tròn ở đỉnh
        taper = 1.0 - 0.18 * t
        cap = math.sqrt(max(0.02, 1 - max(0, (t - 0.72) / 0.28) ** 2))
        rx = 0.105 * taper * cap
        rz = 0.110 * taper * cap
        rings.append([[rx * math.cos(2 * math.pi * i / 64), y, rz * math.sin(2 * math.pi * i / 64)]
                      for i in range(64)])
    b.add("bronze", loft(rings, cap_start=True, cap_end=True))

    # 4 gân dọc mạ vàng trên thân mũ
    for a in (0.35, math.pi - 0.35, math.pi + 0.35, 2 * math.pi - 0.35):
        pts = []
        for j in range(14):
            t = j / 13
            y = 1.790 + 0.160 * t
            taper = 1.0 - 0.18 * t
            cap = math.sqrt(max(0.05, 1 - max(0, (t - 0.72) / 0.28) ** 2))
            pts.append([0.108 * taper * cap * math.cos(a), y,
                        0.113 * taper * cap * math.sin(a)])
        b.add("gilt", tube(pts, 0.0045, n_sides=7))

    # Tấm trước mũ (mão cân / phù điêu mây rồng)
    plaque = box((0, 1.855, 0.108), (0.072, 0.115, 0.014), bevel=0.006)
    plaque = rot_x(plaque, -0.10, pivot=(0, 1.855, 0.108))
    b.add("gilt", plaque)
    b.add("bronze", ellipsoid((0, 1.860, 0.118), (0.019, 0.036, 0.008), nu=18, nv=12))
    for sgn in (-1, 1):
        curl = [[sgn * 0.010, 1.825, 0.118],
                [sgn * 0.024, 1.855, 0.120],
                [sgn * 0.012, 1.885, 0.118]]
        b.add("bronze", tube(curl, [0.0035, 0.004, 0.003], n_sides=7))

    # Hai cánh mũ (tai mũ) cong sang hai bên - đặc trưng mũ lễ Việt Nam
    for sgn in (-1, 1):
        wing_rings = []
        for j in range(8):
            t = j / 7
            x = sgn * (0.102 + 0.085 * t)
            y0 = 1.805 - 0.010 * t
            y1 = 1.915 - 0.025 * t
            zc = -0.020 - 0.015 * t
            ring = []
            for i in range(16):
                a = 2 * math.pi * i / 16
                ring.append([x + 0.006 * math.cos(a),
                             (y0 + y1) / 2 + (y1 - y0) / 2 * math.sin(a),
                             zc + 0.020 * math.cos(a)])
            wing_rings.append(ring)
        b.add("gilt", loft(wing_rings, cap_start=True, cap_end=True))

    # Đỉnh mũ: sen / ngọc đỉnh
    b.add("gilt", ellipsoid((0, 1.960, 0), (0.048, 0.022, 0.048), nu=28, nv=12))
    b.add("gilt", ellipsoid((0, 1.980, 0), (0.026, 0.028, 0.026), nu=20, nv=14))
    b.add("gilt", tube([[0, 1.995, 0], [0, 2.015, 0]], [0.010, 0.003], n_sides=10))
    # Vòng ngọc nhỏ trước đỉnh
    b.add("bronze", ellipsoid((0, 1.948, 0.095), (0.015, 0.015, 0.010), nu=14, nv=10))


# ---------------------------------------------------------------------------
# Chính
# ---------------------------------------------------------------------------

def main():
    b = Builder()
    build_pedestal(b)
    build_feet(b)
    build_robe(b)
    build_arms(b)
    build_head(b)
    build_crown(b)

    scene = b.build()
    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    trimesh.exchange.export.export_mesh(scene, OUT_PATH, file_type="glb", include_normals=True)

    total_faces = sum(len(g.faces) for g in scene.geometry.values())
    total_verts = sum(len(g.vertices) for g in scene.geometry.values())
    bounds = scene.bounds
    print(f"Đã xuất: {OUT_PATH}")
    print(f"Kích thước tệp: {os.path.getsize(OUT_PATH)/1024:.0f} KB")
    print(f"Đỉnh: {total_verts}, Tam giác: {total_faces}")
    print(f"Bounds (m): min={bounds[0].round(3)}, max={bounds[1].round(3)}")
    for name, geom in scene.geometry.items():
        print(f"  - {name}: {len(geom.faces)} faces, watertight={geom.is_watertight}")


if __name__ == "__main__":
    main()
