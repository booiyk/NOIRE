export type HeroMode = "walk" | "wind" | "rotate" | "still";

export interface HeroModePreset {
  label: string;
  /** Pengali gerak jalan */
  walk: number;
  /** Pengali kekuatan angin */
  wind: number;
  /** Apakah objek berputar otomatis */
  rotate: boolean;
}

export interface TshirtConfig {
  model: { url: string | null; scale: number; rotationY: number };
  appearance: {
    color: string;
    roughness: number;
    sheen: number;
    sheenColor: string;
    sheenRoughness: number;
    clearcoat: number;
    envMapIntensity: number;
    normalScale: number;
    bumpScale: number;
    weaveRepeat: number;
    seamDarkness: number;
    washedStrength: number;
  };
  silhouette: {
    height: number;
    shoulder: number;
    depth: number;
    shoulderDrop: number;
    boxiness: number;
    sleeveLength: number;
    sleeveDroop: number;
    sleeveForward: number;
    hemCurve: number;
    wrinkle: number;
  };
  walk: {
    period: number;
    bob: number;
    sway: number;
    hipTilt: number;
    shoulderTwist: number;
    armSwing: number;
    lag: number;
  };
  cloth: {
    rows: number;
    cols: number;
    rowsLow: number;
    colsLow: number;
    gravity: number;
    damping: number;
    iterations: number;
    stiffness: number;
    bendStiffness: number;
    wind: number;
    timestep: number;
    maxSubsteps: number;
    /** Penahan bentuk badan tak terlihat (1 = kaku, 0 = kain bebas). */
    keeper: number;
    /** Kekuatan penahan di hem, lebih kecil agar hem tetap bergerak. */
    keeperHem: number;
    /** Simpangan maksimum kain dari bentuk aslinya (satuan scene). */
    maxDisplacement: number;
  };
  rotation: { speed: number; resumeDelay: number };
  quality: { dprMax: number; dprMobile: number; lowFps: number; normalRefresh: number };
  modes: Record<HeroMode, HeroModePreset>;
}

/**
 * Satu tempat untuk semua parameter kaos 3D di hero.
 * Ubah angka di sini; tidak perlu menyentuh geometri, solver, atau material.
 */
export const HERO_TSHIRT: TshirtConfig = {
  model: {
    /**
     * Ganti dengan model sendiri: simpan berkas .glb di `public/models/`
     * lalu tulis url-nya di sini, mis. "/models/tshirt.glb".
     * Bila null, dipakai geometri kaos parametrik bawaan proyek.
     */
    url: null,
    scale: 1,
    rotationY: 0,
  },

  appearance: {
    /** Washed black: sedikit pudar, bukan hitam pekat. */
    color: "#151517",
    roughness: 0.9,
    sheen: 0.3,
    sheenColor: "#8b8b8b",
    sheenRoughness: 0.85,
    clearcoat: 0,
    envMapIntensity: 1.05,
    normalScale: 0.95,
    bumpScale: 0.024,
    /** Ulangan tenunan kain pada UV. */
    weaveRepeat: 34,
    /** Seberapa gelap garis jahitan dibanding kain (1 = sama). */
    seamDarkness: 0.66,
    /** Seberapa kuat variasi warna "washed". */
    washedStrength: 0.04,
  },

  silhouette: {
    /** Tinggi total kaos dalam satuan scene. */
    height: 0.64,
    /** Lebar bahu (setengah lebar). */
    shoulder: 0.235,
    /** Ketebalan badan depan-belakang (setengah). */
    depth: 0.138,
    /** Bahu jatuh di tepi. */
    shoulderDrop: 0.028,
    /** Kebulatan penampang: 2 = elips, 3–4 = kotak (boxy fit). */
    boxiness: 3.1,
    /** Panjang lengan. */
    sleeveLength: 0.115,
    /** Sudut lengan ke bawah (radian). */
    sleeveDroop: 0.22,
    /** Sudut lengan ke depan (radian). */
    sleeveForward: 0.16,
    /** Melengkung halus pada hem. */
    hemCurve: 0.012,
    /** Kerut kain statis agar tidak terlihat seperti plastik. */
    wrinkle: 0.0016,
  },

  walk: {
    /** Satu siklus langkah (detik). */
    period: 1.15,
    /** Naik-turun badan. */
    bob: 0.013,
    /** Goyang pinggul ke samping. */
    sway: 0.017,
    /** Miring badan mengikuti goyang. */
    hipTilt: 0.022,
    /** Putaran tipis bahu. */
    shoulderTwist: 0.014,
    /** Ayunan lengan bergantian (radian). */
    armSwing: 0.17,
    /** Seberapa kuat inersia kain tertinggal dari badan. */
    lag: 0.7,
  },

  cloth: {
    /** Resolusi grid badan; turunkan bila ponsel lambat. */
    rows: 36,
    cols: 60,
    rowsLow: 24,
    colsLow: 40,
    /** Gravitasi scene (bukan 9,8 m/s² asli). */
    gravity: 1.6,
    /** Peredam kecepatan 0–1. */
    damping: 0.978,
    /** Iterasi constraint per langkah. */
    iterations: 4,
    /** Kekakuan jahitan struktur. */
    stiffness: 0.95,
    /** Kekakuan lipatan (constraint jarak 2 sel). */
    bendStiffness: 0.36,
    /** Kekuatan angin dasar. */
    wind: 0.9,
    /** Langkah waktu tetap. */
    timestep: 1 / 60,
    maxSubsteps: 3,
    /** Penahan bentuk badan tak terlihat (1 = kaku, 0 = kain bebas). */
    keeper: 0.45,
    /** Kekuatan penahan di hem, lebih kecil agar hem tetap bergerak. */
    keeperHem: 0.12,
    maxDisplacement: 0.036,
  },

  rotation: {
    /** 360° dalam 8 detik. */
    speed: (Math.PI * 2) / 8,
    /** Berhenti saat disentuh, lanjut setelah 2 detik diam. */
    resumeDelay: 2,
  },

  quality: {
    dprMax: 2,
    dprMobile: 1.5,
    /** Di bawah FPS ini, simulasi diganti gelombang shader. */
    lowFps: 45,
    /** Berapa frame dinormalkan ulang. */
    normalRefresh: 2,
  },

  modes: {
    walk: { label: "Jalan", walk: 1, wind: 1, rotate: true },
    wind: { label: "Angin", walk: 0.28, wind: 3.2, rotate: true },
    rotate: { label: "Putar", walk: 0.3, wind: 0.8, rotate: true },
    still: { label: "Diam", walk: 0, wind: 0.18, rotate: false },
  },
};
