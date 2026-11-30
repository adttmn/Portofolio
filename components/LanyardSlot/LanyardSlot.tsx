"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { copy } from "../../app/copy";
import { setLanyardMoving } from "../../lib/lanyard-motion";

const Lanyard = dynamic(() => import("../Lanyard/Lanyard"), { ssr: false });

export default function LanyardSlot() {
  const [heavyReady, setHeavyReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isPhone, setIsPhone] = useState(false);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 900px)");
    const phone = window.matchMedia("(max-width: 650px)");
    const sync = () => {
      setIsMobile(mobile.matches);
      setIsPhone(phone.matches);
    };
    sync();
    mobile.addEventListener("change", sync);
    phone.addEventListener("change", sync);

    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => setHeavyReady(true), {
        timeout: 1500,
      });
      return () => {
        window.cancelIdleCallback(id);
        mobile.removeEventListener("change", sync);
        phone.removeEventListener("change", sync);
      };
    }
    const id = globalThis.setTimeout(() => setHeavyReady(true), 400);
    return () => {
      globalThis.clearTimeout(id);
      mobile.removeEventListener("change", sync);
      phone.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div className="lanyard-shell">
      <div className="lanyard">
        <div className="lanyard-fallback" aria-hidden="true">
          <Image
            src="/praditya.webp"
            alt=""
            width={240}
            height={290}
            priority
          />
        </div>
        {heavyReady && (
          <Lanyard
            frontImage="/praditya.webp"
            backImage="/lanyard-back.webp"
            strapImage="/lanyard-strap.webp"
            size={isPhone ? 0.24 : isMobile ? 0.6 : 0.38}
            strapLength={isMobile ? 3 : 1}
            anchor="center"
            strapColor="#000000"
            cardColor="#ffffff"
            metal="silver"
            breeze={0}
            intro
            onMotionChange={setLanyardMoving}
          />
        )}
      </div>
      <span className="sr-only">
        <span className="lang-id">{copy.id.lanyardAlt}</span>
        <span className="lang-en">{copy.en.lanyardAlt}</span>
      </span>
      <span className="lanyard-hint">
        <span className="lang-id">{copy.id.lanyardHint}</span>
        <span className="lang-en">{copy.en.lanyardHint}</span>
      </span>
    </div>
  );
}
