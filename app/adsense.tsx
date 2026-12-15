"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdSense() {
  const requested = useRef(false);

  useEffect(() => {
    if (requested.current) return;
    requested.current = true;

    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch (error) {
      console.error("AdSense ad request could not be initialized.", error);
    }
  }, []);

  return (
    <aside
      aria-label="Advertisement"
      style={{
        width: "min(100% - 32px, 1100px)",
        minHeight: "90px",
        margin: "24px auto",
      }}
    >
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9405350258891799"
        crossOrigin="anonymous"
        strategy="afterInteractive"
      />
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-9405350258891799"
        data-ad-slot="1423339757"
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
