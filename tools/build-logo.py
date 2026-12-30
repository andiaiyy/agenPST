"""
Bangun berkas logo situs dari satu GIF animasi sumber (assets/macca-pst.gif).

Pakai:  python tools/build-logo.py [path-gif-sumber]
        (tanpa argumen: memakai assets/macca-pst.gif)

Hasil di assets/ (masing-masing versi gelap dan -light untuk mode terang):
  macca-pst-once[-light].gif    halaman Cari: diputar sekali, berhenti di logo utuh
  macca-pst-header[-light].gif  kepala situs: ditambatkan di kiri, diputar sekali, berhenti di logo M
  macca-pst[-light].png         gambar diam (logo utuh) untuk pengguna "kurangi gerakan"

Mode terang: piksel krem di luar kotak biru (teks dan kotak pembuka) diganti abu-abu;
krem di dalam kotak biru (batang logo) dibiarkan.

Jika animasi sumber diganti dengan urutan berbeda, sesuaikan nomor frame di bawah.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageSequence

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "assets" / "macca-pst.gif"
OUT = ROOT / "assets"

INTRO_END = 41   # frame terakhir kotak pembuka -> logo M (masih di tengah kanvas)
FULL_END = 95    # frame logo utuh setelah efek glitch: akhir versi halaman Cari
MARK_END = 126   # frame logo M setelah teks menyusut: akhir versi kepala situs
PAD = 15         # jarak kiri logo pada versi kepala situs (piksel kanvas)
INK = (110, 110, 110)  # --text-muted mode terang (#6e6e6e)


def load_frames(path):
    im = Image.open(path)
    frames = []
    for f in ImageSequence.Iterator(im):
        frames.append((np.array(f.convert("RGBA")), f.info.get("duration", 30)))
    return frames


def is_blue(a):
    r, g, b = a[..., 0].astype(int), a[..., 1].astype(int), a[..., 2].astype(int)
    return (a[..., 3] > 0) & (b > r + 80)


def to_light(a):
    a = a.copy()
    blue = is_blue(a)
    cream = (a[..., 3] > 0) & ~blue
    keep = np.zeros(cream.shape, bool)
    if blue.any():
        ys, xs = np.nonzero(blue)
        keep[ys.min():ys.max() + 1, xs.min():xs.max() + 1] = True
    recolor = cream & ~keep
    a[recolor, 0], a[recolor, 1], a[recolor, 2] = INK
    return a


def bbox_left(a):
    xs = np.nonzero(a[..., 3].any(axis=0))[0]
    return int(xs.min()), int(xs.max()) + 1


def save_gif(arrays, durations, dst):
    """Simpan tanpa blok ulang (NETSCAPE) -> browser memutarnya sekali."""
    colors = {}
    for a in arrays:
        opaque = a[a[..., 3] > 0][:, :3]
        for c in np.unique(opaque, axis=0):
            colors.setdefault(tuple(int(v) for v in c), len(colors) + 1)
    assert len(colors) < 256, "warna terlalu banyak untuk GIF"
    palette = [0, 0, 0]
    for c in sorted(colors, key=colors.get):
        palette += list(c)
    out = []
    for a in arrays:
        idx = np.zeros(a.shape[:2], np.uint8)
        op = a[..., 3] > 0
        rgb = a[..., :3].astype(np.int32)
        key = (rgb[..., 0] << 16) | (rgb[..., 1] << 8) | rgb[..., 2]
        for c, i in colors.items():
            idx[op & (key == ((c[0] << 16) | (c[1] << 8) | c[2]))] = i
        p = Image.fromarray(idx, "P")
        p.putpalette(palette)
        out.append(p)
    out[0].save(dst, save_all=True, append_images=out[1:], duration=durations,
                disposal=2, transparency=0, optimize=False)
    print(f"{dst.name}: {out[0].size[0]}x{out[0].size[1]}, {len(out)} frame, {dst.stat().st_size // 1024} KB")


def header_frames(frames):
    """Logo ditambatkan di kiri: logo M tidak berpindah saat teks melebar lalu menyusut."""
    mark_left = bbox_left(frames[INTRO_END][0])[0]
    shifts = []
    for i, (a, _) in enumerate(frames[:MARK_END + 1]):
        shifts.append(mark_left - PAD if i <= INTRO_END else bbox_left(a)[0] - PAD)
    width = max(bbox_left(a)[1] - s for (a, _), s in zip(frames, shifts)) + PAD
    out = []
    for (a, _), s in zip(frames, shifts):
        canvas = np.zeros((a.shape[0], width, 4), np.uint8)
        src = a[:, max(s, 0):max(s, 0) + width]
        canvas[:, max(-s, 0):max(-s, 0) + src.shape[1]] = src[:, :width - max(-s, 0)]
        out.append(canvas)
    return out


def main():
    frames = load_frames(SRC)
    print(f"sumber: {SRC.name}, {len(frames)} frame")
    durs = [d for _, d in frames]

    once = [a for a, _ in frames[:FULL_END + 1]]
    head = header_frames(frames)
    for suffix, conv in (("", lambda a: a), ("-light", to_light)):
        save_gif([conv(a) for a in once], durs[:FULL_END + 1], OUT / f"macca-pst-once{suffix}.gif")
        save_gif([conv(a) for a in head], durs[:MARK_END + 1], OUT / f"macca-pst-header{suffix}.gif")
        Image.fromarray(conv(frames[FULL_END][0])).save(OUT / f"macca-pst{suffix}.png", optimize=True)
        print(f"macca-pst{suffix}.png")


if __name__ == "__main__":
    main()
