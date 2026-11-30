import * as THREE from "three";

/**
 * Tekstur tenunan katun jersey yang dibuat saat runtime, tanpa berkas gambar.
 * Satu peta ketinggian dipakai sebagai bump map, diturunkan menjadi normal map,
 * dan satu peta kasar halus memberi kesan kain yang sudah dicuci (washed).
 */

const SIZE = 128;

function createCanvas(size: number) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Kanvas 2D tidak tersedia untuk tekstur kain.");
  return { canvas, context };
}

function weaveHeight(): HTMLCanvasElement {
  const { canvas, context } = createCanvas(SIZE);
  context.fillStyle = "#808080";
  context.fillRect(0, 0, SIZE, SIZE);

  const step = 8;

  for (let row = 0; row < SIZE / step; row += 1) {
    for (let col = 0; col < SIZE / step; col += 1) {
      const x = col * step + (row % 2 ? step / 2 : 0);
      const y = row * step;

      context.strokeStyle = "rgba(255,255,255,0.55)";
      context.lineWidth = 1.7;
      context.beginPath();
      context.moveTo(x, y + step * 0.85);
      context.lineTo(x + step * 0.45, y + step * 0.1);
      context.lineTo(x + step * 0.9, y + step * 0.85);
      context.stroke();

      context.strokeStyle = "rgba(0,0,0,0.22)";
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(x + 1.4, y + step * 0.92);
      context.lineTo(x + step * 0.45, y + step * 0.2);
      context.stroke();
    }
  }

  return canvas;
}

function normalFromHeight(source: HTMLCanvasElement): HTMLCanvasElement {
  const sourceContext = source.getContext("2d");
  const { canvas, context } = createCanvas(SIZE);
  if (!sourceContext) return canvas;

  const data = sourceContext.getImageData(0, 0, SIZE, SIZE).data;
  const output = context.createImageData(SIZE, SIZE);
  const strength = 2.4;

  const heightAt = (x: number, y: number) =>
    data[(((y + SIZE) % SIZE) * SIZE + ((x + SIZE) % SIZE)) * 4] / 255;

  for (let y = 0; y < SIZE; y += 1) {
    for (let x = 0; x < SIZE; x += 1) {
      const dx =
        heightAt(x + 1, y) - heightAt(x - 1, y);
      const dy =
        heightAt(x, y + 1) - heightAt(x, y - 1);

      let nx = -dx * strength;
      let ny = -dy * strength;
      let nz = 1;
      const length = Math.hypot(nx, ny, nz) || 1;
      nx /= length;
      ny /= length;
      nz /= length;

      const offset = (y * SIZE + x) * 4;
      output.data[offset] = Math.round((nx * 0.5 + 0.5) * 255);
      output.data[offset + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      output.data[offset + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      output.data[offset + 3] = 255;
    }
  }

  context.putImageData(output, 0, 0);
  return canvas;
}

function roughnessMap(): HTMLCanvasElement {
  const { canvas, context } = createCanvas(SIZE);
  context.fillStyle = "#d6d6d6";
  context.fillRect(0, 0, SIZE, SIZE);

  for (let index = 0; index < 260; index += 1) {
    const x = Math.random() * SIZE;
    const y = Math.random() * SIZE;
    const radius = 2 + Math.random() * 7;
    const lightness = 190 + Math.random() * 45;
    context.fillStyle = `rgba(${lightness}, ${lightness}, ${lightness}, 0.35)`;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }

  return canvas;
}

export interface WeaveTextures {
  normalMap: THREE.Texture;
  bumpMap: THREE.Texture;
  roughnessMap: THREE.Texture;
  dispose: () => void;
}

export function createWeaveTextures(repeat: number, anisotropy: number): WeaveTextures {
  const height = weaveHeight();

  const normalMap = new THREE.CanvasTexture(normalFromHeight(height));
  const bumpMap = new THREE.CanvasTexture(height);
  const roughMap = new THREE.CanvasTexture(roughnessMap());

  for (const texture of [normalMap, bumpMap, roughMap]) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(repeat, repeat);
    texture.anisotropy = anisotropy;
    texture.needsUpdate = true;
  }

  normalMap.colorSpace = THREE.NoColorSpace;
  bumpMap.colorSpace = THREE.NoColorSpace;
  roughMap.colorSpace = THREE.NoColorSpace;

  return {
    normalMap,
    bumpMap,
    roughnessMap: roughMap,
    dispose: () => {
      normalMap.dispose();
      bumpMap.dispose();
      roughMap.dispose();
    },
  };
}
