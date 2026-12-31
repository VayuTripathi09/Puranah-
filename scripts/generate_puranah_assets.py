#!/usr/bin/env python3
"""Generate PURANAH (पुराण) brand vector SVGs, real glTF 2.0 binary GLB 3D emblem,
Lottie animation JSON, crisp PNG icons/favicons, and peaceful instrumental WAV audio.

All assets use the exact PURANAH color palette and one unified emblem silhouette:
  1. Stepped Hindu temple Shikhara with Amalaka & Kalasha finial
  2. Sacred 12-petal Lotus Mandala halo behind the Shikhara
  3. Central gavaksha temple arch housing the Pranav Om (ॐ)
  4. Unfolded curved open scripture pages
  5. Bound ancient Pothi manuscript base with gold cords
"""

from __future__ import annotations

import json
import math
import os
import struct
import wave
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
BRAND_DIR = ROOT / "assets" / "brand"
IMAGES_DIR = ROOT / "assets" / "images"
MODEL_DIR = ROOT / "assets" / "3d"
ANIM_DIR = ROOT / "assets" / "animations"
AUDIO_DIR = ROOT / "assets" / "audio"

for d in (BRAND_DIR, IMAGES_DIR, MODEL_DIR, ANIM_DIR, AUDIO_DIR):
    d.mkdir(parents=True, exist_ok=True)

# Core Brand Colors
VERMILION = "#A83216"
SAFFRON = "#F28C28"
TEMPLE_GOLD = "#D5A441"
DEEP_MAROON = "#32111D"
WARM_IVORY = "#FFF1D6"
ANTIQUE_GOLD = "#B88636"
LIGHT_SAFFRON = "#FCE2B5"
CREAM = "#FFF9EE"
DARK_BROWN = "#44271D"
MUTED_GOLD = "#E5C77D"


def hex_to_rgba(hex_str: str, alpha: float = 1.0) -> list[float]:
    h = hex_str.lstrip("#")
    # Convert sRGB to linear for glTF 2.0 metallic-roughness PBR
    def s2l(c: float) -> float:
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    r = s2l(int(h[0:2], 16) / 255.0)
    g = s2l(int(h[2:4], 16) / 255.0)
    b = s2l(int(h[4:6], 16) / 255.0)
    return [round(r, 5), round(g, 5), round(b, 5), alpha]


def hex_to_rgb255(hex_str: str, alpha: int = 255) -> tuple[int, int, int, int]:
    h = hex_str.lstrip("#")
    return (int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16), alpha)


# ---------------------------------------------------------------------------
# 1. VECTOR SVG LOGO SUITE (unified cohesive emblem, readable at 48x48 px)
# ---------------------------------------------------------------------------

def lotus_petal_path(cx: float, cy: float, r_in: float, r_out: float, half_angle_deg: float, angle_deg: float) -> str:
    a0 = math.radians(angle_deg)
    al = math.radians(angle_deg - half_angle_deg)
    ar = math.radians(angle_deg + half_angle_deg)
    rm = r_in + (r_out - r_in) * 0.62

    x0 = cx + r_in * math.cos(a0)
    y0 = cy + r_in * math.sin(a0)
    xt = cx + r_out * math.cos(a0)
    yt = cy + r_out * math.sin(a0)
    xl = cx + rm * math.cos(al)
    yl = cy + rm * math.sin(al)
    xr = cx + rm * math.cos(ar)
    yr = cy + rm * math.sin(ar)

    return (
        f"M {x0:.2f} {y0:.2f} "
        f"Q {xl:.2f} {yl:.2f} {xt:.2f} {yt:.2f} "
        f"Q {xr:.2f} {yr:.2f} {x0:.2f} {y0:.2f} Z"
    )


