# -*- coding: utf-8 -*-
"""Fotoğrafların telefona uygun boyları: aynı kare, webp, 828 ve 1200 genişlik + özgün genişlik.
Renk profili (ICC) korunur; EXIF yazılmaz. Özgün .jpg yerinde kalır. Çalıştır: python3 scripts/foto-boylari.py"""
import glob, os, re
from PIL import Image
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")
KAPAK = ["hereby/istanbul/galata-kulesi", "hereby/istanbul/galata-koprusu-eski", "hereby/istanbul/tarihi-yarimada", "hereby/istanbul/bogaz",
         "hereby/paris/notre-dame", "hereby/dublin/sandycove", "hereby/lisboa/solar-dos-sabugosas"]
F = [f for f in glob.glob(KOK + "/goruntu/*.jpg") if re.match(r"^\d+\.jpg$", os.path.basename(f))] + [f"{KOK}/{k}.jpg" for k in KAPAK]
once = tel = 0
for f in sorted(F):
    im = Image.open(f); icc = im.info.get("icc_profile"); assert im.mode in ("RGB", "L"), f
    for w in sorted({w for w in (828, 1200, im.width) if w <= im.width}):
        k = im if w == im.width else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        c = f"{f[:-4]}-{w}.webp"; k.save(c, "WEBP", quality=82, method=6, **({"icc_profile": icc} if icc else {}))
        if w == min(im.width, 1200): tel += os.path.getsize(c)
    once += os.path.getsize(f)
print(len(F), "fotoğraf · jpg KB", once // 1024, "· telefon boyu KB", tel // 1024)
