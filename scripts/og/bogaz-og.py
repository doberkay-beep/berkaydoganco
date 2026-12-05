#!/usr/bin/env python3
"""Boğaz paylaşım görselleri (1200x630): public/og/bogaz-tr.png ve bogaz-en.png.
app/opengraph-image.tsx ve app/en/opengraph-image.tsx bu PNG'leri olduğu gibi basar.
Kullanım: python3 scripts/og/bogaz-og.py  (Chrome headless; yazı tipleri Google Fonts)."""
import os, subprocess
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
GREN = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E"
def sayfa(kimlik, foto, alt_sol):
    return f"""<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=Libre+Franklin:wght@400;600&display=block" rel="stylesheet">
<style>
*{{margin:0;box-sizing:border-box}} html,body{{width:1200px;height:630px;overflow:hidden}}
body{{position:relative;color:#eaf2f9;font-family:'Libre Franklin',sans-serif;
 background:radial-gradient(120% 90% at 85% 115%,rgba(63,184,192,.55),rgba(63,184,192,0) 55%),radial-gradient(90% 80% at 5% 110%,rgba(46,111,167,.75),rgba(46,111,167,0) 60%),linear-gradient(180deg,#06101c 0%,#0b1a2e 45%,#123a63 100%)}}
body:after{{content:"";position:absolute;inset:0;background-image:url("{GREN}");opacity:.22;mix-blend-mode:overlay}}
.ad{{position:absolute;left:72px;top:150px;font-family:'Libre Caslon Display',serif;font-size:104px;line-height:1;letter-spacing:-3px}}
.ad i{{display:inline-block;width:22px;height:22px;border-radius:50%;background:#e5382c;margin-left:6px}}
.kim{{position:absolute;left:76px;top:290px;font-size:24px;color:rgba(234,242,249,.78);max-width:560px;line-height:1.4}}
.alt{{position:absolute;left:76px;right:76px;bottom:52px;display:flex;justify-content:space-between;font-size:18px;color:rgba(234,242,249,.7);
 border-top:1px solid rgba(234,242,249,.16);padding-top:22px}}
.foto{{position:absolute;right:72px;top:64px;width:400px;height:420px;border-radius:8px;object-fit:cover;box-shadow:0 40px 80px -30px rgba(0,0,0,.7)}}
</style></head><body>
<img class="foto" src="file://{KOK}/public/goruntu/{foto}.jpg">
<div class="ad">Berkay Doğan<i></i></div>
<div class="kim">{kimlik}</div>
<div class="alt"><span>{alt_sol}</span><span>berkaydogan.co</span></div>
</body></html>"""
os.makedirs(os.path.join(KOK, "public/og"), exist_ok=True)
for dil, kimlik, foto, alt in [
    ("tr", "Şair ve yazar. İstanbul.", "0323", "Mürekkep ve Köz · Tasfiye"),
    ("en", "Turkish poet and writer. Istanbul.", "0406", "Mürekkep ve Köz · Tasfiye"),
]:
    h = f"/private/tmp/bogaz-og-{dil}.html"; p = os.path.join(KOK, f"public/og/bogaz-{dil}.png")
    open(h, "w").write(sayfa(kimlik, foto, alt))
    subprocess.run([CHROME, "--headless=new", "--hide-scrollbars", "--force-device-scale-factor=1", "--window-size=1200,630",
                    "--allow-file-access-from-files", "--virtual-time-budget=8000", f"--screenshot={p}", "file://" + h], capture_output=True)
    print(p, os.path.exists(p))
