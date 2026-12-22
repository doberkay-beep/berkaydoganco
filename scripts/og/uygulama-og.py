#!/usr/bin/env python3
"""Uygulama paylaşım kartları (1200x630, Boğaz mavisi): public/{nowby,hereby,frameby}/paylasim-{tr,en}.jpg
Kullanım: python3 scripts/og/uygulama-og.py"""
import os, subprocess, tempfile
KOK=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"; T=tempfile.mkdtemp()
P='<defs><radialGradient id="p"><stop offset=".4" stop-color="#3fb8c0" stop-opacity=".8"/><stop offset="1" stop-color="#3fb8c0" stop-opacity="0"/></radialGradient></defs>'
an=''.join(f'<g opacity=".72"><rect x="{x-4}" y="{y}" width="8" height="{365-y}" rx="4"/><circle cx="{x}" cy="{y}" r="8"/></g>' for x,y in ((143,313),(179,281),(215,301),(297,293),(333,269),(369,317)))
NOWBY=f'<svg viewBox="100 105 312 275" class="iz">{P}<circle cx="256" cy="211" r="62" fill="url(#p)"/><g fill="none" stroke="#EAF2F9" stroke-width="10" stroke-linecap="round"><path d="M176,163 A103,103 0 0 1 336,163" opacity=".5"/><path d="M208,183 A62,62 0 0 1 304,183" opacity=".85" stroke-width="11"/></g><g fill="#EAF2F9"><rect x="116" y="357" width="280" height="8" rx="4" opacity=".6"/>{an}<rect x="249" y="225" width="14" height="143" rx="7"/></g><circle cx="256" cy="211" r="26" fill="#fff"/></svg>'
HEREBY='''<svg viewBox="230 345 600 490" class="iz"><defs><radialGradient id="p"><stop offset=".4" stop-color="#3fb8c0" stop-opacity=".75"/><stop offset="1" stop-color="#3fb8c0" stop-opacity="0"/></radialGradient></defs>
<circle cx="695" cy="636" r="190" fill="url(#p)" opacity=".8"/>
<g fill="#EAF2F9"><rect x="240" y="355" width="460" height="34" rx="17" opacity=".5"/><rect x="240" y="480" width="310" height="34" rx="17" opacity=".72"/><rect x="240" y="605" width="345" height="34" rx="17" opacity=".96"/></g>
<circle cx="695" cy="636" r="68" fill="#fff"/></svg>'''
FRAMEBY=f'<div class="kare"><img src="file://{KOK}/public/frameby/kareler/iph-20240418-051.jpg"></div>'
KART={
 "nowby":(NOWBY,"Radyoda şu an ne çalıyor?","What is playing on the radio right now?","iPhone · iPad · Mac · Apple TV · Android · Windows"),
 "hereby":(HEREBY,"Düşünceni bir yere bırak.","Leave a thought in a place.","iPhone · Apple Watch · Android"),
 "frameby":(FRAMEBY,"Bir şehrin karesi, o anın radyosu.","A frame of a city, the radio of that moment.","iPhone · iPad · Mac · Apple TV · Android"),
}
for ad,(iz,tr,en,cihaz) in KART.items():
  for dil,s in (("tr",tr),("en",en)):
    h=f'''<!doctype html><html lang={dil}><meta charset=utf-8><link href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=Libre+Caslon+Text:ital@1&family=Libre+Franklin:wght@600&display=block" rel="stylesheet"><style>
body{{margin:0;width:1200px;height:630px;overflow:hidden;position:relative;color:#EAF2F9;background:radial-gradient(ellipse 70% 120% at 88% 0%,rgba(63,184,192,.7),rgba(63,184,192,0) 70%),radial-gradient(ellipse 80% 140% at 8% 0%,rgba(46,111,167,.9),rgba(46,111,167,0) 75%),linear-gradient(180deg,#1b4f80,#0f2a49 58%,#0b1a2e)}}
.gren{{position:absolute;inset:0;opacity:.25}} .iz{{position:absolute;right:84px;top:0;bottom:60px;margin:auto 0;width:380px;height:380px;overflow:visible}}
.kare{{position:absolute;right:64px;top:92px;width:470px;height:388px;padding:14px;box-sizing:border-box;background:linear-gradient(#EAF2F9,#EAF2F9) 0 0/64px 6px,linear-gradient(#EAF2F9,#EAF2F9) 0 0/6px 64px,linear-gradient(#EAF2F9,#EAF2F9) 100% 0/64px 6px,linear-gradient(#EAF2F9,#EAF2F9) 100% 0/6px 64px,linear-gradient(#EAF2F9,#EAF2F9) 0 100%/64px 6px,linear-gradient(#EAF2F9,#EAF2F9) 0 100%/6px 64px,linear-gradient(#EAF2F9,#EAF2F9) 100% 100%/64px 6px,linear-gradient(#EAF2F9,#EAF2F9) 100% 100%/6px 64px;background-repeat:no-repeat}}
.kare img{{width:100%;height:100%;object-fit:cover;display:block}}
.sol{{position:absolute;left:76px;top:0;bottom:70px;width:560px;display:flex;flex-direction:column;justify-content:center}}
h1{{margin:0;font:400 {132 if ad=="frameby" else 156}px/1 "Libre Caslon Display";letter-spacing:-.015em}} h1 i{{color:#E5382C;font-style:normal}}
p{{margin:30px 0 0 4px;font:italic 400 38px/1.3 "Libre Caslon Text";text-wrap:balance}}
.alt{{position:absolute;left:80px;right:80px;bottom:44px;font:600 21px "Libre Franklin";color:rgba(234,242,249,.78);display:flex;justify-content:space-between}}</style>
<svg class="gren" width="1200" height="630"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .35 0"/></filter><rect width="100%" height="100%" filter="url(#g)"/></svg>
{iz}<div class="sol"><h1>{ad}<i>.</i></h1><p>{s}</p></div><div class="alt"><span>{cihaz}</span><span>berkaydogan.co</span></div>'''
    f=f"{T}/{ad}-{dil}.html"; png=f"{T}/{ad}-{dil}.png"; jpg=f"{KOK}/public/{ad}/paylasim-{dil}.jpg"; open(f,"w").write(h)
    subprocess.run([CH,"--headless=new","--disable-gpu","--hide-scrollbars","--force-device-scale-factor=1","--allow-file-access-from-files",f"--user-data-dir={T}/p","--virtual-time-budget=8000","--window-size=1200,630",f"--screenshot={png}","file://"+f],stderr=subprocess.DEVNULL,timeout=90)
    subprocess.run(["sips","-s","format","jpeg","-s","formatOptions","88",png,"--out",jpg],stdout=subprocess.DEVNULL); print(jpg,os.path.getsize(jpg))
