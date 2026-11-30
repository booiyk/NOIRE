import * as THREE from "three";
import { HERO_TSHIRT } from "./hero-config";

/**
 * Geometri kaos parametrik + panel partikel untuk simulasi kain.
 *
 * Badan dibuat sebagai bidang silinder tertutup (bahu → dada → pinggang → hem)
 * dengan penampang superellips agar terlihat boxy. Lengan dibuat sebagai tabung
 * pendek yang ditempel di bahu. Setiap panel menyimpan posisi istirahat, status
 * pin, dan constraint jarak; solver menulis hasilnya langsung ke atribut posisi
 * geometri sehingga tidak ada penyalinan per frame.
 */

const S = HERO_TSHIRT.silhouette;
const C = HERO_TSHIRT.cloth;

export interface ClothPanel {
  geometry: THREE.BufferGeometry;
  rest: Float32Array;
  position: Float32Array;
  previous: Float32Array;
  pin: Uint8Array;
  pinTarget: Float32Array;
  restMinY: number;
  restMaxY: number;
  constraints: {
    a: Uint16Array;
    b: Uint16Array;
    rest: Float32Array;
    stiff: Float32Array;
  };
}

export interface GarmentPanels {
  body: ClothPanel;
  sleeves: { panel: ClothPanel; anchor: THREE.Vector3; sign: 1 | -1 }[];
}

interface ProfilePoint {
  v: number;
  y: number;
  rx: number;
  rz: number;
}

/** Profil badan: leher → bahu → dada → pinggang → hem. */
const PROFILE: ProfilePoint[] = [
  { v: 0.0, y: 0.655, rx: 0.098, rz: 0.07 },
  { v: 0.045, y: 0.651, rx: 0.118, rz: 0.082 },
  { v: 0.11, y: 0.643, rx: 0.19, rz: 0.115 },
  { v: 0.17, y: 0.634, rx: S.shoulder, rz: S.depth },
  { v: 0.34, y: 0.545, rx: S.shoulder + 0.003, rz: S.depth + 0.002 },
  { v: 0.62, y: 0.34, rx: S.shoulder, rz: S.depth },
  { v: 0.85, y: 0.15, rx: S.shoulder + 0.003, rz: S.depth + 0.003 },
  { v: 1.0, y: 0.02, rx: S.shoulder + 0.007, rz: S.depth + 0.005 },
];

function sampleProfile(v: number): { y: number; rx: number; rz: number } {
  for (let index = 1; index < PROFILE.length; index += 1) {
    const prev = PROFILE[index - 1];
    const next = PROFILE[index];
    if (v <= next.v) {
      const t = (v - prev.v) / Math.max(next.v - prev.v, 1e-6);
      const eased = t * t * (3 - 2 * t);
      return {
        y: prev.y + (next.y - prev.y) * eased,
        rx: prev.rx + (next.rx - prev.rx) * eased,
        rz: prev.rz + (next.rz - prev.rz) * eased,
      };
    }
  }
  const last = PROFILE[PROFILE.length - 1];
  return { y: last.y, rx: last.rx, rz: last.rz };
}

/** Superelips: penampang kotak dengan sudut membulat. */
function superellipse(theta: number, power: number): [number, number] {
  const ct = Math.cos(theta);
  const st = Math.sin(theta);
  const exponent = 2 / power;
  const sx = Math.sign(ct) * Math.pow(Math.abs(ct), exponent);
  const sz = Math.sign(st) * Math.pow(Math.abs(st), exponent);
  return [sx, sz];
}

function clothNoise(a: number, b: number): number {
  return Math.sin(a * 2.7 + b * 1.3) * 0.6 + Math.sin(b * 3.9 - a * 0.7) * 0.4;
}


function restRange(rest: Float32Array) {
  let min = Infinity;
  let max = -Infinity;
  for (let index = 1; index < rest.length; index += 3) {
    min = Math.min(min, rest[index]);
    max = Math.max(max, rest[index]);
  }
  return { restMinY: min === Infinity ? 0 : min, restMaxY: max === -Infinity ? 0 : max };
}

