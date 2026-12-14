"""Small stdlib-only color helpers: parsing, sRGB <-> OKLab/OKLCH, gamut clamping,
WCAG 2 contrast and APCA (0.0.98G-4g constants)."""
import math
import re

# ---------- sRGB transfer ----------

def srgb_to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def linear_to_srgb(c):
    return 12.92 * c if c <= 0.0031308 else 1.055 * (c ** (1 / 2.4)) - 0.055


# ---------- OKLab (Ottosson) ----------

def linear_rgb_to_oklab(r, g, b):
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l_, m_, s_ = (math.copysign(abs(x) ** (1 / 3), x) for x in (l, m, s))
    return (
        0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_,
        1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_,
        0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_,
    )


def oklab_to_linear_rgb(L, a, b):
    l_ = L + 0.3963377774 * a + 0.2158037573 * b
    m_ = L - 0.1055613458 * a - 0.0638541728 * b
    s_ = L - 0.0894841775 * a - 1.2914855480 * b
    l, m, s = l_ ** 3, m_ ** 3, s_ ** 3
    return (
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s,
    )


def oklch_to_srgb(L, C, H):
    """Returns (r, g, b) in 0..1 sRGB, possibly out of gamut."""
    a = C * math.cos(math.radians(H))
    b = C * math.sin(math.radians(H))
    lin = oklab_to_linear_rgb(L, a, b)
    return tuple(linear_to_srgb(c) if c >= 0 else -linear_to_srgb(-c) for c in lin)


def srgb_to_oklch(r, g, b):
    L, a, bb = linear_rgb_to_oklab(*(srgb_to_linear(c) for c in (r, g, b)))
    C = math.hypot(a, bb)
    H = math.degrees(math.atan2(bb, a)) % 360
    return L, C, H


def in_gamut(rgb, eps=1e-4):
    return all(-eps <= c <= 1 + eps for c in rgb)


def clamp_chroma(L, C, H):
    """Reduce chroma (keeping L and H) until the color fits sRGB."""
    if in_gamut(oklch_to_srgb(L, C, H)):
        return C
    lo, hi = 0.0, C
    for _ in range(30):
        mid = (lo + hi) / 2
        if in_gamut(oklch_to_srgb(L, mid, H)):
            lo = mid
        else:
            hi = mid
    return lo


# ---------- parsing / formatting ----------

def _num(tok, pct_scale=1.0):
    tok = tok.strip()
    if tok.endswith('%'):
        return float(tok[:-1]) / 100 * pct_scale
    return float(tok)


def parse_color(s):
    """Parse #rgb, #rrggbb, rgb(), oklch(). Returns sRGB tuple 0..1 (gamut-clamped)."""
    s = s.strip().lower()
    if s.startswith('#'):
        h = s[1:]
        if len(h) in (3, 4):
            h = ''.join(c * 2 for c in h[:3])
        h = h[:6]
        return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    m = re.match(r'(rgba?|oklch)\(([^)]*)\)', s)
    if not m:
        raise ValueError(f'Unrecognised color: {s!r} (use #hex, rgb(), or oklch())')
    fn, body = m.groups()
    parts = [p for p in re.split(r'[\s,/]+', body) if p]
    if fn.startswith('rgb'):
        return tuple(min(1, max(0, _num(p, 255) / 255)) for p in parts[:3])
    L = _num(parts[0])  # 0..1, or % -> /100
    C = _num(parts[1], 0.4)
    H = float(parts[2].replace('deg', '')) if len(parts) > 2 and parts[2] != 'none' else 0.0
    C = clamp_chroma(L, C, H)
    return tuple(min(1, max(0, c)) for c in oklch_to_srgb(L, C, H))


def to_hex(rgb):
    return '#' + ''.join(f'{round(min(1, max(0, c)) * 255):02x}' for c in rgb)


def fmt_oklch(L, C, H):
    return f'oklch({L:.3f} {C:.3f} {H:.1f})'


# ---------- contrast ----------

def wcag_luminance(rgb):
    r, g, b = (srgb_to_linear(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def wcag_ratio(fg, bg):
    l1, l2 = wcag_luminance(fg), wcag_luminance(bg)
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def _apca_y(rgb):
    r, g, b = (max(0, c) ** 2.4 for c in rgb)
    y = 0.2126729 * r + 0.7151522 * g + 0.0721750 * b
    return y + (0.022 - y) ** 1.414 if y < 0.022 else y


def apca_lc(txt, bg):
    """APCA lightness contrast (Lc). Positive = dark text on light bg, negative = light on dark."""
    yt, yb = _apca_y(txt), _apca_y(bg)
    if abs(yb - yt) < 0.0005:
        return 0.0
    if yb > yt:
        sapc = (yb ** 0.56 - yt ** 0.57) * 1.14
        out = 0.0 if sapc < 0.1 else sapc - 0.027
    else:
        sapc = (yb ** 0.65 - yt ** 0.62) * 1.14
        out = 0.0 if sapc > -0.1 else sapc + 0.027
    return out * 100
