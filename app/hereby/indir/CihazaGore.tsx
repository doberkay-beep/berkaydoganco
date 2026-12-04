"use client";

import { useEffect } from "react";

export function CihazaGore({ ios, android }: { ios: string; android: string }) {
  useEffect(() => {
    const ua = navigator.userAgent;
    if (/android/i.test(ua)) location.replace(android);
    else if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) location.replace(ios);
  }, [ios, android]);
  return null;
}
