"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useWebGLSupport } from "./useWebGLSupport";
import type { GarmentVariant } from "./garment-geometry";

const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
  loading: () => <SceneSkeleton />,
});

interface Viewer3DProps {
  variant?: GarmentVariant;
  className?: string;
  /** Fallback gambar bila perangkat tidak mendukung WebGL */
  fallbackImage?: string;
  fallbackAlt?: string;
  showHint?: boolean;
  label?: string;
  priority?: boolean;
}

function SceneSkeleton() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <span className="block h-8 w-8 animate-spin rounded-full border border-ink/15 border-t-ink/70" />
        <span className="label text-ash">Memuat objek 3D</span>
      </div>
    </div>
  );
}

/**
 * Bingkai tampilan 3D interaktif dengan deteksi WebGL,
 * indikator pemuatan, dan gambar alternatif.
 */
export function Viewer3D({
  variant = "silhouette",
  className = "",
  fallbackImage = "/images/editorial-02.jpg",
  fallbackAlt = "Siluet editorial NOIRÉ",
  showHint = true,
  label = "Seret untuk memutar",
  priority = false,
}: Viewer3DProps) {
  const supported = useWebGLSupport();
  const reduced = useReducedMotion() ?? false;
  const [isNarrow, setIsNarrow] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsNarrow(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Fallback: ditampilkan sebelum WebGL terdeteksi atau bila tidak didukung */}
      {supported !== true && (
        <div className="absolute inset-0">
          <Image
            src={fallbackImage}
            alt={fallbackAlt}
            fill
            preload={priority}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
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
          <Scene3D
            variant={variant}
            autoRotate
            reducedMotion={reduced}
            quality={isNarrow ? "low" : "high"}
          />
          {showHint && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-start gap-2 p-3 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:p-6">
              <span className="label flex items-center gap-2 whitespace-nowrap bg-paper/85 px-3 py-2 text-ink/60 backdrop-blur-sm">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M4 12a8 8 0 1 1 2.6 5.9"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                  <path d="M4 6.5V12h5.4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
                {label}
              </span>
              <span className="label hidden whitespace-nowrap bg-paper/85 px-3 py-2 text-ink/45 backdrop-blur-sm sm:block">
                3D waktu nyata
              </span>
            </div>
          )}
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
