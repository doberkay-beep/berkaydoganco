"""Dil sayfası JSON denetimi: python3 lib/dil/metinler/denetle.py <kod> [<kod> ...]"""
import json, sys, os, re
K = os.path.dirname(__file__)
en = json.load(open(os.path.join(K, "_kaynak-en.json"), encoding="utf8"))
SABIT = ["Berkay Doğan", "Mürekkep ve Köz", "Tasfiye", "İskenderiye Yayınları", "1000Kitap", "TASFİYE: Film", "hereby.", "nowby.", "frameby."]
def anahtarlar(a, b, yol=""):
    h = []
    if isinstance(a, dict):
        for k in a:
            if k not in b: h.append(f"eksik alan {yol}{k}")
            else: h += anahtarlar(a[k], b[k], f"{yol}{k}.")
    elif isinstance(a, list):
        if not isinstance(b, list) or len(a) != len(b): h.append(f"liste uzunluğu {yol}")
        else:
            for i, (x, y) in enumerate(zip(a, b)): h += anahtarlar(x, y, f"{yol}{i}.")
    return h
def metinler(o):
    if isinstance(o, str): yield o
    elif isinstance(o, dict):
        for v in o.values(): yield from metinler(v)
    elif isinstance(o, list):
        for v in o: yield from metinler(v)
hata_var = False
for kod in sys.argv[1:]:
    p = os.path.join(K, f"{kod}.json")
    try: d = json.load(open(p, encoding="utf8"))
    except Exception as e: print(kod, "OKUNAMADI", e); hata_var = True; continue
    h = anahtarlar({k: v for k, v in en.items() if k not in ("muzeSehir",)}, d)
    if d.get("dil") != kod: h.append("dil alanı kodla aynı değil")
    hepsi = " ".join(metinler(d))
    if "!" in hepsi or "¡" in hepsi: h.append("ünlem var")
    for s in SABIT:
        if s not in hepsi: h.append(f"sabit ad yok: {s}")
    for i, u in enumerate(en["uygulamalar"]):
        if d.get("uygulamalar", [{}]*3)[i].get("href") != u["href"]: h.append(f"uygulama href değişmiş {i}")
        if d.get("uygulamalar", [{}]*3)[i].get("ad") != u["ad"]: h.append(f"uygulama adı değişmiş {i}")
    for i, b in enumerate(en["kitaplar"]):
        if d.get("kitaplar", [{}]*2)[i].get("slug") != b["slug"]: h.append(f"kitap slug {i}")
    if d.get("idler") != en["idler"] and kod not in ("pt", "es", "fr"): h.append("idler İngilizce kaynakla aynı olmalı")
    if d.get("dir") not in ("ltr", "rtl"): h.append("dir ltr/rtl olmalı")
    for x in metinler(d):
        if not x.strip(): h.append("boş metin")
    if h: hata_var = True; print(kod, "HATA:", "; ".join(h))
    else: print(kod, "TAMAM")
sys.exit(1 if hata_var else 0)