function addConstraint(
  list: { a: number[]; b: number[]; rest: number[]; stiff: number[] },
  rest: Float32Array,
  i: number,
  j: number,
  stiff: number,
) {
  if (i === j) return;
  const dx = rest[j * 3] - rest[i * 3];
  const dy = rest[j * 3 + 1] - rest[i * 3 + 1];
  const dz = rest[j * 3 + 2] - rest[i * 3 + 2];
  list.a.push(i);
  list.b.push(j);
  list.rest.push(Math.hypot(dx, dy, dz));
  list.stiff.push(stiff);
}

function buildConstraints(rows: number, cols: number, wrapU: boolean) {
  const list: { a: number[]; b: number[]; rest: number[]; stiff: number[] } = {
    a: [],
    b: [],
    rest: [],
    stiff: [],
  };
  return (rest: Float32Array) => {
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        const i = row * cols + col;

        if (wrapU || col < cols - 1) {
          const right = row * cols + ((col + 1) % cols);
          addConstraint(list, rest, i, right, C.stiffness);
        }
        if (row < rows - 1) {
          addConstraint(list, rest, i, (row + 1) * cols + col, C.stiffness);
        }
        if (col + 2 < cols) {
          addConstraint(list, rest, i, row * cols + col + 2, C.bendStiffness);
        }
        if (row + 2 < rows) {
          addConstraint(list, rest, i, (row + 2) * cols + col, C.bendStiffness);
        }
      }
    }

    return {
      a: Uint16Array.from(list.a),
      b: Uint16Array.from(list.b),
      rest: Float32Array.from(list.rest),
      stiff: Float32Array.from(list.stiff),
    };
  };
}

function buildGeometry(
  rows: number,
  cols: number,
  wrapU: boolean,
  positions: Float32Array,
  uvs: Float32Array,
  colors: Float32Array,
) {
  const indices: number[] = [];

  for (let row = 0; row < rows - 1; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      if (!wrapU && col === cols - 1) continue;
      const nextCol = (col + 1) % cols;
      const a = row * cols + col;
      const b = row * cols + nextCol;
      const c = (row + 1) * cols + col;
      const d = (row + 1) * cols + nextCol;
      // Use outward-facing triangles for consistent cloth lighting.
      indices.push(a, b, c, b, d, c);
    }
  }

  const geometry = new THREE.BufferGeometry();
  const position = new THREE.BufferAttribute(positions, 3);
  position.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute("position", position);
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();

  return geometry;
}

