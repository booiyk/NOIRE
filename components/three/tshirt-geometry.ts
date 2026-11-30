import * as THREE from "three";

/**
 * Geometri kaos (T-shirt) parametrik.
 *
 * Siluet kaos digambar sebagai satu bidang tertutup — badan, dua lengan pendek,
 * lengkung lubang lengan, dan potongan leher crew neck — lalu diekstrusi
 * menjadi benda bervolume. Setiap titik kemudian didorong ke depan dan ke
 * belakang mengikuti fungsi kubah, sehingga torso berisi sementara lengan
 * tetap tipis seperti kain.
 */

/** Kedalaman awal sebelum kubah torso ditambahkan. */
const EXTRUDE_DEPTH = 0.14;
const BEVEL_THICKNESS = 0.04;
const BEVEL_SIZE = 0.03;

/** Seberapa tebal torso di tengah dibanding tepinya. */
const TORSO_BULGE = 0.1;

/** Lipatan kain halus di permukaan. */
const FOLD_DEPTH = 0.005;

function createOutline(): THREE.Shape {
  const shape = new THREE.Shape();

  shape.moveTo(-0.5, -0.68);
  shape.lineTo(0.5, -0.68); // garis hem

  shape.lineTo(0.5, 0.06); // sisi kanan sampai ketiak

  // Lengkung lubang lengan kanan
  shape.quadraticCurveTo(0.56, 0.24, 0.7, 0.15);
  shape.lineTo(0.88, 0.09); // ujung bawah lengan
  shape.lineTo(0.88, 0.28); // ujung atas lengan
  shape.lineTo(0.58, 0.44); // garis bahu kanan
  shape.lineTo(0.18, 0.48); // dari bahu ke leher

  // Potongan leher crew neck
  shape.quadraticCurveTo(0.12, 0.33, 0, 0.32);
  shape.quadraticCurveTo(-0.12, 0.33, -0.18, 0.48);

  shape.lineTo(-0.58, 0.44); // garis bahu kiri
  shape.lineTo(-0.88, 0.28); // ujung atas lengan kiri
  shape.lineTo(-0.88, 0.09); // ujung bawah lengan kiri
  shape.lineTo(-0.7, 0.15);
  shape.quadraticCurveTo(-0.56, 0.24, -0.5, 0.06); // lubang lengan kiri

  shape.closePath();

  return shape;
}

/** Dorongan volume torso: tebal di tengah, tipis di tepi. */
function domeAt(x: number, y: number): number {
  const nx = Math.min(Math.abs(x) / 0.62, 1);
  const ny = Math.min(Math.abs(y + 0.1) / 0.62, 1);
  return (
    Math.sqrt(Math.max(0, 1 - nx * nx)) * Math.sqrt(Math.max(0, 1 - ny * ny * 0.85))
  );
}

/** Kerut kain halus agar permukaan tidak terasa seperti plastik. */
function wrinkleAt(x: number, y: number): number {
  return (
    FOLD_DEPTH * Math.sin(x * 13.5 + y * 3.1) * 0.6 +
    FOLD_DEPTH * Math.sin(y * 17.2 - x * 2.4) * 0.4
  );
}

export function createTshirtGeometry(): THREE.BufferGeometry {
  const geometry = new THREE.ExtrudeGeometry(createOutline(), {
    depth: EXTRUDE_DEPTH,
    bevelEnabled: true,
    bevelThickness: BEVEL_THICKNESS,
    bevelSize: BEVEL_SIZE,
    bevelSegments: 3,
    curveSegments: 28,
    steps: 1,
  });

  // Ekstrusi berjalan dari z = 0 ke z = depth; pusatkan di z = 0.
  geometry.translate(0, 0, -(EXTRUDE_DEPTH / 2 + BEVEL_THICKNESS / 2));

  const position = geometry.getAttribute("position") as THREE.BufferAttribute;

  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i);
    const y = position.getY(i);
    const z = position.getZ(i);
    const sign = z >= 0 ? 1 : -1;
    const bulge = TORSO_BULGE * domeAt(x, y) + wrinkleAt(x, y);
    position.setZ(i, z + sign * bulge);
  }

  position.needsUpdate = true;
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();

  return geometry;
}
