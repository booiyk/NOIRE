"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { HERO_TSHIRT, type HeroMode } from "./hero-config";
import {
  createGarment,
  disposeGarment,
  markPanelUpdated,
  refreshPanelNormals,
  rotateSleevePins,
  stepPanel,
  type GarmentPanels,
} from "./tshirt-mesh";
import { createWeaveTextures } from "./weave-texture";

interface TshirtModelProps {
  mode: HeroMode;
  reducedMotion: boolean;
  dragging: boolean;
  lowDetail: boolean;
}

/** Titik pusat objek: badan berdiri dari y 0,02 sampai 0,72. */
const MODEL_Y = -0.337;

const SHADER_DECLARATIONS = "uniform float uWaveTime;\nuniform float uWaveAmp;\n";

const SHADER_WAVE = `#include <begin_vertex>
if (uWaveAmp > 0.001) {
  float hemWeight = smoothstep(0.55, -0.05, transformed.y);
  float sleeveWeight = smoothstep(0.18, 0.34, abs(transformed.x));
  float weight = clamp(hemWeight * 0.85 + sleeveWeight * 0.45, 0.0, 1.0);
  transformed.x += sin(transformed.y * 7.0 + uWaveTime * 1.9) * 0.006 * weight * uWaveAmp;
  transformed.z += sin(transformed.y * 5.0 - uWaveTime * 1.4 + transformed.x * 4.0) * 0.004 * weight * uWaveAmp;
}
`;

/**
 * Material kain: washed black dengan sheen, normal map tenunan, dan gelombang
 * shader sebagai cadangan bila simulasi kain dimatikan karena FPS rendah.
 */
function useClothMaterial(lowDetail: boolean) {
  const gl = useThree((state) => state.gl);

  const bundle = useMemo(() => {
    const appearance = HERO_TSHIRT.appearance;
    const textures = createWeaveTextures(
      appearance.weaveRepeat,
      lowDetail ? 2 : Math.min(8, gl.capabilities.getMaxAnisotropy()),
    );

    const uniforms = { uWaveTime: { value: 0 }, uWaveAmp: { value: 0 } };

    const material = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(appearance.color),
      roughness: appearance.roughness,
      metalness: 0,
      sheen: appearance.sheen,
      sheenColor: new THREE.Color(appearance.sheenColor),
      sheenRoughness: appearance.sheenRoughness,
      clearcoat: appearance.clearcoat,
      envMapIntensity: appearance.envMapIntensity,
      normalMap: textures.normalMap,
      normalScale: new THREE.Vector2(appearance.normalScale, appearance.normalScale),
      bumpMap: textures.bumpMap,
      bumpScale: appearance.bumpScale,
      roughnessMap: textures.roughnessMap,
      vertexColors: true,
      side: THREE.DoubleSide,
    });

    material.onBeforeCompile = (shader) => {
      shader.uniforms.uWaveTime = uniforms.uWaveTime;
      shader.uniforms.uWaveAmp = uniforms.uWaveAmp;
      shader.vertexShader = SHADER_DECLARATIONS + shader.vertexShader.replace(
        "#include <begin_vertex>",
        SHADER_WAVE,
      );
    };
    material.customProgramCacheKey = () => "noire-tshirt-cloth";

    return { material, textures, uniforms };
  }, [gl, lowDetail]);

  useEffect(
    () => () => {
      bundle.material.dispose();
      bundle.textures.dispose();
    },
    [bundle],
  );

  return bundle;
}

