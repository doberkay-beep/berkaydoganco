"use client";

import { useEffect } from "react";

/* Tek indirme bağlantısı sayfalarında tarayıcı tarafı yedek yönlendirme.
   Asıl yönlendirme vercel.json'da user-agent'a göre yapılır; bu, oraya düşmeyen durumlar için. */
export function CihazaGore({ ios, mac, android, windows }: { ios?: string; mac?: string; android?: string; windows?: string }) {
  useEffect(() => {
    const ua = navigator.userAgent;
    const ipad = /macintosh/i.test(ua) && navigator.maxTouchPoints > 1;
    let hedef: string | undefined;
    if (/android/i.test(ua)) hedef = android;
    else if (/iphone|ipad|ipod/i.test(ua) || ipad) hedef = ios;
    else if (/macintosh/i.test(ua)) hedef = mac;
    else if (/windows/i.test(ua)) hedef = windows;
    if (hedef) location.replace(hedef);
  }, [ios, mac, android, windows]);
  return null;
}
