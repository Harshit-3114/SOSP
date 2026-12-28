"use client";

import { useEffect, useRef, useState } from "react";

const clients = [
  { name: "Havells", img: "/images/actual/clients/havells.png", w: 1552, h: 270 },
  { name: "KEI (Wires and Cables)", img: "/images/actual/clients/kei.png", w: 1568, h: 673 },
  { name: "Unistar Universal Cables Ltd.", img: "/images/actual/clients/universal.png", w: 300, h: 59 },
  { name: "Gemscab Cables", img: "/images/actual/clients/gemscab.png", w: 320, h: 129 },
  { name: "SC Sriram", img: "/images/actual/clients/sriram.png", w: 241, h: 50 },
  { name: "Cords", img: "/images/actual/clients/cords.png", w: 120, h: 41 },
  { name: "Venkateshvara Wires (P) Ltd.", img: "/images/actual/clients/venwires.png", w: 500, h: 106 },
  { name: "Anamika", img: "/images/actual/clients/anamika.png", w: 805, h: 625 },
  { name: "Oswal Cables", img: "/images/actual/clients/oswal.png", w: 1620, h: 451 },
  { name: "OC (Olympic Cables)", img: "/images/actual/clients/olympic.svg", w: 810, h: 655 },
  { name: "Finolex J-Power Systems Ltd.", img: "/images/actual/clients/finolex.png", w: 1479, h: 332 },
  { name: "Neelkanth Cables", img: "/images/actual/clients/neelkanth.png", w: 600, h: 522 },
  { name: "LS Cables India Pvt. Ltd.", img: "/images/actual/clients/lscables.png", w: 225, h: 33 },
];

export function LogoCarousel() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);

    const handleMqChange = (e: MediaQueryListEvent) => {
      setReduced(e.matches);
    };
    mq.addEventListener("change", handleMqChange);

    const el = containerRef.current;
    const handlePause = () => setPaused(true);
    const handleResume = () => setPaused(false);
    el?.addEventListener("mouseenter", handlePause);
    el?.addEventListener("mouseleave", handleResume);
    el?.addEventListener("focusin", handlePause);
    el?.addEventListener("focusout", handleResume);

    return () => {
      mq.removeEventListener("change", handleMqChange);
      el?.removeEventListener("mouseenter", handlePause);
      el?.removeEventListener("mouseleave", handleResume);
      el?.removeEventListener("focusin", handlePause);
      el?.removeEventListener("focusout", handleResume);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative ${reduced ? "overflow-visible" : "overflow-hidden"} py-8 [touch-action:pan-y]`}
      tabIndex={0}
      role="region"
      aria-label="Our clients (pauses on hover or focus)"
    >
      <div
        className={`logo-track flex gap-4 items-center${paused ? " paused" : ""}${reduced ? " logo-track-static" : ""}`}
      >
        {[...clients, ...clients].map((client, i) => (
          <div
            key={i}
            aria-hidden={i >= clients.length || undefined}
            className="inline-flex items-center gap-3 h-16 px-6 rounded-xl bg-white border border-border-gray text-primary shadow-sm font-semibold text-sm shrink-0"
          >
            <img src={client.img} alt={i >= clients.length ? "" : client.name} width={client.w} height={client.h} loading="lazy" className="h-8 w-auto object-contain" />
            <span>{client.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