function createBody(lowDetail: boolean): ClothPanel {
  const rows = lowDetail ? C.rowsLow : C.rows;
  const cols = lowDetail ? C.colsLow : C.cols;

  const count = rows * cols;
  const rest = new Float32Array(count * 3);
  const uvs = new Float32Array(count * 2);
  const colors = new Float32Array(count * 3);
  const pin = new Uint8Array(count);

  const seamFactor = HERO_TSHIRT.appearance.seamDarkness;
  const washed = HERO_TSHIRT.appearance.washedStrength;
  const shoulderRow = Math.round(0.155 * (rows - 1));
  const ribRows = Math.max(2, Math.round(rows * 0.05));

  for (let row = 0; row < rows; row += 1) {
    const v = row / (rows - 1);
    const sample = sampleProfile(v);

    for (let col = 0; col < cols; col += 1) {
      const index = row * cols + col;
      const theta = (col / cols) * Math.PI * 2;
      const [sx, sz] = superellipse(theta, S.boxiness);

      const droop = S.shoulderDrop * Math.pow(Math.abs(sx), 3) * Math.max(0, 1 - v * 3);
      const hem = S.hemCurve * Math.sin(theta * 2) * v * v;
      const wrinkle = S.wrinkle * clothNoise(col * 0.35, row * 0.6);

      rest[index * 3] = (sample.rx + wrinkle) * sx;
      rest[index * 3 + 1] = sample.y - droop + hem;
      rest[index * 3 + 2] = (sample.rz + wrinkle) * sz;

      uvs[index * 2] = col / cols;
      uvs[index * 2 + 1] = 1 - v;

      let shade = 1;
      if (row <= ribRows) shade *= seamFactor;
      if (row === shoulderRow) shade *= seamFactor;
      if (row >= rows - 2) shade *= seamFactor * 0.94;
      if (col === 0 || col === Math.floor(cols / 2)) shade *= seamFactor;
      shade *= 1 - washed * (0.5 + 0.5 * clothNoise(col * 0.8 + 4, row * 0.5));

      colors[index * 3] = shade;
      colors[index * 3 + 1] = shade;
      colors[index * 3 + 2] = shade;

      pin[index] = row <= 1 ? 1 : 0;
    }
  }

  const constraints = buildConstraints(rows, cols, true)(rest);
  const geometry = buildGeometry(rows, cols, true, rest, uvs, colors);

  return {
    geometry,
    rest: Float32Array.from(rest),
    position: geometry.getAttribute("position").array as Float32Array,
    previous: Float32Array.from(rest),
    pin,
    pinTarget: Float32Array.from(rest),
    ...restRange(rest),
    constraints,
  };
}

function createSleeve(sign: 1 | -1, lowDetail: boolean): { panel: ClothPanel; anchor: THREE.Vector3 } {
  const rows = lowDetail ? 8 : 12;
  const cols = lowDetail ? 14 : 20;
  const count = rows * cols;

  const rest = new Float32Array(count * 3);
  const uvs = new Float32Array(count * 2);
  const colors = new Float32Array(count * 3);
  const pin = new Uint8Array(count);

  const anchor = new THREE.Vector3(sign * (S.shoulder - 0.04), 0.615, 0);
  const matrix = new THREE.Matrix4()
    .makeTranslation(anchor.x, anchor.y, anchor.z)
    .multiply(new THREE.Matrix4().makeRotationZ(-sign * S.sleeveDroop))
    .multiply(new THREE.Matrix4().makeRotationY(-sign * S.sleeveForward));

  const seamFactor = HERO_TSHIRT.appearance.seamDarkness;
  const washed = HERO_TSHIRT.appearance.washedStrength;
  const vertex = new THREE.Vector3();

  for (let row = 0; row < rows; row += 1) {
    const t = row / (rows - 1);
    // A clearer taper gives the sleeve a soft shoulder and a narrower cuff.
    const easedT = t * t * (3 - 2 * t);
    const radiusY = 0.076 - 0.019 * easedT;
    const radiusZ = 0.092 - 0.022 * easedT;
    const inset = S.sleeveLength * t;

    for (let col = 0; col < cols; col += 1) {
      const index = row * cols + col;
      const theta = (col / cols) * Math.PI * 2;
      const [sy, sz] = superellipse(theta, 2.1);
      const wrinkle = S.wrinkle * 0.8 * clothNoise(col * 0.7, row * 0.9);

      vertex.set(
        sign * inset,
        radiusY * sy + wrinkle * sy,
        radiusZ * sz + wrinkle * sz,
      );
      vertex.applyMatrix4(matrix);

      rest[index * 3] = vertex.x;
      rest[index * 3 + 1] = vertex.y;
      rest[index * 3 + 2] = vertex.z;

      uvs[index * 2] = col / cols;
      uvs[index * 2 + 1] = 1 - t;

      let shade = 1;
      if (row >= rows - 2) shade *= seamFactor * 0.95;
      if (row === 0) shade *= seamFactor;
      shade *= 1 - washed * (0.5 + 0.5 * clothNoise(col * 0.9 + 8, row * 0.4));

      colors[index * 3] = shade;
      colors[index * 3 + 1] = shade;
      colors[index * 3 + 2] = shade;

      pin[index] = row <= 1 ? 1 : 0;
    }
  }

  const constraints = buildConstraints(rows, cols, true)(rest);
  const geometry = buildGeometry(rows, cols, true, rest, uvs, colors);

  return {
    anchor,
    panel: {
      geometry,
      rest: Float32Array.from(rest),
      position: geometry.getAttribute("position").array as Float32Array,
      previous: Float32Array.from(rest),
      pin,
      pinTarget: Float32Array.from(rest),
      ...restRange(rest),
      constraints,
    },
  };
}

