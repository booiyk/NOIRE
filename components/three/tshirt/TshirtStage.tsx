"use client";

import { ContactShadows, Environment, Lightformer, OrbitControls } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import * as THREE from "three";
import { HERO_TSHIRT, type HeroMode } from "./hero-config";
import { TshirtModel } from "./TshirtModel";

interface TshirtStageProps {
  mode: HeroMode;
  reducedMotion: boolean;
  lowDetail: boolean;
  active: boolean;
}

/** Setengah tinggi dan lebar objek, termasuk ruang ayunan lengan. */
const HALF_HEIGHT = 0.37;
const HALF_WIDTH = 0.42;
const GROUND = -0.36;

/**
 * Menjepit kaos ke dalam frame pada rasio layar mana pun:
 * jarak kamera dihitung dari FOV vertikal dan horizontal.
 */
function ResponsiveCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;

    const aspect = size.width / Math.max(size.height, 1);
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);

    const distanceV = (HALF_HEIGHT * 1.4) / Math.tan(vFov / 2);
    const distanceH = (HALF_WIDTH * 1.34) / Math.tan(hFov / 2);
    const distance = Math.max(distanceV, distanceH);

    camera.position.set(0, distance * 0.14, distance);
    camera.lookAt(0, 0.01, 0);
    camera.updateProjectionMatrix();
  }, [camera, size]);

  return null;
}

export default function TshirtStage({
  mode,
  reducedMotion,
  lowDetail,
  active,
}: TshirtStageProps) {
  const [dragging, setDragging] = useState(false);
  const dpr = lowDetail ? HERO_TSHIRT.quality.dprMobile : HERO_TSHIRT.quality.dprMax;

  return (
    <Canvas
      dpr={[1, dpr]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: 32, position: [0, 0.4, 2.2], near: 0.05, far: 20 }}
      frameloop={active ? "always" : "never"}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.0;
      }}
      style={{ touchAction: "pan-y" }}
    >
      <Suspense fallback={null}>
        <ResponsiveCamera />

        {/* Studio: key hangat dari samping, fill dingin, rim pemisah siluet */}
        <ambientLight intensity={0.34} color="#e8eaec" />
        <directionalLight position={[2.4, 1.1, 2.6]} intensity={1.9} color="#fffaf2" />
        <directionalLight position={[-3, 2.2, 1.4]} intensity={0.5} color="#d3dce6" />
        <directionalLight position={[-1.4, 2.6, -3.2]} intensity={1.6} color="#ffffff" />

        <Environment resolution={lowDetail ? 128 : 256} frames={1}>
          <Lightformer intensity={2.1} position={[0, 3, 4]} scale={[9, 6, 1]} color="#fbf8f2" />
          <Lightformer intensity={1} position={[-4, 1.4, 2]} scale={[6, 7, 1]} color="#eceff2" />
          <Lightformer intensity={1.8} position={[4.2, 1.2, -1.6]} scale={[4, 8, 1]} color="#ffffff" />
          <Lightformer intensity={0.55} position={[0, -2.6, 0.8]} scale={[8, 3, 1]} color="#9a948b" />
        </Environment>

        <TshirtModel
          mode={mode}
          reducedMotion={reducedMotion}
          dragging={dragging}
          lowDetail={lowDetail}
        />

        <ContactShadows
          position={[0, GROUND, 0]}
          opacity={0.38}
          scale={3.2}
          blur={2.6}
          far={2}
          resolution={lowDetail ? 256 : 512}
          color="#2a2825"
        />

        <OrbitControls
          makeDefault
          enablePan={false}
          enableZoom={false}
          enableDamping
          dampingFactor={0.08}
          rotateSpeed={0.6}
          minPolarAngle={Math.PI * 0.2}
          maxPolarAngle={Math.PI * 0.8}
          onStart={() => setDragging(true)}
          onEnd={() => setDragging(false)}
        />
      </Suspense>
    </Canvas>
  );
}
