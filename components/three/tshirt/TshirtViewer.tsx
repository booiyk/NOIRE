"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useWebGLSupport } from "../useWebGLSupport";
import type { HeroMode } from "./hero-config";

const TshirtStage = dynamic(() => import("./TshirtStage"), {
  ssr: false,
  loading: () => <TshirtSkeleton />,
});

interface TshirtViewerProps {
  mode: HeroMode;
  className?: string;
  fallbackImage?: string;
  fallbackAlt?: string;
}

function TshirtSkeleton() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <span className="block h-8 w-8 animate-spin rounded-full border border-ink/15 border-t-ink/70" />
        <span className="label text-ash">Memuat kaos 3D</span>
      </div>
    </div>
  );
}

/**
 * Bingkai kaos 3D di hero: deteksi WebGL, pemuatan lambat, gambaran alternatif,
 * tombol mode animasi, serta berhenti saat hero tidak terlihat atau tab tidak aktif.
 */
export function TshirtViewer({
  mode,
  className = "",
  fallbackImage = "/images/tee-2.jpg",
  fallbackAlt = "Kaos hitam NOIRÉ dalam monokrom",
}: TshirtViewerProps) {
  const supported = useWebGLSupport();
  const reduced = useReducedMotion() ?? false;
  const containerRef = useRef<HTMLDivElement>(null);

  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [lowDetail, setLowDetail] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setLowDetail(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: "120px", threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabVisible(document.visibilityState === "visible");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const active = inView && tabVisible;

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {supported !== true && (
        <div className="absolute inset-0">
          <Image
            src={fallbackImage}
            alt={fallbackAlt}
            fill
            preload
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="photo object-cover"
          />
          {supported === false && (
            <span className="label absolute bottom-4 left-4 bg-paper/80 px-3 py-2 text-ink/60 backdrop-blur">
              3D tidak tersedia — tampilan editorial
            </span>
          )}
        </div>
      )}

      {supported === true && (
        <>
          <TshirtStage
            mode={mode}
            reducedMotion={reduced}
            lowDetail={lowDetail}
            active={active}
          />

          {/* Petunjuk dan badge */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 sm:p-4">
            <span className="label-sm flex items-center gap-1.5 whitespace-nowrap bg-paper/85 px-2.5 py-2 text-ink/60 backdrop-blur-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M4 12a8 8 0 1 1 2.6 5.9"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
                <path d="M4 6.5V12h5.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              Seret untuk memutar
            </span>
            <span className="label hidden whitespace-nowrap bg-paper/85 px-3 py-2 text-ink/45 backdrop-blur-sm sm:block">
              3D waktu nyata
            </span>
          </div>
        </>
      )}

      {/* Sudut bingkai tipis sebagai penanda area interaksi */}
      <span aria-hidden className="pointer-events-none absolute left-0 top-0 h-4 w-px bg-ink/25" />
      <span aria-hidden className="pointer-events-none absolute left-0 top-0 h-px w-4 bg-ink/25" />
      <span aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-4 w-px bg-ink/25" />
      <span aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-px w-4 bg-ink/25" />
    </div>
  );
}
