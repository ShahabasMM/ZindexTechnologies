'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();

const Z_PALETTE = [
  0xfef5f5, // soft cream
  0x80fb7f, // neon green
  0x00f9ae, // mint cyan
  0xfb884e, // warm peach
];

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function Hero3DSpotlight() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.058);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.4, 11.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // ------------------------------------------------------------------
    // 1. 3D Undulating Spatial Wave Dot Field (Interactive Rippling Grid)
    // ------------------------------------------------------------------
    const GRID_COLS = 30;
    const GRID_ROWS = 15;
    const NODE_COUNT = GRID_COLS * GRID_ROWS;

    const nodeGeo = new THREE.BoxGeometry(0.046, 0.046, 0.046);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.62,
    });
    geometries.push(nodeGeo);
    materials.push(nodeMat);

    const waveNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, NODE_COUNT);
    waveNodes.frustumCulled = false;
    waveNodes.position.set(0, -2.45, -1.8);
    waveNodes.rotation.x = 0.28;
    scene.add(waveNodes);

    for (let i = 0; i < NODE_COUNT; i++) {
      const col = i % GRID_COLS;
      const row = Math.floor(i / GRID_COLS);
      _color.setHex(Z_PALETTE[(col + row) % Z_PALETTE.length]);
      waveNodes.setColorAt(i, _color);
    }
    if (waveNodes.instanceColor) waveNodes.instanceColor.needsUpdate = true;

    // ------------------------------------------------------------------
    // 2. Ascending 3D Ambient Light Dots (Drifting Depth Particles)
    // ------------------------------------------------------------------
    const MOTE_COUNT = 54;
    const moteGeo = new THREE.OctahedronGeometry(0.036, 0);
    const moteMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.54,
    });
    geometries.push(moteGeo);
    materials.push(moteMat);

    const motesMesh = new THREE.InstancedMesh(moteGeo, moteMat, MOTE_COUNT);
    motesMesh.frustumCulled = false;
    scene.add(motesMesh);

    const moteData = Array.from({ length: MOTE_COUNT }, (_, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const x = side * (2.2 + ((i * 1.37) % 5.8));
      const yOffset = ((i * 2.13) % 7.5) - 3.5;
      const z = -1.0 - ((i * 1.71) % 5.5);
      const speed = 0.22 + (i % 5) * 0.06;
      const drift = (i % 7) * 0.35;
      const scale = 0.65 + (i % 4) * 0.22;
      return { x, yOffset, z, speed, drift, scale };
    });

    for (let i = 0; i < MOTE_COUNT; i++) {
      _color.setHex(Z_PALETTE[i % Z_PALETTE.length]);
      motesMesh.setColorAt(i, _color);
    }
    if (motesMesh.instanceColor) motesMesh.instanceColor.needsUpdate = true;

    // ------------------------------------------------------------------
    // Pointer parallax & animation state
    // ------------------------------------------------------------------
    let targetPtrX = 0;
    let targetPtrY = 0;
    let smoothPtrX = 0;
    let smoothPtrY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetPtrX = (e.clientX / window.innerWidth) * 2 - 1;
      targetPtrY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const updateSceneAtTime = (elapsed: number, dt: number) => {
      smoothPtrX = THREE.MathUtils.damp(smoothPtrX, targetPtrX, 4.5, dt);
      smoothPtrY = THREE.MathUtils.damp(smoothPtrY, targetPtrY, 4.5, dt);

      // Subtle camera parallax response
      camera.position.x = smoothPtrX * 0.42;
      camera.position.y = 0.4 + smoothPtrY * 0.24;
      camera.lookAt(0, 0.2, 0);

      // Update 3D undulating wave dots with pointer ripple boost
      let idx = 0;
      const ptrWorldX = smoothPtrX * 6.5;
      const ptrWorldZ = -smoothPtrY * 3.5;

      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const wx = (c - (GRID_COLS - 1) / 2) * 0.6;
          const wz = (r - (GRID_ROWS - 1) / 2) * 0.64;

          const dx = wx - ptrWorldX;
          const dz = wz - ptrWorldZ;
          const dist = Math.sqrt(dx * dx + dz * dz);
          const cursorLift = Math.exp(-dist * 0.36) * 0.58;

          const wy =
            Math.sin(wx * 0.52 + elapsed * 1.15) * 0.3 +
            Math.cos(wz * 0.62 - elapsed * 0.92) * 0.24 +
            cursorLift;

          const pulseScale = 0.85 + Math.max(0, wy) * 0.55;

          _dummy.position.set(wx, wy, wz);
          _dummy.rotation.set(0, elapsed * 0.35 + c * 0.05, 0);
          _dummy.scale.setScalar(pulseScale);
          _dummy.updateMatrix();
          waveNodes.setMatrixAt(idx++, _dummy.matrix);
        }
      }
      waveNodes.instanceMatrix.needsUpdate = true;

      // Update ascending 3D dot motes
      for (let i = 0; i < MOTE_COUNT; i++) {
        const m = moteData[i];
        const yCycle = ((m.yOffset + elapsed * m.speed + 4) % 8) - 4;
        const xDrift = m.x + Math.sin(elapsed * 0.6 + m.drift) * 0.22;

        _dummy.position.set(xDrift, yCycle, m.z);
        _dummy.rotation.set(elapsed * 0.7 + i, elapsed * 0.5 + i, 0);
        _dummy.scale.setScalar(m.scale);
        _dummy.updateMatrix();
        motesMesh.setMatrixAt(i, _dummy.matrix);
      }
      motesMesh.instanceMatrix.needsUpdate = true;
    };

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    const startTime = lastTime;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      const elapsed = (now - startTime) * 0.001;
      lastTime = now;

      updateSceneAtTime(elapsed, dt);
      renderer.render(scene, camera);

      if (prefersReduced) return;

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    updateSceneAtTime(0, 0.016);
    renderer.render(scene, camera);

    if (!prefersReduced) {
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="hero-3d-spotlight"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    />
  );
}