export function createGarment(lowDetail: boolean): GarmentPanels {
  const body = createBody(lowDetail);
  const left = createSleeve(-1, lowDetail);
  const right = createSleeve(1, lowDetail);

  return {
    body,
    sleeves: [
      { panel: left.panel, anchor: left.anchor, sign: -1 },
      { panel: right.panel, anchor: right.anchor, sign: 1 },
    ],
  };
}

export function disposeGarment(garment: GarmentPanels) {
  garment.body.geometry.dispose();
  garment.sleeves.forEach(({ panel }) => panel.geometry.dispose());
}

const pinVector = new THREE.Vector3();

/** Menghitung target pin lengan: berayun maju-mundur mengikuti langkah. */
export function rotateSleevePins(
  panel: ClothPanel,
  anchor: THREE.Vector3,
  angle: number,
) {
  const rest = panel.rest;
  const target = panel.pinTarget;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  for (let index = 0; index < panel.pin.length; index += 1) {
    if (!panel.pin[index]) continue;
    const offset = index * 3;
    const dx = rest[offset] - anchor.x;
    const dy = rest[offset + 1] - anchor.y;
    const dz = rest[offset + 2] - anchor.z;

    target[offset] = anchor.x + dx;
    target[offset + 1] = anchor.y + dy * cos - dz * sin;
    target[offset + 2] = anchor.z + dy * sin + dz * cos;
  }
}

export interface StepOptions {
  gravity: number;
  damping: number;
  iterations: number;
  wind: number;
  time: number;
  accel: THREE.Vector3;
  /** Kekuatan penahan bentuk: 0 = kain bebas, 1 = mengikuti badan tak terlihat. */
  keeper: number;
  /** Kekuatan penahan di hem (0–1), lebih kecil agar hem tetap bergerak. */
  keeperHem: number;
  /** Simpangan maksimum dari bentuk asli agar siluet kaos tidak rusak. */
  maxDisplacement: number;
}

const stepVector = new THREE.Vector3();

