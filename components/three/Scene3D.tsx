"use client";

import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import * as THREE from "three";
import {
  createGarmentGeometry,
  getVariantColor,
  getVariantRoughness,
  type GarmentVariant,
  type TubeVariant,
} from "./garment-geometry";
import { createTshirtGeometry } from "./tshirt-geometry";

interface Scene3DProps {
  variant: GarmentVariant;
  /** Apakah objek berputar pelan sendiri saat tidak disentuh */
  autoRotate?: boolean;
  reducedMotion?: boolean;
  quality?: "high" | "low";
}

interface Fit {
  /** Setengah tinggi objek, termasuk ruang animasi mengambang */
  halfHeight: number;
  /** Setengah lebar objek termasuk lengan */
  halfWidth: number;
  paddingX: number;
  /** Ruang vertikal tambahan agar objek tidak menempel tepi kanvas */
  paddingY: number;
  /** Ketinggian kamera relatif terhadap jarak, untuk melihat lubang kerah */
  elevation: number;
  /** Pergeseran titik pandang kamera ke atas */
  offsetY: number;
  /** Ketinggian bidang bayangan kontak */
  ground: number;
}

const FITS: Record<"tube" | "tshirt", Fit> = {
  tube: {
    halfHeight: 1.62,
    halfWidth: 0.86,
    paddingX: 1.35,
    paddingY: 1.28,
    elevation: 0.06,
    offsetY: 0,
    ground: -1.66,
  },
  tshirt: {
    halfHeight: 0.66,
    halfWidth: 0.96,
    paddingX: 1.06,
    paddingY: 1.32,
    elevation: 0.2,
    offsetY: 0.03,
    ground: -0.74,
  },
};

function Garment({
  variant,
  autoRotate,
  reducedMotion,
  draggingRef,
}: {
  variant: GarmentVariant;
  autoRotate: boolean;
  reducedMotion: boolean;
  draggingRef: RefObject<boolean>;
}) {
  const group = useRef<THREE.Group>(null);
  const isTshirt = variant === "tshirt";

  const bodyGeometry = useMemo(
    () => (isTshirt ? createTshirtGeometry() : createGarmentGeometry(variant as TubeVariant)),
    [isTshirt, variant],
  );

  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(getVariantColor(variant)),
        roughness: getVariantRoughness(variant),
        metalness: 0.03,
        sheen: 1,
        sheenRoughness: 0.42,
        sheenColor: new THREE.Color("#ffffff"),
        clearcoat: 0.14,
        clearcoatRoughness: 0.62,
        side: THREE.DoubleSide,
      }),
    [variant],
  );

  useEffect(
    () => () => {
      bodyGeometry.dispose();
      material.dispose();
    },
    [bodyGeometry, material],
  );

  useFrame((state, delta) => {
    const node = group.current;
    if (!node) return;

    if (reducedMotion) {
      node.position.y = 0;
      node.rotation.z = 0;
      return;
    }

    if (autoRotate && !draggingRef.current) {
      node.rotation.y += delta * 0.16;
    }

    const time = state.clock.elapsedTime;
    node.position.y = Math.sin(time * 0.62) * (isTshirt ? 0.04 : 0.055);
    node.rotation.z = Math.sin(time * 0.34) * 0.018;
  });

  return (
    <group ref={group}>
      <mesh geometry={bodyGeometry} material={material} castShadow receiveShadow />
    </group>
  );
}

/**
 * Menjepit seluruh objek ke dalam frame pada rasio layar mana pun.
 * Jarak kamera dihitung dari FOV vertikal dan horizontal, bukan
 * ditebak dari beberapa breakpoint.
 */
function ResponsiveCamera({ fit }: { fit: Fit }) {
  const { camera, size } = useThree();

  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;

    const aspect = size.width / Math.max(size.height, 1);
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);

    const distanceV = (fit.halfHeight * fit.paddingY) / Math.tan(vFov / 2);
    const distanceH = (fit.halfWidth * fit.paddingX) / Math.tan(hFov / 2);
    const distance = Math.max(distanceV, distanceH);

    camera.position.set(0, distance * fit.elevation + fit.offsetY, distance);
    camera.lookAt(0, fit.offsetY, 0);
    camera.updateProjectionMatrix();
  }, [camera, size, fit]);

  return null;
}

export default function Scene3D({
  variant,
  autoRotate = true,
  reducedMotion = false,
  quality = "high",
}: Scene3DProps) {
  const draggingRef = useRef(false);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    draggingRef.current = dragging;
  }, [dragging]);

  const shadows = quality === "high";
  const fit = variant === "tshirt" ? FITS.tshirt : FITS.tube;

  return (
    <Canvas
      dpr={quality === "high" ? [1, 1.85] : [1, 1.3]}
      gl={{ antialias: quality === "high", alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.2, 4.8], fov: 34, near: 0.1, far: 40 }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
      }}
      style={{ touchAction: "pan-y" }}
    >
      <Suspense fallback={null}>
        <ResponsiveCamera fit={fit} />

        {/* Pencahayaan studio: key, fill, rim, dan bounce */}
        <ambientLight intensity={0.28} />
        <directionalLight position={[3.2, 5.4, 4.2]} intensity={1.15} />
        <directionalLight position={[-4, 1.4, 2.6]} intensity={0.5} color="#e6e6e2" />
        <directionalLight position={[0, -2.6, -3.4]} intensity={0.35} color="#8f8f8c" />

        <Environment resolution={quality === "high" ? 256 : 128} frames={1}>
          <Lightformer intensity={2.6} position={[0, 3.6, 3]} scale={[9, 6, 1]} color="#ffffff" />
          <Lightformer intensity={1.2} position={[-4.2, 1, 2.2]} scale={[6, 7, 1]} color="#e9e9e6" />
          <Lightformer intensity={1.5} position={[4.4, 0.4, -1.6]} scale={[4, 8, 1]} color="#ffffff" />
          <Lightformer intensity={0.7} position={[0, -3.4, 0.6]} scale={[8, 3, 1]} color="#7a7a78" />
          <Lightformer intensity={0.5} position={[0, 0.5, -5]} scale={[10, 10, 1]} color="#1a1a1a" />
        </Environment>

        <Garment
          variant={variant}
          autoRotate={autoRotate}
          reducedMotion={reducedMotion}
          draggingRef={draggingRef}
        />

        {shadows && (
          <ContactShadows
            position={[0, fit.ground, 0]}
            opacity={0.34}
            scale={9}
            blur={2.8}
            far={5}
            resolution={quality === "high" ? 512 : 256}
            color="#000000"
          />
        )}

        <OrbitControls
          makeDefault
          enablePan={false}
          enableZoom={false}
          enableDamping
          dampingFactor={0.075}
          rotateSpeed={0.55}
          minPolarAngle={Math.PI * 0.22}
          maxPolarAngle={Math.PI * 0.78}
          onStart={() => setDragging(true)}
          onEnd={() => setDragging(false)}
        />
      </Suspense>
    </Canvas>
  );
}
