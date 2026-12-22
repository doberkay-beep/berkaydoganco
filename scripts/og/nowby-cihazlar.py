#!/usr/bin/env python3
"""nowby sayfasının cihaz sahnesi (2400x1240, saydam): public/nowby/cihazlar-2{,-en}.webp
Kullanım: python3 scripts/og/nowby-cihazlar.py <ekran-klasoru>   (tv|mac|ipad|tel-{tr,en}.png; radyo sayısı satırı silinmiş 2.0 ekranları)"""
import os, subprocess, sys
KOK=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); E=os.path.abspath(sys.argv[1])
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for dil,ek in (("tr",""),("en","-en")):
    h=f"""<!doctype html><meta charset=utf-8><style>
body{{margin:0;width:2400px;height:1240px;position:relative;overflow:hidden;background:transparent}}
.c{{position:absolute;background:#05090f;box-shadow:0 0 0 2px rgba(234,242,249,.2),0 50px 90px rgba(0,0,0,.5);overflow:hidden}} .c img{{display:block;width:100%}}
</style>
<div class=c style="left:740px;top:30px;width:1440px;padding:12px;border-radius:20px"><img style="border-radius:10px" src="file://{E}/tv-{dil}.png"></div>
<div style="position:absolute;left:1130px;top:868px;width:260px;height:14px;border-radius:8px;background:#1b2a3d"></div>
<div class=c style="left:70px;top:560px;width:850px;padding:16px;border-radius:26px 26px 6px 6px"><img style="border-radius:12px" src="file://{E}/mac-{dil}.png"></div>
<div style="position:absolute;left:0px;top:1122px;width:1022px;height:24px;border-radius:4px 4px 26px 26px;background:linear-gradient(180deg,#c9d5e0,#7f8fa1)"></div>
<div class=c style="left:1500px;top:530px;width:470px;padding:16px;border-radius:42px"><img style="border-radius:28px" src="file://{E}/ipad-{dil}.png"></div>
<div class=c style="left:2040px;top:560px;width:270px;padding:11px;border-radius:54px"><img style="border-radius:44px" src="file://{E}/tel-{dil}.png"></div>"""
    f=os.path.join(E,"_s.html"); p=os.path.join(E,f"sahne-{dil}.png"); open(f,"w").write(h)
    subprocess.run([CH,"--headless=new","--disable-gpu","--hide-scrollbars","--force-device-scale-factor=1","--default-background-color=00000000","--allow-file-access-from-files",f"--user-data-dir={E}/_prof","--virtual-time-budget=6000","--window-size=2400,1240",f"--screenshot={p}","file://"+f],stderr=subprocess.DEVNULL,timeout=90)
    print(p,os.path.exists(p))
