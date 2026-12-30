import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function About3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 1.35, 6.4);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envMap = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envMap;
    pmrem.dispose();

    // Lighting rig
    scene.add(new THREE.HemisphereLight(0xf3f5ff, 0xe7decb, 1.1));
    const key = new THREE.DirectionalLight(0xfff1d8, 2.3);
    key.position.set(4, 6, 5);
    key.castShadow = !isSoftwareGl;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x9ca7e6, 1.35);
    rim.position.set(-4, 2, -4);
    scene.add(rim);

    // Materials
    const ceramicMat = new THREE.MeshStandardMaterial({
      color: 0xf4efe5,
      roughness: 0.6,
      metalness: 0.04,
    });
    const lavenderMat = new THREE.MeshPhysicalMaterial({
      color: 0x5b549e,
      roughness: 0.22,
      metalness: 0.74,
      clearcoat: 0.9,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xb6955e,
      roughness: 0.2,
      metalness: 0.92,
    });
    const steelMat = new THREE.MeshPhysicalMaterial({
      color: 0x446593,
      roughness: 0.28,
      metalness: 0.48,
      clearcoat: 0.72,
    });
    const navyMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.45,
      metalness: 0.22,
    });
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xf0edfb,
      roughness: 0.1,
      metalness: 0,
      transmission: isSoftwareGl ? 0 : 0.85,
      transparent: true,
      opacity: isSoftwareGl ? 0.38 : 1,
      ior: 1.52,
      thickness: 0.5,
      clearcoat: 1.0,
    });

    // Soft radial contact shadow canvas texture
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sctx = shadowCanvas.getContext('2d');
    if (sctx) {
      const grad = sctx.createRadialGradient(128, 128, 12, 128, 128, 120);
      grad.addColorStop(0, 'rgba(21, 32, 54, 0.24)');
      grad.addColorStop(0.6, 'rgba(21, 32, 54, 0.08)');
      grad.addColorStop(1, 'rgba(21, 32, 54, 0)');
      sctx.fillStyle = grad;
      sctx.fillRect(0, 0, 256, 256);
    }
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowPlaneGeo = new THREE.PlaneGeometry(3.8, 3.8);
    const shadowPlaneMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.48;
    scene.add(shadowPlane);

    // Composite Creative Totem (multi-part sculpture representing design + technology + rhythm)
    const totem = new THREE.Group();
    scene.add(totem);

    // Stepped porcelain plinth
    const baseGeo = new THREE.CylinderGeometry(1.18, 1.32, 0.22, 48);
    const base = new THREE.Mesh(baseGeo, ceramicMat);
    base.position.y = -1.35;
    base.receiveShadow = !isSoftwareGl;
    totem.add(base);

    const collarGeo = new THREE.CylinderGeometry(0.92, 1.02, 0.08, 48);
    const collar = new THREE.Mesh(collarGeo, brassMat);
    collar.position.y = -1.2;
    totem.add(collar);

    // Central tapered spindle
    const spindleGeo = new THREE.CylinderGeometry(0.045, 0.07, 2.25, 24);
    const spindle = new THREE.Mesh(spindleGeo, navyMat);
    spindle.position.y = -0.05;
    totem.add(spindle);

    // Sculpted orbiting rings (gyros symbolizing rhythm, balance & systems)
    const ring1Geo = new THREE.TorusGeometry(1.22, 0.05, 24, 96);
    const ring1 = new THREE.Mesh(ring1Geo, brassMat);
    ring1.position.y = 0.08;
    ring1.rotation.set(Math.PI * 0.42, 0.25, 0);
    totem.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(0.95, 0.055, 24, 84);
    const ring2 = new THREE.Mesh(ring2Geo, lavenderMat);
    ring2.position.y = 0.08;
    ring2.rotation.set(0.35, -0.5, Math.PI * 0.18);
    totem.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(0.68, 0.036, 20, 64);
    const ring3 = new THREE.Mesh(ring3Geo, steelMat);
    ring3.position.y = 0.08;
    ring3.rotation.set(-0.6, 0.4, 0.4);
    totem.add(ring3);

    // Central glass core + faceted geometric heart
    const coreGeo = new THREE.OctahedronGeometry(0.36, 0);
    const coreMesh = new THREE.Mesh(coreGeo, lavenderMat);
    coreMesh.position.y = 0.08;
    totem.add(coreMesh);

    const shellGeo = new THREE.IcosahedronGeometry(0.54, 1);
    const shellMesh = new THREE.Mesh(shellGeo, crystalMat);
    shellMesh.position.y = 0.08;
    shellMesh.renderOrder = 2;
    totem.add(shellMesh);

    // Satellite nodes representing creativity, technology & storytelling
    const satGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const sat1 = new THREE.Mesh(satGeo, brassMat);
    sat1.position.set(1.22, 0, 0);
    ring1.add(sat1);

    const sat2 = new THREE.Mesh(satGeo, ceramicMat);
    sat2.position.set(-0.95, 0, 0);
    ring2.add(sat2);

    const sat3 = new THREE.Mesh(satGeo, steelMat);
    sat3.position.set(0, 0.68, 0);
    ring3.add(sat3);

    // Finial crown atop spindle
    const capGeo = new THREE.ConeGeometry(0.12, 0.24, 6);
    const cap = new THREE.Mesh(capGeo, brassMat);
    cap.position.y = 1.18;
    totem.add(cap);

    // Drag to spin interaction
    let isDragging = false;
    let lastX = 0;
    let targetRotY = 0.4;
    let targetRotX = 0.06;

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) {
        const rect = container.getBoundingClientRect();
        if (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        ) {
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          targetRotX = 0.06 + ny * 0.24;
        }
        return;
      }
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      targetRotY += dx * 0.012;
    };
    const onUp = () => {
      isDragging = false;
    };

    const el = renderer.domElement;
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 100);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = prefersReducedMotion ? 0 : clock.elapsedTime;

      if (!isDragging && !prefersReducedMotion) {
        targetRotY += dt * 0.22;
      }

      totem.rotation.y = THREE.MathUtils.damp(totem.rotation.y, targetRotY, 5, dt);
      totem.rotation.x = THREE.MathUtils.damp(totem.rotation.x, targetRotX, 5, dt);

      ring1.rotation.z = t * 0.32;
      ring2.rotation.x = 0.35 + t * 0.42;
      ring3.rotation.y = 0.4 - t * 0.5;
      coreMesh.rotation.y = -t * 0.55;
      coreMesh.rotation.x = t * 0.3;
      shellMesh.position.y = 0.08 + Math.sin(t * 1.1) * 0.035;
      coreMesh.position.y = shellMesh.position.y;

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);

      baseGeo.dispose();
      collarGeo.dispose();
      spindleGeo.dispose();
      ring1Geo.dispose();
      ring2Geo.dispose();
      ring3Geo.dispose();
      coreGeo.dispose();
      shellGeo.dispose();
      satGeo.dispose();
      capGeo.dispose();
      shadowPlaneGeo.dispose();

      ceramicMat.dispose();
      lavenderMat.dispose();
      brassMat.dispose();
      steelMat.dispose();
      navyMat.dispose();
      crystalMat.dispose();
      shadowPlaneMat.dispose();
      shadowTex.dispose();
      envMap.dispose();
      roomEnv.dispose();
      renderer.dispose();

      if (el.parentNode === container) {
        container.removeChild(el);
      }
    };
  }, []);

  return (
    <div className="relative flex flex-col items-center">
      <div
        ref={containerRef}
        data-cursor="interactive"
        role="img"
        aria-label="Interactive 3D creative compass sculpture representing design, technology, and classical rhythm. Drag to rotate."
        className="h-[340px] w-full max-w-[420px] cursor-grab active:cursor-grabbing sm:h-[400px]"
      />
      <p className="mt-2 text-xs tracking-wide text-[#566074]">
        Drag to rotate · Creativity, technology &amp; balance
      </p>
    </div>
  );
}