/** Satu langkah Verlet: integrasi lalu relaksasi constraint. */
export function stepPanel(panel: ClothPanel, dt: number, options: StepOptions) {
  const position = panel.position;
  const previous = panel.previous;
  const pin = panel.pin;
  const target = panel.pinTarget;
  const dt2 = dt * dt;
  const gravity = options.gravity;
  const damping = options.damping;

  for (let index = 0; index < pin.length; index += 1) {
    const offset = index * 3;

    if (pin[index]) {
      pinVector.set(target[offset], target[offset + 1], target[offset + 2]);
      position[offset] = pinVector.x;
      position[offset + 1] = pinVector.y;
      position[offset + 2] = pinVector.z;
      previous[offset] = pinVector.x;
      previous[offset + 1] = pinVector.y;
      previous[offset + 2] = pinVector.z;
      continue;
    }

    const x = position[offset];
    const y = position[offset + 1];
    const z = position[offset + 2];

    const vx = (x - previous[offset]) * damping;
    const vy = (y - previous[offset + 1]) * damping;
    const vz = (z - previous[offset + 2]) * damping;

    previous[offset] = x;
    previous[offset + 1] = y;
    previous[offset + 2] = z;

    const hemWeight = Math.min(Math.max((0.74 - y) / 0.74, 0), 1);
    const gust = options.wind * hemWeight;
    const ax =
      options.accel.x +
      gust * (Math.sin(options.time * 1.8 + y * 6) * 0.6 + Math.sin(options.time * 0.8 + z * 3) * 0.4);
    const az = options.accel.z + gust * Math.sin(options.time * 1.2 + x * 5) * 0.35;
    const ay = options.accel.y - gravity + gust * Math.sin(options.time * 1.5 + x * 4) * 0.12;

    position[offset] = x + vx + ax * dt2;
    position[offset + 1] = y + vy + ay * dt2;
    position[offset + 2] = z + vz + az * dt2;
  }

  const { a, b, rest: restLengths, stiff } = panel.constraints;
  const restPosition = panel.rest;

  for (let iteration = 0; iteration < options.iterations; iteration += 1) {
    for (let index = 0; index < a.length; index += 1) {
      const i = a[index] * 3;
      const j = b[index] * 3;

      const dx = position[j] - position[i];
      const dy = position[j + 1] - position[i + 1];
      const dz = position[j + 2] - position[i + 2];
      const distance = Math.hypot(dx, dy, dz) || 1e-6;
      const diff = ((distance - restLengths[index]) / distance) * stiff[index] * 0.5;

      const pinA = pin[a[index]] ? 0 : 1;
      const pinB = pin[b[index]] ? 0 : 1;
      const total = pinA + pinB;
      if (total === 0) continue;

      const shareA = diff * (pinA / total);
      const shareB = diff * (pinB / total);

      position[i] += dx * shareA;
      position[i + 1] += dy * shareA;
      position[i + 2] += dz * shareA;

      position[j] -= dx * shareB;
      position[j + 1] -= dy * shareB;
      position[j + 2] -= dz * shareB;
    }
  }

  if (options.keeper > 0) {
    const height = Math.max(panel.restMaxY - panel.restMinY, 1e-4);

    for (let index = 0; index < pin.length; index += 1) {
      if (pin[index]) continue;
      const offset = index * 3;
      const height01 = Math.min(
        Math.max((restPosition[offset + 1] - panel.restMinY) / height, 0),
        1,
      );
      const weight = options.keeperHem + (1 - options.keeperHem) * height01;
      const strength = options.keeper * weight;

      position[offset] += (restPosition[offset] - position[offset]) * strength;
      position[offset + 1] += (restPosition[offset + 1] - position[offset + 1]) * strength;
      position[offset + 2] += (restPosition[offset + 2] - position[offset + 2]) * strength;
    }
  }

  // Jepit simpangan: kain boleh berlipat, tetapi tidak boleh keluar dari
  // siluet kaos. Ini yang menjaga bentuk tetap terbaca saat bergerak.
  const limit = options.maxDisplacement;

  for (let index = 0; index < pin.length; index += 1) {
    if (pin[index]) continue;
    const offset = index * 3;

    const dx = position[offset] - restPosition[offset];
    const dy = position[offset + 1] - restPosition[offset + 1];
    const dz = position[offset + 2] - restPosition[offset + 2];
    const distance = Math.hypot(dx, dy, dz);

    if (distance > limit) {
      const scale = limit / distance;
      position[offset] = restPosition[offset] + dx * scale;
      position[offset + 1] = restPosition[offset + 1] + dy * scale;
      position[offset + 2] = restPosition[offset + 2] + dz * scale;

      previous[offset] = position[offset];
      previous[offset + 1] = position[offset + 1];
      previous[offset + 2] = position[offset + 2];
    }
  }

  stepVector.set(0, 0, 0);
}

export function markPanelUpdated(panel: ClothPanel) {
  (panel.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
}

export function refreshPanelNormals(panel: ClothPanel) {
  panel.geometry.computeVertexNormals();
}

export function resetPanel(panel: ClothPanel) {
  panel.position.set(panel.rest);
  panel.previous.set(panel.rest);
  panel.pinTarget.set(panel.rest);
  markPanelUpdated(panel);
  refreshPanelNormals(panel);
}