def build_logo_svg(mode: str = "color", size: int = 512) -> str:
    """mode: 'color' | 'monochrome' | 'icon' | 'dark-bg'"""
    is_mono = mode == "monochrome"
    is_icon = mode == "icon"
    is_bg = mode == "dark-bg"

    petals = []
    petal_count = 12 if not is_icon else 8
    for i in range(petal_count):
        ang = -90 + i * (360 / petal_count)
        petals.append(
            lotus_petal_path(256, 232, 86, 152 if not is_icon else 160, 12 if not is_icon else 17, ang)
        )
    petals_str = "\n      ".join(
        f'<path d="{p}" fill="{"currentColor" if is_mono else "url(#goldSoft)"}" '
        f'opacity="{"0.28" if is_mono else "0.92"}" '
        f'stroke="{"currentColor" if is_mono else "#6E4614"}" stroke-width="{2.5 if not is_icon else 3.5}"/>'
        for p in petals
    )

    inner_petals = []
    for i in range(petal_count):
        ang = -90 + (i + 0.5) * (360 / petal_count)
        inner_petals.append(lotus_petal_path(256, 232, 68, 126, 10, ang))
    inner_str = "" if is_icon else "\n      ".join(
        f'<path d="{p}" fill="{"currentColor" if is_mono else "url(#goldDeep)"}" opacity="{"0.16" if is_mono else "0.80"}"/>'
        for p in inner_petals
    )

    defs = "" if is_mono else """
  <defs>
    <radialGradient id="maroonBg" cx="50%" cy="42%" r="60%">
      <stop offset="0%" stop-color="#571B2A"/>
      <stop offset="60%" stop-color="#32111D"/>
      <stop offset="100%" stop-color="#1E0810"/>
    </radialGradient>
    <radialGradient id="aura" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#F28C28" stop-opacity="0.45"/>
      <stop offset="55%" stop-color="#D5A441" stop-opacity="0.16"/>
      <stop offset="100%" stop-color="#D5A441" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="goldMain" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF1D6"/>
      <stop offset="28%" stop-color="#E5C77D"/>
      <stop offset="58%" stop-color="#D5A441"/>
      <stop offset="100%" stop-color="#8C5F1C"/>
    </linearGradient>
    <linearGradient id="goldVertical" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#FFF5DE"/>
      <stop offset="35%" stop-color="#E5C77D"/>
      <stop offset="72%" stop-color="#D5A441"/>
      <stop offset="100%" stop-color="#9A6C24"/>
    </linearGradient>
    <linearGradient id="goldSoft" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FCE2B5"/>
      <stop offset="55%" stop-color="#D5A441"/>
      <stop offset="100%" stop-color="#9C6B20"/>
    </linearGradient>
    <linearGradient id="goldDeep" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#D5A441"/>
      <stop offset="100%" stop-color="#704514"/>
    </linearGradient>
    <linearGradient id="vermilion" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#C94524"/>
      <stop offset="60%" stop-color="#A83216"/>
      <stop offset="100%" stop-color="#5B1618"/>
    </linearGradient>
    <linearGradient id="ivoryPage" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFF9EE"/>
      <stop offset="75%" stop-color="#FFF1D6"/>
      <stop offset="100%" stop-color="#E5C77D"/>
    </linearGradient>
  </defs>"""

    bg_rect = (
        '<rect width="512" height="512" rx="108" fill="url(#maroonBg)"/>\n  '
        '<rect x="18" y="18" width="476" height="476" rx="94" fill="none" stroke="url(#goldMain)" stroke-width="4" opacity="0.55"/>'
        if is_bg
        else ""
    )

    aura = "" if is_mono else '<circle cx="256" cy="232" r="186" fill="url(#aura)"/>'
    ring_stroke = "currentColor" if is_mono else "url(#goldMain)"
    shikhara_fill = "currentColor" if is_mono else "url(#goldVertical)"
    arch_fill = "#FFFFFF" if is_mono else "url(#vermilion)"
    arch_inner_opacity = "0.2" if is_mono else "1"
    om_fill = "currentColor" if is_mono else "url(#goldMain)"
    page_fill = "currentColor" if is_mono else "url(#ivoryPage)"
    pothi_fill = "currentColor" if is_mono else "url(#vermilion)"
    stroke_dark = "none" if is_mono else "#5B3710"

    # Stylized, geometrically balanced Devanagari Om mark centered cleanly in the temple arch.
    # Renders consistently even in environments lacking Devanagari fonts!
    om_mark = f"""
    <g transform="translate(256, 258) scale(0.92)">
      <path d="M -27 -12 C -26 -24, -10 -29, -2 -20 C 4 -14, 0 -4, -9 -1 C 1 1, 7 12, 1 22 C -6 32, -25 32, -31 20 C -33 15, -31 10, -26 10 C -22 10, -21 15, -18 18 C -13 23, -5 20, -4 13 C -4 6, -12 2, -19 2 L -19 -5 C -12 -5, -7 -9, -8 -14 C -9 -20, -19 -19, -20 -11 Z" fill="{om_fill}" stroke="{stroke_dark}" stroke-width="0.9"/>
      <path d="M -1 6 C 7 1, 13 -6, 17 -1 C 21 5, 19 22, 11 26 C 6 28, 3 25, 5 20 C 7 16, 12 16, 12 10 C 12 5, 7 6, 1 11 Z" fill="{om_fill}" stroke="{stroke_dark}" stroke-width="0.9"/>
      <path d="M -6 -29 C 2 -23, 15 -24, 21 -31 C 19 -20, 4 -16, -6 -24 Z" fill="{om_fill}"/>
      <circle cx="8" cy="-35" r="4.2" fill="{om_fill}"/>
    </g>"""

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="{size}" height="{size}" role="img" aria-label="PURANAH emblem">
  {defs}
  {bg_rect}
  {aura}

  <!-- 1. Sacred Lotus Mandala Halo -->
  <g id="lotus-mandala">
    <circle cx="256" cy="232" r="160" fill="none" stroke="{ring_stroke}" stroke-width="{3.2 if is_icon else 2.4}" opacity="0.65"/>
    <circle cx="256" cy="232" r="112" fill="none" stroke="{ring_stroke}" stroke-width="2" opacity="0.55" stroke-dasharray="6 5"/>
    {inner_str}
    {petals_str}
  </g>

  <!-- 2. Unified Hindu Temple Shikhara -->
  <g id="temple-shikhara">
    <!-- Kalasha Finial & Spire -->
    <circle cx="256" cy="70" r="7" fill="{shikhara_fill}"/>
    <path d="M 256 44 L 263 66 L 249 66 Z" fill="{shikhara_fill}"/>
    <!-- Amalaka ribbed disc -->
    <ellipse cx="256" cy="86" rx="22" ry="9" fill="{shikhara_fill}" stroke="{stroke_dark}" stroke-width="2"/>
    <!-- Curved Rekha-Prasada Shikhara tower -->
    <path d="M 256 92 C 216 116, 184 186, 174 306 L 338 306 C 328 186, 296 116, 256 92 Z"
          fill="{shikhara_fill}" stroke="{stroke_dark}" stroke-width="2.5"/>
    <!-- Urushringa stepped horizontal bands -->
    <path d="M 226 128 Q 256 120 286 128" fill="none" stroke="{stroke_dark if not is_mono else 'white'}" stroke-width="3" opacity="0.45"/>
    <path d="M 206 164 Q 256 152 306 164" fill="none" stroke="{stroke_dark if not is_mono else 'white'}" stroke-width="3" opacity="0.45"/>
    <path d="M 192 204 Q 256 190 320 204" fill="none" stroke="{stroke_dark if not is_mono else 'white'}" stroke-width="3" opacity="0.45"/>
    <!-- Side miniature spires (urushringas) -->
    <path d="M 176 234 Q 160 264 156 308 L 194 308 L 194 242 Z" fill="{shikhara_fill}" stroke="{stroke_dark}" stroke-width="2"/>
    <path d="M 336 234 Q 352 264 356 308 L 318 308 L 318 242 Z" fill="{shikhara_fill}" stroke="{stroke_dark}" stroke-width="2"/>
    <!-- Gavaksha (sacred central arch) -->
    <path d="M 256 184 C 212 198, 200 236, 200 306 L 312 306 C 312 236, 300 198, 256 184 Z"
          fill="{arch_fill}" opacity="{arch_inner_opacity}" stroke="{ring_stroke}" stroke-width="4.5"/>
    <!-- 3. Pranav Om inside the temple arch -->
    {om_mark}
  </g>

  <!-- 4. Open Ancient Scripture cradling the Shikhara -->
  <g id="open-scripture">
    <!-- Left unfolding page -->
    <path d="M 256 322 C 210 300, 148 294, 96 312 L 82 368 C 142 352, 204 358, 256 382 Z"
          fill="{page_fill}" opacity="{"0.88" if is_mono else "1"}" stroke="{ring_stroke}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- Right unfolding page -->
    <path d="M 256 322 C 302 300, 364 294, 416 312 L 430 368 C 370 352, 308 358, 256 382 Z"
          fill="{page_fill}" opacity="{"0.88" if is_mono else "1"}" stroke="{ring_stroke}" stroke-width="4.5" stroke-linejoin="round"/>
    <!-- Subtle manuscript lines on open pages -->
    {"" if is_icon else f'''
    <path d="M 118 326 Q 178 314 234 332" fill="none" stroke="{stroke_dark if not is_mono else 'white'}" stroke-width="2.4" opacity="0.35"/>
    <path d="M 112 342 Q 176 330 234 348" fill="none" stroke="{stroke_dark if not is_mono else 'white'}" stroke-width="2.4" opacity="0.30"/>
    <path d="M 394 326 Q 334 314 278 332" fill="none" stroke="{stroke_dark if not is_mono else 'white'}" stroke-width="2.4" opacity="0.35"/>
    <path d="M 400 342 Q 336 330 278 348" fill="none" stroke="{stroke_dark if not is_mono else 'white'}" stroke-width="2.4" opacity="0.30"/>'''}
    <!-- Central book spine -->
    <path d="M 256 316 L 256 388" stroke="{stroke_dark if not is_mono else 'white'}" stroke-width="4" opacity="0.65"/>
  </g>

  <!-- 5. Ancient Pothi Manuscript Base -->
  <g id="pothi-base">
    <rect x="108" y="384" width="296" height="36" rx="10"
          fill="{pothi_fill}" opacity="{"0.72" if is_mono else "1"}" stroke="{ring_stroke}" stroke-width="4.5"/>
    <!-- Traditional vertical cord bindings & lotus clasp -->
    <rect x="158" y="384" width="12" height="36" fill="{ring_stroke}"/>
    <rect x="342" y="384" width="12" height="36" fill="{ring_stroke}"/>
    <circle cx="256" cy="402" r="10" fill="{ring_stroke}"/>
    <circle cx="256" cy="402" r="4" fill="{arch_fill}"/>
  </g>
