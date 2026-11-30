import * as THREE from "three";

export type GarmentVariant = "silhouette" | "outerwear" | "tailored" | "tshirt";

export type TubeVariant = Exclude<GarmentVariant, "tshirt">;

interface VariantProfile {
  /** Radius dasar per tinggi (0 = atas, 1 = bawah) */
  radius: (s: number) => number;
  /** Kedalaman lipatan kain */
  foldDepth: number;
  /** Jumlah lipatan vertikal */
  foldCount: number;
  /** Puntiran silinder dari atas ke bawah */
  twist: number;
  /** Rasio sumbu Z terhadap X (potongan elips) */
  squash: number;
  color: string;
  roughness: number;
}

const profiles: Record<TubeVariant, VariantProfile> = {
  silhouette: {
    radius: (s) => {
      const waist = 0.54 - 0.10 * Math.exp(-Math.pow((s - 0.42) / 0.14, 2));
      const flare = 0.34 * Math.pow(s, 2.5);
      return waist + flare;
    },
    foldDepth: 0.042,
    foldCount: 10,
    twist: 0.5,
    squash: 0.74,
    color: "#0d0d0d",
    roughness: 0.52,
  },
  outerwear: {
    radius: (s) => 0.60 + 0.13 * Math.sin(s * Math.PI * 0.55) - 0.05 * Math.pow(s, 2.2),
    foldDepth: 0.03,
    foldCount: 7,
    twist: 0.22,
    squash: 0.68,
    color: "#141414",
    roughness: 0.62,
  },
  tailored: {
    radius: (s) => 0.48 + 0.06 * Math.sin(s * Math.PI * 0.8) + 0.12 * Math.pow(s, 2.8),
    foldDepth: 0.024,
    foldCount: 13,
    twist: 0.16,
    squash: 0.78,
    color: "#111111",
    roughness: 0.46,
  },
};

const RADIAL_SEGMENTS = 88;
const VERTICAL_SEGMENTS = 116;
const HEIGHT = 3.1;

/**
 * Membuat geometri "siluet pakaian" secara parametrik:
 * sebuah tabung berprofil dengan lipatan kain, puntiran halus,
 * dan potongan elips agar terasa seperti tubuh, bukan silinder.
 */
export function createGarmentGeometry(variant: TubeVariant): THREE.BufferGeometry {
  const profile = profiles[variant];
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i <= VERTICAL_SEGMENTS; i += 1) {
    const s = i / VERTICAL_SEGMENTS;

    for (let j = 0; j <= RADIAL_SEGMENTS; j += 1) {
      const t = j / RADIAL_SEGMENTS;
      const angle = t * Math.PI * 2 + s * profile.twist;

      const base = profile.radius(s);
      const fold =
        Math.sin(angle * profile.foldCount + s * 3.4) * profile.foldDepth * (0.3 + s * 1.5) +
        Math.sin(angle * (profile.foldCount * 2.1) - s * 2.2) * profile.foldDepth * 0.35;

      const radius = base + fold;

      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius * profile.squash;
      const y = HEIGHT / 2 - s * HEIGHT;

      positions.push(x, y, z);
      uvs.push(t, 1 - s);
    }
  }

  const stride = RADIAL_SEGMENTS + 1;

  for (let i = 0; i < VERTICAL_SEGMENTS; i += 1) {
    for (let j = 0; j < RADIAL_SEGMENTS; j += 1) {
      const a = i * stride + j;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      indices.push(a, c, b);
      indices.push(b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();

  return geometry;
}

export function getVariantColor(variant: GarmentVariant): string {
  if (variant === "tshirt") return "#101010";
  return profiles[variant].color;
}

export function getVariantRoughness(variant: GarmentVariant): number {
  if (variant === "tshirt") return 0.54;
  return profiles[variant].roughness;
}
