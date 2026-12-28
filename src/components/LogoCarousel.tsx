"use client";

import { motion, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef } from "react";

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
  const x = useMotionValue(0);
  const paused = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);
  const lastHalfWidthRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const startAnimation = () => {
      if (mq.matches) return;
      if (paused.current) return;
      if (containerRef.current) {
        const track = containerRef.current.firstChild as HTMLElement;
        if (track) {
          const halfWidth = track.scrollWidth / 2;
          if (!halfWidth) return;
          lastHalfWidthRef.current = halfWidth;
          const current = x.get();
          const start = ((current % halfWidth) - halfWidth) % halfWidth;
          if (start !== current) x.set(start);
          if (controlsRef.current) controlsRef.current.stop();
          const remainingDistance = halfWidth - Math.abs(start);
          controlsRef.current = animate(x, [start, -halfWidth], {
            duration: 20 * (remainingDistance / halfWidth),
            ease: "linear",
            onComplete: () => {
              if (!paused.current) startAnimation();
            },
          });
        }
      }
    };

    startAnimation();

    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!containerRef.current) return;
        const track = containerRef.current.firstChild as HTMLElement;
        if (!track) return;
        const halfWidth = track.scrollWidth / 2;
        if (!halfWidth) return;
        if (Math.abs(halfWidth - lastHalfWidthRef.current) <= 1) return;
        lastHalfWidthRef.current = halfWidth;
        startAnimation();
      }, 150);
    };
    const observer = new ResizeObserver(handleResize);
    if (containerRef.current) observer.observe(containerRef.current);

    const handlePause = () => {
      paused.current = true;
      if (controlsRef.current) controlsRef.current.stop();
    };
    const handleResume = () => {
      paused.current = false;
      startAnimation();
    };

    const handleMqChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        controlsRef.current?.stop();
      } else if (!paused.current) {
        startAnimation();
      }
    };
    mq.addEventListener("change", handleMqChange);

    const el = containerRef.current;
    el?.addEventListener("mouseenter", handlePause);
    el?.addEventListener("mouseleave", handleResume);
    el?.addEventListener("focusin", handlePause);
    el?.addEventListener("focusout", handleResume);

    return () => {
      mq.removeEventListener("change", handleMqChange);
      clearTimeout(resizeTimer);
      observer.disconnect();
      controlsRef.current?.stop();
      el?.removeEventListener("mouseenter", handlePause);
      el?.removeEventListener("mouseleave", handleResume);
      el?.removeEventListener("focusin", handlePause);
      el?.removeEventListener("focusout", handleResume);
    };
  }, [x]);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden py-8 [touch-action:pan-y]"
      tabIndex={0}
      role="region"
      aria-label="Our clients (pauses on hover or focus)"
    >
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surface-container-lowest to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-surface-container-lowest to-transparent z-10 pointer-events-none" />
      <motion.div
        className="flex gap-4 items-center"
        style={{ x }}
      >
        {[...clients, ...clients].map((client, i) => (
          <div
            key={i}
            aria-hidden={i >= clients.length || undefined}
            className="inline-flex items-center gap-3 h-16 px-6 rounded-xl bg-surface-container-low border border-border-gray/50 text-on-surface-variant font-semibold text-sm shrink-0"
          >
            <img src={client.img} alt={i >= clients.length ? "" : client.name} width={client.w} height={client.h} loading="lazy" className="h-8 w-auto object-contain" />
            <span>{client.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