</svg>
"""


# ---------------------------------------------------------------------------
# 2. HIGH-RES PNG RENDERER (Transparent, App Icon, Monochrome, Favicon)
# ---------------------------------------------------------------------------

def render_emblem_png(size: int = 1024, bg: str | None = None, mono: bool = False, compact: bool = False) -> Image.Image:
    """Render crisp supersampled PURANAH emblem matching the SVG silhouette exactly."""
    scale = 2 if size <= 512 else 1
    S = size * scale
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    cx = S / 2.0
    cy_lotus = S * (232 / 512.0)

    def px(v: float) -> float:
        return v * (S / 512.0)

    if bg == "maroon":
        # Rich radial maroon backdrop with subtle rounded frame
        yy, xx = np.mgrid[0:S, 0:S]
        dx = (xx - cx) / (S * 0.52)
        dy = (yy - S * 0.42) / (S * 0.58)
        d = np.clip(np.sqrt(dx * dx + dy * dy), 0, 1.4)
        c_in = np.array([0x5E, 0x1E, 0x2F], dtype=np.float32)
        c_mid = np.array([0x32, 0x11, 0x1D], dtype=np.float32)
        c_out = np.array([0x19, 0x06, 0x0C], dtype=np.float32)
        t1 = np.clip(d / 0.65, 0, 1)[..., None]
        t2 = np.clip((d - 0.65) / 0.75, 0, 1)[..., None]
        rgb = np.where(d[..., None] < 0.65, c_in * (1 - t1) + c_mid * t1, c_mid * (1 - t2) + c_out * t2)
        # Soft golden aura behind emblem
        ad = np.sqrt(((xx - cx) / (S * 0.40)) ** 2 + ((yy - cy_lotus) / (S * 0.40)) ** 2)
        glow = np.clip(1.0 - ad, 0, 1) ** 2.2
        rgb += glow[..., None] * np.array([75, 44, 12], dtype=np.float32)
        rgb = np.clip(rgb, 0, 255).astype(np.uint8)
        alpha = np.full((S, S, 1), 255, dtype=np.uint8)
        img = Image.fromarray(np.concatenate([rgb, alpha], axis=2), mode="RGBA")

    draw = ImageDraw.Draw(img, "RGBA")

    gold_hi = hex_to_rgb255(WARM_IVORY if not mono else "#FFFFFF", 255)
    gold = hex_to_rgb255(TEMPLE_GOLD if not mono else "#FFFFFF", 255)
    gold_mid = hex_to_rgb255(MUTED_GOLD if not mono else "#FFFFFF", 255)
    gold_dk = hex_to_rgb255(ANTIQUE_GOLD if not mono else "#FFFFFF", 255)
    gold_edge = hex_to_rgb255("#623D12" if not mono else "#FFFFFF", 230 if not mono else 0)
    verm = hex_to_rgb255(VERMILION if not mono else "#FFFFFF", 255 if not mono else 185)
    verm_dk = hex_to_rgb255("#5A1618" if not mono else "#FFFFFF", 255 if not mono else 140)
    ivory = hex_to_rgb255(CREAM if not mono else "#FFFFFF", 255)
    page_tint = hex_to_rgb255(WARM_IVORY if not mono else "#FFFFFF", 240 if not mono else 210)

    # 1. Lotus Mandala Halo
    petal_count = 8 if compact else 12
    for layer_idx, (r_in, r_out, w_ang, col, off) in enumerate([
        (px(86), px(158 if compact else 152), 16 if compact else 11.5, gold if not mono else (255, 255, 255, 90), 0.0),
        (px(68), px(124), 10.0, gold_dk if not mono else (255, 255, 255, 55), 0.5),
    ]):
        if compact and layer_idx == 1:
            continue
        for i in range(petal_count):
            a0 = math.radians(-90 + (i + off) * (360.0 / petal_count))
            al = math.radians(-90 + (i + off) * (360.0 / petal_count) - w_ang)
            ar = math.radians(-90 + (i + off) * (360.0 / petal_count) + w_ang)
            pts = []
            for t in np.linspace(0, 1, 10):
                p0 = (cx + r_in * math.cos(a0), cy_lotus + r_in * math.sin(a0))
                pc = (cx + (r_in + (r_out - r_in) * 0.62) * math.cos(al), cy_lotus + (r_in + (r_out - r_in) * 0.62) * math.sin(al))
                p1 = (cx + r_out * math.cos(a0), cy_lotus + r_out * math.sin(a0))
                x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * pc[0] + t ** 2 * p1[0]
                y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * pc[1] + t ** 2 * p1[1]
                pts.append((x, y))
            for t in np.linspace(0, 1, 10):
                p0 = (cx + r_out * math.cos(a0), cy_lotus + r_out * math.sin(a0))
                pc = (cx + (r_in + (r_out - r_in) * 0.62) * math.cos(ar), cy_lotus + (r_in + (r_out - r_in) * 0.62) * math.sin(ar))
                p1 = (cx + r_in * math.cos(a0), cy_lotus + r_in * math.sin(a0))
                x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * pc[0] + t ** 2 * p1[0]
                y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * pc[1] + t ** 2 * p1[1]
                pts.append((x, y))
            draw.polygon(pts, fill=col, outline=gold_edge if not mono else None)

    draw.ellipse(
        [cx - px(160), cy_lotus - px(160), cx + px(160), cy_lotus + px(160)],
        outline=gold_mid if not mono else (255, 255, 255, 190),
        width=max(2, int(px(3.2))),
    )

    # 2. Temple Shikhara (with metallic 3-stop shading via polygon bands)
    # Spire + Kalasha
    draw.polygon([(cx, px(42)), (cx + px(8), px(66)), (cx - px(8), px(66))], fill=gold_hi)
    draw.ellipse([cx - px(8.5), px(62), cx + px(8.5), px(79)], fill=gold, outline=gold_edge if not mono else None, width=max(1, int(px(1.5))))
    # Amalaka
    draw.ellipse([cx - px(24), px(77), cx + px(24), px(97)], fill=gold_mid, outline=gold_edge if not mono else None, width=max(1, int(px(2))))

    # Main Shikhara silhouette
    left_pts = []
    right_pts = []
    for t in np.linspace(0, 1, 24):
        y = px(92) + t * px(214)
        w = px(12 + 72 * (t ** 0.72))
        left_pts.append((cx - w, y))
        right_pts.append((cx + w, y))
    draw.polygon(left_pts + right_pts[::-1], fill=gold, outline=gold_edge if not mono else None)

    # Central sunlit metallic facet highlight (gives instant 3D sculptural feel!)
    if not mono:
        l_hi, r_hi = [], []
        for t in np.linspace(0, 1, 20):
            y = px(96) + t * px(208)
            w = px(5 + 32 * (t ** 0.72))
            l_hi.append((cx - w, y))
            r_hi.append((cx + w * 0.4, y))
        draw.polygon(l_hi + r_hi[::-1], fill=(255, 244, 214, 100))

    # Urushringa side turrets
    draw.polygon([
        (px(176), px(232)), (px(156), px(308)), (px(198), px(308)), (px(194), px(242))
    ], fill=gold_dk, outline=gold_edge if not mono else None)
    draw.polygon([
        (px(336), px(232)), (px(356), px(308)), (px(314), px(308)), (px(318), px(242))
    ], fill=gold_dk, outline=gold_edge if not mono else None)

    # Horizontal Bhumi ribs on Shikhara
    for ry, rw in [(130, 32), (164, 52), (202, 66)]:
        draw.line([(cx - px(rw), px(ry)), (cx + px(rw), px(ry))],
                  fill=gold_edge if not mono else (255, 255, 255, 110),
                  width=max(2, int(px(3.2))))

    # Central gavaksha arch
    arch_pts = []
    for t in np.linspace(0, math.pi, 32):
        ax = cx - math.cos(t) * px(56)
        ay = px(244) - math.sin(t) * px(58)
        arch_pts.append((ax, ay))
    arch_pts += [(cx + px(56), px(306)), (cx - px(56), px(306))]
    draw.polygon(arch_pts, fill=verm_dk if mono is False else (40, 20, 26, 220), outline=gold_hi, width=max(2, int(px(4.5))))
    if not mono:
        inner_arch = []
        for t in np.linspace(0, math.pi, 28):
            inner_arch.append((cx - math.cos(t) * px(47), px(248) - math.sin(t) * px(48)))
        inner_arch += [(cx + px(47), px(302)), (cx - px(47), px(302))]
        draw.polygon(inner_arch, fill=verm)

    # 3. Bold Pranav Om inside the temple arch (clean vector strokes)
    om_col = gold_hi if not mono else (255, 255, 255, 255)
    sw = max(2, int(px(9.5 if compact else 8.5)))
    # Top curve of 3-shape
    draw.arc([cx - px(28), px(226), cx + px(4), px(256)], start=195, end=85, fill=om_col, width=sw)
    # Bottom curve of 3-shape
    draw.arc([cx - px(32), px(249), cx + px(8), px(284)], start=280, end=165, fill=om_col, width=sw)
    # Side tail curve
    draw.arc([cx - px(4), px(245), cx + px(28), px(282)], start=230, end=105, fill=om_col, width=sw)
    # Crescent (chandrabindu)
    draw.arc([cx - px(10), px(210), cx + px(28), px(234)], start=25, end=155, fill=om_col, width=max(2, int(px(5.5))))
    # Bindu dot
    draw.ellipse([cx + px(3), px(207), cx + px(15), px(219)], fill=om_col)

    # 4. Open Ancient Scripture (curved left & right pages)
    left_page = []
    for t in np.linspace(0, 1, 16):
        left_page.append((px(256 - 160 * t), px(322 - 20 * math.sin(t * math.pi * 0.72))))
    for t in np.linspace(1, 0, 16):
        left_page.append((px(256 - 172 * t), px(382 - 22 * math.sin(t * math.pi * 0.72))))
    draw.polygon(left_page, fill=ivory, outline=gold, width=max(2, int(px(4.5))))

    right_page = []
    for t in np.linspace(0, 1, 16):
        right_page.append((px(256 + 160 * t), px(322 - 20 * math.sin(t * math.pi * 0.72))))
    for t in np.linspace(1, 0, 16):
        right_page.append((px(256 + 172 * t), px(382 - 22 * math.sin(t * math.pi * 0.72))))
    draw.polygon(right_page, fill=page_tint, outline=gold, width=max(2, int(px(4.5))))

    if not compact:
        line_c = hex_to_rgb255(DARK_BROWN, 95) if not mono else (255, 255, 255, 110)
        for dy in (18, 34):
            draw.line([(px(116), px(312 + dy)), (px(234), px(318 + dy))], fill=line_c, width=max(1, int(px(2.4))))
            draw.line([(px(278), px(318 + dy)), (px(396), px(312 + dy))], fill=line_c, width=max(1, int(px(2.4))))
    draw.line([(cx, px(316)), (cx, px(386))], fill=gold_edge if not mono else (255, 255, 255, 170), width=max(2, int(px(4))))

    # 5. Ancient Pothi Manuscript Base
    draw.rounded_rectangle(
        [px(108), px(384), px(404), px(422)],
        radius=int(px(11)),
        fill=verm,
        outline=gold,
        width=max(2, int(px(4.5))),
    )
    draw.rectangle([px(158), px(385), px(170), px(421)], fill=gold)
    draw.rectangle([px(342), px(385), px(354), px(421)], fill=gold)
    draw.ellipse([cx - px(11), px(392), cx + px(11), px(414)], fill=gold_hi)
    draw.ellipse([cx - px(5), px(398), cx + px(5), px(408)], fill=verm_dk if not mono else (255, 255, 255, 140))

    if scale > 1:
        img = img.resize((size, size), Image.Resampling.LANCZOS)
    return img


def render_android_bg(size: int = 1024) -> Image.Image:
    yy, xx = np.mgrid[0:size, 0:size]
    cx = size / 2.0
    cy = size * 0.44
    d = np.sqrt(((xx - cx) / (size * 0.58)) ** 2 + ((yy - cy) / (size * 0.58)) ** 2)
    c1 = np.array([0x59, 0x1D, 0x2B], dtype=np.float32)
    c2 = np.array([0x24, 0x0A, 0x13], dtype=np.float32)
    t = np.clip(d, 0, 1)[..., None]
    rgb = np.clip(c1 * (1 - t) + c2 * t, 0, 255).astype(np.uint8)
    img = Image.fromarray(rgb, mode="RGB")
    draw = ImageDraw.Draw(img, "RGBA")
    for r in (0.34, 0.41, 0.48):
        rad = size * r
        draw.ellipse([cx - rad, cx - rad, cx + rad, cx + rad], outline=hex_to_rgb255(TEMPLE_GOLD, 32), width=3)
    return img


# ---------------------------------------------------------------------------
# 3. REAL BINARY glTF 2.0 (.glb) 3D MODEL GENERATOR
# ---------------------------------------------------------------------------

class MeshBuilder:
    def __init__(self) -> None:
        self.positions: list[list[float]] = []
        self.normals: list[list[float]] = []
        self.indices: list[int] = []

    def add_tri(self, p0, p1, p2) -> None:
        v0 = np.array(p0, dtype=np.float64)
        v1 = np.array(p1, dtype=np.float64)
        v2 = np.array(p2, dtype=np.float64)
        n = np.cross(v1 - v0, v2 - v0)
        norm = np.linalg.norm(n)
        if norm < 1e-9:
            return
        n = (n / norm).tolist()
        base = len(self.positions)
        self.positions.extend([v0.tolist(), v1.tolist(), v2.tolist()])
        self.normals.extend([n, n, n])
        self.indices.extend([base, base + 1, base + 2])

    def add_quad(self, p0, p1, p2, p3) -> None:
        self.add_tri(p0, p1, p2)
        self.add_tri(p0, p2, p3)

    def add_box(self, cx, cy, cz, sx, sy, sz) -> None:
        hx, hy, hz = sx / 2, sy / 2, sz / 2
        v = [
            (cx - hx, cy - hy, cz + hz), (cx + hx, cy - hy, cz + hz),
            (cx + hx, cy + hy, cz + hz), (cx - hx, cy + hy, cz + hz),
            (cx - hx, cy - hy, cz - hz), (cx + hx, cy - hy, cz - hz),
            (cx + hx, cy + hy, cz - hz), (cx - hx, cy + hy, cz - hz),
        ]
        # Front, Back, Right, Left, Top, Bottom
        self.add_quad(v[0], v[1], v[2], v[3])
        self.add_quad(v[5], v[4], v[7], v[6])
        self.add_quad(v[1], v[5], v[6], v[2])
        self.add_quad(v[4], v[0], v[3], v[7])
        self.add_quad(v[3], v[2], v[6], v[7])
        self.add_quad(v[4], v[5], v[1], v[0])

    def add_lathe(self, profile: list[tuple[float, float]], segs: int = 24, y_offset: float = 0.0, z_scale: float = 1.0) -> None:
        """Revolve (radius, y) profile around Y axis."""
        rings = []
        for r, y in profile:
            ring = []
            for i in range(segs):
                a = 2 * math.pi * i / segs
                ring.append((r * math.cos(a), y + y_offset, r * math.sin(a) * z_scale))
            rings.append(ring)
        for j in range(len(rings) - 1):
            for i in range(segs):
                ni = (i + 1) % segs
                self.add_quad(rings[j][i], rings[j][ni], rings[j + 1][ni], rings[j + 1][i])

    def add_torus(self, cx, cy, cz, major_r, minor_r, maj_segs=36, min_segs=10) -> None:
        """Torus standing upright in the XY plane."""
        grid = []
        for i in range(maj_segs):
            u = 2 * math.pi * i / maj_segs
            cu, su = math.cos(u), math.sin(u)
            ring = []
            for j in range(min_segs):
                v = 2 * math.pi * j / min_segs
                cv, sv = math.cos(v), math.sin(v)
                r = major_r + minor_r * cv
                ring.append((cx + r * cu, cy + r * su, cz + minor_r * sv))
            grid.append(ring)
        for i in range(maj_segs):
            ni = (i + 1) % maj_segs
            for j in range(min_segs):
                nj = (j + 1) % min_segs
                self.add_quad(grid[i][j], grid[ni][j], grid[ni][nj], grid[i][nj])

    def add_petal(self, cx, cy, cz, angle_rad, r_in, r_out, width, depth) -> None:
        """Sculpted diamond-leaf lotus petal with raised ridge."""
        ca, sa = math.cos(angle_rad), math.sin(angle_rad)
        px, py = -sa, ca
        base = (cx + r_in * ca, cy + r_in * sa, cz)
        mid_r = r_in + (r_out - r_in) * 0.56
        tip = (cx + r_out * ca, cy + r_out * sa, cz)
        left = (cx + mid_r * ca + px * width, cy + mid_r * sa + py * width, cz)
        right = (cx + mid_r * ca - px * width, cy + mid_r * sa - py * width, cz)
        ridge_f = (cx + (r_in + (r_out - r_in) * 0.42) * ca, cy + (r_in + (r_out - r_in) * 0.42) * sa, cz + depth)
        ridge_b = (cx + (r_in + (r_out - r_in) * 0.42) * ca, cy + (r_in + (r_out - r_in) * 0.42) * sa, cz - depth)
        # Front faces
        self.add_tri(base, right, ridge_f)
        self.add_tri(base, ridge_f, left)
        self.add_tri(ridge_f, right, tip)
        self.add_tri(ridge_f, tip, left)
        # Back faces
        self.add_tri(base, ridge_b, right)
        self.add_tri(base, left, ridge_b)
        self.add_tri(ridge_b, tip, right)
        self.add_tri(ridge_b, left, tip)

    def add_curved_page(self, side: int, y_base: float = -0.78) -> None:
        """Create thick gracefully arched open scripture page (side = -1 left, +1 right)."""
        nu, nv = 12, 8
        thickness = 0.055
        top_grid, bot_grid = [], []
        for iu in range(nu):
            u = iu / (nu - 1)
            x = side * (0.04 + 1.18 * u)
            y_curve = y_base + 0.16 * math.sin(u * math.pi * 0.85) - 0.10 * (u ** 2)
            row_t, row_b = [], []
            for iv in range(nv):
                v = (iv / (nv - 1)) * 2 - 1
                z = v * 0.56
                row_t.append((x, y_curve + thickness / 2, z))
                row_b.append((x, y_curve - thickness / 2, z))
            top_grid.append(row_t)
            bot_grid.append(row_b)
        for iu in range(nu - 1):
            for iv in range(nv - 1):
                if side > 0:
                    self.add_quad(top_grid[iu][iv], top_grid[iu + 1][iv], top_grid[iu + 1][iv + 1], top_grid[iu][iv + 1])
                    self.add_quad(bot_grid[iu][iv + 1], bot_grid[iu + 1][iv + 1], bot_grid[iu + 1][iv], bot_grid[iu][iv])
                else:
                    self.add_quad(top_grid[iu][iv + 1], top_grid[iu + 1][iv + 1], top_grid[iu + 1][iv], top_grid[iu][iv])
                    self.add_quad(bot_grid[iu][iv], bot_grid[iu + 1][iv], bot_grid[iu + 1][iv + 1], bot_grid[iu][iv + 1])
        # Outer rim walls
        for iv in range(nv - 1):
            self.add_quad(top_grid[-1][iv], bot_grid[-1][iv], bot_grid[-1][iv + 1], top_grid[-1][iv + 1])
        for iu in range(nu - 1):
            self.add_quad(top_grid[iu][0], bot_grid[iu][0], bot_grid[iu + 1][0], top_grid[iu + 1][0])
            self.add_quad(top_grid[iu + 1][-1], bot_grid[iu + 1][-1], bot_grid[iu][-1], top_grid[iu][-1])


def export_glb(path: Path) -> dict:
    """Build and write binary glTF 2.0 (.glb) PURANAH 3D emblem."""
    # Named parts mapped to materials:
    # 0 = Temple Gold (metallic), 1 = Antique Gold, 2 = Vermilion Lacquer, 3 = Warm Ivory Pages
    parts: list[tuple[str, int, MeshBuilder]] = []

    # 1. Lotus Mandala Halo
    lotus = MeshBuilder()
    lotus.add_torus(0, 0.24, -0.28, 1.06, 0.036, maj_segs=48, min_segs=10)
    lotus.add_torus(0, 0.24, -0.28, 0.72, 0.024, maj_segs=36, min_segs=8)
    for i in range(12):
        ang = math.radians(i * 30.0)
        lotus.add_petal(0, 0.24, -0.28, ang, 0.54, 1.04, 0.145, 0.055)
    for i in range(12):
        ang = math.radians((i + 0.5) * 30.0)
        lotus.add_petal(0, 0.24, -0.34, ang, 0.44, 0.84, 0.115, 0.045)
    parts.append(("LotusMandala", 0, lotus))

    # 2. Stepped Temple Shikhara + Amalaka + Kalasha
    shikhara = MeshBuilder()
    profile = [
        (0.56, -0.60),
        (0.54, -0.44),
        (0.49, -0.22),
        (0.44, 0.04),
        (0.39, 0.28),
        (0.33, 0.50),
        (0.26, 0.72),
        (0.18, 0.90),
        (0.11, 1.02),
        (0.18, 1.08),  # Amalaka lower curve
        (0.20, 1.13),  # Amalaka widest
        (0.15, 1.18),  # Amalaka top
        (0.06, 1.21),  # neck
        (0.10, 1.29),  # Kalasha pot
        (0.04, 1.38),
        (0.005, 1.54), # finial tip
    ]
    shikhara.add_lathe(profile, segs=16, y_offset=0.0, z_scale=0.68)
    # Miniature Urushringa corner shrines
    for sx in (-0.52, 0.52):
        shikhara.add_box(sx, -0.30, 0.0, 0.22, 0.56, 0.34)
        shikhara.add_lathe([(0.13, -0.02), (0.10, 0.16), (0.01, 0.34)], segs=8, y_offset=0.0, z_scale=0.8)
    parts.append(("TempleShikhara", 0, shikhara))

    # 3. Gavaksha Arch + Raised Om Medallion
    arch_frame = MeshBuilder()
    arch_frame.add_torus(0, 0.10, 0.31, 0.28, 0.042, maj_segs=28, min_segs=10)
    arch_frame.add_box(0, -0.24, 0.24, 0.56, 0.62, 0.24)
    parts.append(("TempleArch", 1, arch_frame))

    arch_bg = MeshBuilder()
    arch_bg.add_box(0, -0.14, 0.31, 0.44, 0.50, 0.08)
    parts.append(("ArchInnerVermilion", 2, arch_bg))

    om_medallion = MeshBuilder()
    # Sculpted 3D Pranav Om motif inside the arch
    om_medallion.add_torus(-0.07, 0.08, 0.38, 0.085, 0.022, maj_segs=20, min_segs=8)
    om_medallion.add_torus(-0.06, -0.06, 0.38, 0.10, 0.024, maj_segs=20, min_segs=8)
    om_medallion.add_torus(0.08, -0.05, 0.38, 0.078, 0.021, maj_segs=18, min_segs=8)
    om_medallion.add_box(0.04, 0.21, 0.38, 0.16, 0.028, 0.036)
    om_medallion.add_torus(0.05, 0.28, 0.38, 0.026, 0.018, maj_segs=14, min_segs=8)
    parts.append(("PranavOm", 0, om_medallion))

    # 4. Open Ancient Scripture Pages
    pages = MeshBuilder()
    pages.add_curved_page(-1, y_base=-0.74)
    pages.add_curved_page(1, y_base=-0.74)
    parts.append(("OpenScripture", 3, pages))

    # 5. Ancient Pothi Manuscript Base + Gold Cords
    pothi = MeshBuilder()
    pothi.add_box(0, -0.98, 0.0, 2.38, 0.24, 1.18)
    parts.append(("PothiBase", 2, pothi))

    cords = MeshBuilder()
    cords.add_box(-0.74, -0.98, 0.0, 0.11, 0.27, 1.24)
    cords.add_box(0.74, -0.98, 0.0, 0.11, 0.27, 1.24)
    cords.add_torus(0, -0.98, 0.62, 0.095, 0.028, maj_segs=20, min_segs=8)
    cords.add_box(0, -0.74, 0.0, 0.12, 0.08, 1.18)
    parts.append(("PothiGoldCords", 0, cords))

    # Pack binary buffer
    bin_blob = bytearray()
    buffer_views = []
    accessors = []
    meshes = []
    nodes = []

    def push_bytes(raw: bytes, target: int) -> int:
        # 4-byte alignment
        while len(bin_blob) % 4 != 0:
            bin_blob.append(0)
        offset = len(bin_blob)
        bin_blob.extend(raw)
        idx = len(buffer_views)
        buffer_views.append({
            "buffer": 0,
            "byteOffset": offset,
            "byteLength": len(raw),
            "target": target,
        })
        return idx

    for name, mat_idx, mb in parts:
        pos_arr = np.array(mb.positions, dtype=np.float32)
        nrm_arr = np.array(mb.normals, dtype=np.float32)
        idx_arr = np.array(mb.indices, dtype=np.uint32)

        bv_pos = push_bytes(pos_arr.tobytes(), 34962)
        acc_pos = len(accessors)
        accessors.append({
            "bufferView": bv_pos,
            "componentType": 5126,  # FLOAT
            "count": int(len(pos_arr)),
            "type": "VEC3",
            "min": [round(float(x), 5) for x in pos_arr.min(axis=0)],
            "max": [round(float(x), 5) for x in pos_arr.max(axis=0)],
        })

        bv_nrm = push_bytes(nrm_arr.tobytes(), 34962)
        acc_nrm = len(accessors)
        accessors.append({
            "bufferView": bv_nrm,
            "componentType": 5126,
            "count": int(len(nrm_arr)),
            "type": "VEC3",
        })

        bv_idx = push_bytes(idx_arr.tobytes(), 34963)
        acc_idx = len(accessors)
        accessors.append({
            "bufferView": bv_idx,
            "componentType": 5125,  # UNSIGNED_INT
            "count": int(len(idx_arr)),
            "type": "SCALAR",
        })

        mesh_idx = len(meshes)
        meshes.append({
            "name": name,
            "primitives": [{
                "attributes": {"POSITION": acc_pos, "NORMAL": acc_nrm},
                "indices": acc_idx,
                "material": mat_idx,
            }],
        })
        nodes.append({"name": name, "mesh": mesh_idx})

    # Root assembly node
    child_indices = list(range(len(nodes)))
    root_node_idx = len(nodes)
    nodes.append({"name": "PuranahEmblemRoot", "children": child_indices})

    gltf = {
        "asset": {
            "version": "2.0",
            "generator": "PURANAH Emblem Procedural GLB Generator v1.0",
            "copyright": "PURANAH",
        },
        "scene": 0,
        "scenes": [{"name": "PuranahEmblemScene", "nodes": [root_node_idx]}],
        "nodes": nodes,
        "materials": [
            {
                "name": "TempleGold",
                "pbrMetallicRoughness": {
                    "baseColorFactor": hex_to_rgba(TEMPLE_GOLD),
                    "metallicFactor": 0.92,
                    "roughnessFactor": 0.24,
                },
                "emissiveFactor": [0.06, 0.04, 0.01],
            },
            {
                "name": "AntiqueGold",
                "pbrMetallicRoughness": {
                    "baseColorFactor": hex_to_rgba(ANTIQUE_GOLD),
                    "metallicFactor": 0.85,
                    "roughnessFactor": 0.34,
                },
            },
            {
                "name": "VermilionLacquer",
                "pbrMetallicRoughness": {
                    "baseColorFactor": hex_to_rgba(VERMILION),
                    "metallicFactor": 0.14,
                    "roughnessFactor": 0.42,
                },
            },
            {
                "name": "WarmIvoryPages",
                "pbrMetallicRoughness": {
                    "baseColorFactor": hex_to_rgba(WARM_IVORY),
                    "metallicFactor": 0.02,
                    "roughnessFactor": 0.72,
                },
            },
        ],
        "meshes": meshes,
        "accessors": accessors,
        "bufferViews": buffer_views,
        "buffers": [{"byteLength": len(bin_blob)}],
    }

    json_bytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    while len(json_bytes) % 4 != 0:
        json_bytes += b" "
    while len(bin_blob) % 4 != 0:
        bin_blob.append(0)

    total_length = 12 + 8 + len(json_bytes) + 8 + len(bin_blob)
    header = struct.pack("<III", 0x46546C67, 2, total_length)
    json_chunk = struct.pack("<II", len(json_bytes), 0x4E4F534A) + json_bytes
    bin_chunk = struct.pack("<II", len(bin_blob), 0x004E4942) + bytes(bin_blob)

    path.write_bytes(header + json_chunk + bin_chunk)
    total_tris = sum(len(mb.indices) // 3 for _, _, mb in parts)
    return {"bytes": total_length, "meshes": len(meshes), "triangles": total_tris}


# ---------------------------------------------------------------------------
# 4. LOTTIE 5.x LIGHTWEIGHT EMBLEM PULSE ANIMATION
# ---------------------------------------------------------------------------

def build_lottie_json() -> dict:
    """Create a valid lightweight Lottie JSON animation (mandala halo & sacred aura)."""
    return {
        "v": "5.7.4",
        "fr": 30,
        "ip": 0,
        "op": 120,
        "w": 256,
        "h": 256,
        "nm": "PURANAH Sacred Mandala",
        "ddd": 0,
        "assets": [],
        "layers": [
            {
                "ddd": 0,
                "ind": 1,
                "ty": 4,
                "nm": "Outer Halo",
                "sr": 1,
                "ks": {
                    "o": {"a": 1, "k": [{"t": 0, "s": [55]}, {"t": 60, "s": [95]}, {"t": 120, "s": [55]}]},
                    "r": {"a": 1, "k": [{"t": 0, "s": [0]}, {"t": 120, "s": [360]}]},
                    "p": {"a": 0, "k": [128, 128, 0]},
                    "a": {"a": 0, "k": [0, 0, 0]},
                    "s": {"a": 1, "k": [{"t": 0, "s": [94, 94, 100]}, {"t": 60, "s": [104, 104, 100]}, {"t": 120, "s": [94, 94, 100]}]},
                },
                "ao": 0,
                "shapes": [
                    {
                        "ty": "gr",
                        "nm": "MandalaRing",
                        "it": [
                            {"ty": "el", "p": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [188, 188]}},
                            {
                                "ty": "st",
                                "c": {"a": 0, "k": [0.835, 0.643, 0.255, 1]},
                                "o": {"a": 0, "k": [100]},
                                "w": {"a": 0, "k": 3.5},
                                "d": [{"n": "d", "v": {"a": 0, "k": 14}}, {"n": "g", "v": {"a": 0, "k": 10}}],
                            },
                            {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}},
                        ],
                    }
                ],
                "ip": 0,
                "op": 120,
                "st": 0,
            },
            {
                "ddd": 0,
                "ind": 2,
                "ty": 4,
                "nm": "Lotus Petals Counter-Spin",
                "sr": 1,
                "ks": {
                    "o": {"a": 0, "k": 82},
                    "r": {"a": 1, "k": [{"t": 0, "s": [360]}, {"t": 120, "s": [0]}]},
                    "p": {"a": 0, "k": [128, 128, 0]},
                    "a": {"a": 0, "k": [0, 0, 0]},
                    "s": {"a": 0, "k": [100, 100, 100]},
                },
                "ao": 0,
                "shapes": [
                    {
                        "ty": "gr",
                        "nm": "Octagram",
                        "it": [
                            {
                                "ty": "sr",
                                "sy": 1,
                                "pt": {"a": 0, "k": 12},
                                "p": {"a": 0, "k": [0, 0]},
                                "r": {"a": 0, "k": 0},
                                "ir": {"a": 0, "k": 52},
                                "is": {"a": 0, "k": 24},
                                "or": {"a": 0, "k": 82},
                                "os": {"a": 0, "k": 16},
                            },
                            {"ty": "st", "c": {"a": 0, "k": [0.949, 0.549, 0.157, 1]}, "o": {"a": 0, "k": 90}, "w": {"a": 0, "k": 2.4}},
                            {"ty": "fl", "c": {"a": 0, "k": [0.835, 0.643, 0.255, 0.22]}, "o": {"a": 0, "k": 100}},
                            {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}},
                        ],
                    }
                ],
                "ip": 0,
                "op": 120,
                "st": 0,
            },
            {
                "ddd": 0,
                "ind": 3,
                "ty": 4,
                "nm": "Inner Sacred Glow",
                "sr": 1,
                "ks": {
                    "o": {"a": 1, "k": [{"t": 0, "s": [38]}, {"t": 60, "s": [75]}, {"t": 120, "s": [38]}]},
                    "r": {"a": 0, "k": 0},
                    "p": {"a": 0, "k": [128, 128, 0]},
                    "a": {"a": 0, "k": [0, 0, 0]},
                    "s": {"a": 1, "k": [{"t": 0, "s": [88, 88, 100]}, {"t": 60, "s": [112, 112, 100]}, {"t": 120, "s": [88, 88, 100]}]},
                },
                "ao": 0,
                "shapes": [
                    {
                        "ty": "gr",
                        "nm": "CoreDot",
                        "it": [
                            {"ty": "el", "p": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [86, 86]}},
                            {"ty": "fl", "c": {"a": 0, "k": [1.0, 0.945, 0.839, 1]}, "o": {"a": 0, "k": 65}},
                            {"ty": "tr", "p": {"a": 0, "k": [0, 0]}, "a": {"a": 0, "k": [0, 0]}, "s": {"a": 0, "k": [100, 100]}, "r": {"a": 0, "k": 0}, "o": {"a": 0, "k": 100}},
                        ],
                    }
                ],
                "ip": 0,
                "op": 120,
                "st": 0,
            },
        ],
    }


# ---------------------------------------------------------------------------
# 5. PEACEFUL INSTRUMENTAL WAV AUDIO (Tanpura Drone + Brass Temple Bell)
#    Note: Original synthesized instrumental sounds only.
#    NO synthetic vocal mantra is claimed to be an authentic recording.
# ---------------------------------------------------------------------------

def write_wav(path: Path, samples: np.ndarray, sr: int = 22050) -> None:
    samples = np.clip(samples, -1.0, 1.0)
    pcm = (samples * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def generate_audio() -> None:
    sr = 22050

    # Gentle Tanpura Drone in C# (Pa-Sa-Sa-Sa_low) with soft jawari overtones (12s)
    dur = 12.0
    t = np.linspace(0, dur, int(sr * dur), endpoint=False)
    signal = np.zeros_like(t)
    # Slow pluck offsets evoking traditional 4-string tanpura cycle
    base_f = 138.59  # C#3 (common peaceful drone tonic)
    strings = [
        (base_f * 1.5, 0.0, 0.16),   # Pa (G#)
        (base_f * 2.0, 2.8, 0.22),   # Sa (C#4)
        (base_f * 2.003, 5.6, 0.20), # Sa detuned shimmer
        (base_f * 1.0, 8.4, 0.28),   # Low Sa (C#3)
    ]
    for freq, start, amp in strings:
        for cycle_off in (0.0, 12.0):
            dt = np.mod(t - start - cycle_off, dur)
            env = (1.0 - np.exp(-dt * 12.0)) * np.exp(-dt * 0.26)
            overtone = (
                0.55 * np.sin(2 * math.pi * freq * t)
                + 0.24 * np.sin(2 * math.pi * freq * 2 * t + 0.3) * (0.65 + 0.35 * np.sin(2 * math.pi * 0.4 * t))
                + 0.12 * np.sin(2 * math.pi * freq * 3 * t + 0.7)
                + 0.07 * np.sin(2 * math.pi * freq * 4 * t + 1.1)
                + 0.04 * np.sin(2 * math.pi * freq * 5 * t)
            )
            signal += amp * env * overtone
    # Subtle smooth fade-in / fade-out so loop sounds gentle
    fade = int(sr * 1.0)
    signal[:fade] *= np.linspace(0, 1, fade)
    signal[-fade:] *= np.linspace(1, 0, fade)
    signal = signal / max(1e-6, np.max(np.abs(signal))) * 0.52
    write_wav(AUDIO_DIR / "tanpura-ambient.wav", signal, sr)

    # Brass Temple Bell (Ghanta) harmonic chime (4.8s)
    dur_b = 4.8
    tb = np.linspace(0, dur_b, int(sr * dur_b), endpoint=False)
    f0 = 528.0
    partials = [
        (1.00, 0.50, 0.85),
        (2.01, 0.28, 1.35),
        (2.76, 0.20, 1.75),
        (4.07, 0.14, 2.35),
        (5.41, 0.09, 3.10),
    ]
    bell = np.zeros_like(tb)
    attack = 1.0 - np.exp(-tb * 280.0)
    for ratio, amp, decay in partials:
        bell += amp * np.exp(-tb * decay) * np.sin(2 * math.pi * f0 * ratio * tb)
    bell *= attack
    bell[-int(sr * 0.25):] *= np.linspace(1, 0, int(sr * 0.25))
    bell = bell / max(1e-6, np.max(np.abs(bell))) * 0.62
    write_wav(AUDIO_DIR / "temple-bell.wav", bell, sr)


def main() -> None:
    # 1. SVGs
    (BRAND_DIR / "puranah-logo.svg").write_text(build_logo_svg("color", 512), encoding="utf-8")
    (BRAND_DIR / "puranah-logo-monochrome.svg").write_text(build_logo_svg("monochrome", 512), encoding="utf-8")
    (BRAND_DIR / "puranah-logo-icon.svg").write_text(build_logo_svg("icon", 48), encoding="utf-8")
    (BRAND_DIR / "puranah-logo-appicon.svg").write_text(build_logo_svg("dark-bg", 512), encoding="utf-8")

    # 2. PNGs
    transparent = render_emblem_png(1024, bg=None, mono=False, compact=False)
    transparent.save(BRAND_DIR / "puranah-logo-transparent.png")

    app_icon = render_emblem_png(1024, bg="maroon", mono=False, compact=True)
    app_icon.save(IMAGES_DIR / "icon.png")
    app_icon.save(BRAND_DIR / "puranah-app-icon.png")

    fg = render_emblem_png(1024, bg=None, mono=False, compact=True)
    # Inset slightly for Android adaptive icon safe zone
    fg_canvas = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    fg_small = fg.resize((680, 680), Image.Resampling.LANCZOS)
    fg_canvas.paste(fg_small, (172, 172), fg_small)
    fg_canvas.save(IMAGES_DIR / "android-icon-foreground.png")

    splash = fg.resize((512, 512), Image.Resampling.LANCZOS)
    splash.save(IMAGES_DIR / "splash-icon.png")

    mono_png = render_emblem_png(512, bg=None, mono=True, compact=True)
    mono_png.save(BRAND_DIR / "puranah-logo-monochrome.png")
    mono_canvas = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    mono_s = mono_png.resize((660, 660), Image.Resampling.LANCZOS)
    mono_canvas.paste(mono_s, (182, 182), mono_s)
    mono_canvas.save(IMAGES_DIR / "android-icon-monochrome.png")

    render_android_bg(1024).save(IMAGES_DIR / "android-icon-background.png")

    fav48 = render_emblem_png(48, bg="maroon", mono=False, compact=True)
    fav48.save(BRAND_DIR / "favicon-48.png")
    fav48.save(IMAGES_DIR / "favicon.png")

    # 3. Binary glTF 2.0 (.glb) 3D model
    glb_stats = export_glb(MODEL_DIR / "puranah-emblem.glb")

    # 4. Lottie animation JSON
    (ANIM_DIR / "puranah-emblem.json").write_text(
        json.dumps(build_lottie_json(), indent=2), encoding="utf-8"
    )

    # 5. Instrumental Audio WAVs
    generate_audio()

    print("Generated PURANAH assets successfully!")
    print("GLB stats:", glb_stats)


if __name__ == "__main__":
    main()
