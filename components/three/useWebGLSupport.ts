"use client";

import { useEffect, useState } from "react";

/**
 * Mendeteksi dukungan WebGL sebelum merender canvas 3D.
 * Mengembalikan null selama pemeriksaan berlangsung.
 */
export function useWebGLSupport(): boolean | null {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const context =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      setSupported(Boolean(context));
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}