function ProceduralTshirt({ mode, reducedMotion, lowDetail }: Omit<TshirtModelProps, "dragging">) {
  const group = useRef<THREE.Group>(null);
  const garment = useMemo<GarmentPanels>(() => createGarment(lowDetail), [lowDetail]);
  const { material, uniforms } = useClothMaterial(lowDetail);
  const { setDpr } = useThree();

  const [degraded, setDegraded] = useState(false);

  const clockRef = useRef({
    accumulator: 0,
    normalCounter: 0,
    frames: 0,
    fpsTime: 0,
    accel: new THREE.Vector3(),
  });

  useEffect(() => () => disposeGarment(garment), [garment]);

  useFrame((state, delta) => {
    const preset = HERO_TSHIRT.modes[mode];
    const walkConfig = HERO_TSHIRT.walk;
    const presetDelta = Math.min(delta, 1 / 30);
    const time = state.clock.elapsedTime;

    uniforms.uWaveTime.value = time * 1.6;
    uniforms.uWaveAmp.value = degraded ? 1 : 0;

    // Sampel FPS: di bawah ambang, simulasi kain diganti gelombang shader.
    const watch = clockRef.current;
    watch.frames += 1;
    watch.fpsTime += presetDelta;
    if (watch.fpsTime >= 1) {
      const fps = watch.frames / watch.fpsTime;
      watch.frames = 0;
      watch.fpsTime = 0;
      if (fps < HERO_TSHIRT.quality.lowFps && !degraded) {
        setDegraded(true);
        setDpr(1);
      }
    }

    const walk = reducedMotion ? 0 : preset.walk;
    const wind = reducedMotion ? 0 : preset.wind;
    const angular = (Math.PI * 2) / walkConfig.period;

    const bob = Math.sin(time * angular * 2) * walkConfig.bob * walk;
    const sway = Math.sin(time * angular) * walkConfig.sway * walk;
    const hipTilt = Math.sin(time * angular + 0.4) * walkConfig.hipTilt * walk;
    const shoulder = Math.sin(time * angular + Math.PI / 2) * walkConfig.shoulderTwist * walk;

    const node = group.current;
    if (node) {
      node.position.set(sway, MODEL_Y + bob, 0);
      node.rotation.set(0, shoulder, hipTilt);
    }

    watch.accel.set(
      -Math.sin(time * angular) * walkConfig.sway * angular * angular * walkConfig.lag * walk,
      Math.sin(time * angular * 2) * walkConfig.bob * angular * angular * 4 * walkConfig.lag * walk * 0.35,
      0,
    );

    if (degraded) return;

    const arm = Math.sin(time * angular) * walkConfig.armSwing * walk;
    garment.sleeves.forEach(({ panel, anchor, sign }) => {
      rotateSleevePins(panel, anchor, arm * sign);
    });

    const config = HERO_TSHIRT.cloth;
    const options = {
      gravity: config.gravity,
      damping: config.damping,
      iterations: config.iterations,
      wind: config.wind * wind,
      time,
      accel: watch.accel,
      keeper: config.keeper,
      keeperHem: config.keeperHem,
      maxDisplacement: config.maxDisplacement,
    };

    watch.accumulator = Math.min(watch.accumulator + presetDelta, config.timestep * config.maxSubsteps);
    let steps = 0;

    while (watch.accumulator >= config.timestep && steps < config.maxSubsteps) {
      stepPanel(garment.body, config.timestep, options);
      garment.sleeves.forEach(({ panel }) => stepPanel(panel, config.timestep, options));
      watch.accumulator -= config.timestep;
      steps += 1;
    }

    if (steps === 0) return;

    markPanelUpdated(garment.body);
    garment.sleeves.forEach(({ panel }) => markPanelUpdated(panel));

    watch.normalCounter += 1;
    if (watch.normalCounter >= HERO_TSHIRT.quality.normalRefresh) {
      refreshPanelNormals(garment.body);
      garment.sleeves.forEach(({ panel }) => refreshPanelNormals(panel));
      watch.normalCounter = 0;
    }
  });

  return (
    <group ref={group}>
      <mesh geometry={garment.body.geometry} material={material} castShadow receiveShadow />
      {garment.sleeves.map(({ panel }) => (
        <mesh key={panel.geometry.uuid} geometry={panel.geometry} material={material} castShadow receiveShadow />
      ))}
      {/* Binding kerah tipis mengikuti oval lubang leher. */}
      <mesh
        position={[0, 0.654, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[1, 0.7, 1]}
        material={material}
        castShadow
      >
        <torusGeometry args={[0.092, 0.006, 12, 64]} />
      </mesh>
    </group>
  );
}

function GlbTshirt({ url, mode, reducedMotion }: { url: string; mode: HeroMode; reducedMotion: boolean }) {
  const { scene } = useGLTF(url);
  const group = useRef<THREE.Group>(null);
  const { material } = useClothMaterial(false);

  useEffect(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = material;
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene, material]);

  useFrame((state) => {
    const preset = HERO_TSHIRT.modes[mode];
    const node = group.current;
    if (!node) return;

    const walk = reducedMotion ? 0 : preset.walk;
    const angular = (Math.PI * 2) / HERO_TSHIRT.walk.period;
    const time = state.clock.elapsedTime;

    node.position.y = MODEL_Y + Math.sin(time * angular * 2) * HERO_TSHIRT.walk.bob * walk;
    node.position.x = Math.sin(time * angular) * HERO_TSHIRT.walk.sway * walk;
    node.rotation.y = HERO_TSHIRT.model.rotationY + Math.sin(time * angular + Math.PI / 2) * HERO_TSHIRT.walk.shoulderTwist * walk;
  });

  return (
    <group ref={group}>
      <primitive object={scene} scale={HERO_TSHIRT.model.scale} />
    </group>
  );
}

/**
 * Kaos hero: model GLB bila `config.model.url` diisi, selain itu kaos
 * parametrik dengan simulasi kain Verlet.
 */
export function TshirtModel({ mode, reducedMotion, dragging, lowDetail }: TshirtModelProps) {
  const outer = useRef<THREE.Group>(null);
  const idle = useRef(HERO_TSHIRT.rotation.resumeDelay);

  useFrame((_, delta) => {
    const preset = HERO_TSHIRT.modes[mode];
    const node = outer.current;
    if (!node) return;

    if (reducedMotion || !preset.rotate) {
      idle.current = 0;
      return;
    }

    if (dragging) {
      idle.current = 0;
      return;
    }

    idle.current += delta;
    if (idle.current < HERO_TSHIRT.rotation.resumeDelay) return;

    node.rotation.y += delta * HERO_TSHIRT.rotation.speed;
  });

  return (
    <group ref={outer}>
      {HERO_TSHIRT.model.url ? (
        <Suspense fallback={null}>
          <GlbTshirt url={HERO_TSHIRT.model.url} mode={mode} reducedMotion={reducedMotion} />
        </Suspense>
      ) : (
        <ProceduralTshirt mode={mode} reducedMotion={reducedMotion} lowDetail={lowDetail} />
      )}
    </group>
  );
}
