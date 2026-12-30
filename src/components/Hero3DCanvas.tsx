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

function createArtboardTexture(anisotropy: number, variant: 'grid' | 'ui'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = variant === 'ui' ? '#FFFFFF' : '#F6F2EA';
    ctx.fillRect(0, 0, 512, 384);

    if (variant === 'grid') {
      ctx.strokeStyle = 'rgba(108, 99, 181, 0.22)';
      ctx.lineWidth = 2;
      for (let x = 32; x < 512; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 384);
        ctx.stroke();
      }
      for (let y = 32; y < 384; y += 48) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(512, y);
        ctx.stroke();
      }
      // Subtle geometric bezier arc
      ctx.strokeStyle = 'rgba(74, 111, 165, 0.65)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(64, 288);
      ctx.bezierCurveTo(160, 80, 340, 290, 448, 112);
      ctx.stroke();

      // Anchor nodes
      const nodes = [
        [64, 288],
        [448, 112],
      ];
      nodes.forEach(([nx, ny]) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#6C63B5';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(nx, ny, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    } else {
      // Minimal UI frame wireframe
      ctx.fillStyle = '#ECE9F8';
      ctx.fillRect(28, 28, 160, 22);
      ctx.fillStyle = '#152036';
      ctx.fillRect(28, 66, 260, 14);
      ctx.fillStyle = '#D6CFC1';
      ctx.fillRect(28, 94, 340, 10);
      ctx.fillRect(28, 114, 280, 10);

      // Two balanced card blocks
      ctx.fillStyle = '#F4F0E8';
      ctx.fillRect(28, 152, 214, 192);
      ctx.fillRect(266, 152, 218, 192);
      ctx.fillStyle = '#6C63B5';
      ctx.fillRect(48, 290, 96, 28);
      ctx.fillStyle = '#4A6FA5';
      ctx.fillRect(286, 180, 178, 86);
      ctx.fillStyle = '#B5925B';
      ctx.beginPath();
      ctx.arc(82, 214, 28, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  return tex;
}

function createBeveledDiamondGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.85);
  shape.quadraticCurveTo(0.18, 0.18, 0.72, 0);
  shape.quadraticCurveTo(0.18, -0.18, 0, -0.85);
  shape.quadraticCurveTo(-0.18, -0.18, -0.72, 0);
  shape.quadraticCurveTo(-0.18, 0.18, 0, 0.85);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.045,
    bevelSegments: 4,
    curveSegments: 24,
  });
  geo.center();
  return geo;
}

export function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 620;
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.set(0, 0.15, 7.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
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

    const maxAniso = renderer.capabilities.getMaxAnisotropy();

    // Balanced 3-point warm/cool studio lighting
    const hemi = new THREE.HemisphereLight(0xf2f4ff, 0xe8dfd0, 1.15);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff3de, 2.2);
    keyLight.position.set(5, 6, 6);
    keyLight.castShadow = !isSoftwareGl;
    if (!isSoftwareGl) {
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      const d = 4.5;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xaab5eb, 1.45);
    rimLight.position.set(-5, 2.5, -4);
    scene.add(rimLight);

    // Materials with restrained atelier roughness/metalness contrast
    const lavenderMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0x766fb8,
      metalness: 0.78,
      roughness: 0.22,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xb6955e,
      metalness: 0.92,
      roughness: 0.22,
    });

    const porcelainMat = new THREE.MeshStandardMaterial({
      color: 0xf5f0e6,
      metalness: 0.04,
      roughness: 0.64,
    });

    const steelBlueMat = new THREE.MeshPhysicalMaterial({
      color: 0x4f6d99,
      metalness: 0.42,
      roughness: 0.28,
      clearcoat: 0.65,
    });

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xeeecfb,
      metalness: 0.02,
      roughness: 0.12,
      transmission: isSoftwareGl ? 0 : 0.82,
      transparent: true,
      opacity: isSoftwareGl ? 0.38 : 0.96,
      ior: 1.48,
      thickness: 0.35,
      clearcoat: 1.0,
      depthWrite: false,
    });

    const texGrid = createArtboardTexture(maxAniso, 'grid');
    const texUi = createArtboardTexture(maxAniso, 'ui');

    const gridFaceMat = new THREE.MeshStandardMaterial({
      map: texGrid,
      roughness: 0.58,
      metalness: 0.02,
    });
    const uiFaceMat = new THREE.MeshStandardMaterial({
      map: texUi,
      roughness: 0.55,
      metalness: 0.02,
    });

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Sculptural beveled vector diamond cluster (upper-left accent behind portrait)
    const diamondGroup = new THREE.Group();
    const diamondGeo = createBeveledDiamondGeometry();
    const diamondMesh = new THREE.Mesh(diamondGeo, lavenderMetalMat);
    diamondMesh.castShadow = !isSoftwareGl;
    const diamondRingGeo = new THREE.TorusGeometry(0.68, 0.032, 20, 64);
    const diamondRing = new THREE.Mesh(diamondRingGeo, brassMat);
    diamondRing.rotation.x = Math.PI * 0.36;
    const diamondCoreGeo = new THREE.SphereGeometry(0.11, 20, 20);
    const diamondCore = new THREE.Mesh(diamondCoreGeo, porcelainMat);
    diamondCore.position.set(0.68, 0.18, 0.1);
    diamondGroup.add(diamondMesh, diamondRing, diamondCore);
    diamondGroup.position.set(-2.38, 1.42, -0.35);
    diamondGroup.scale.setScalar(0.86);
    rootGroup.add(diamondGroup);

    // 2. Architectural brass & steel orbital ring framing portrait depth (bottom-right)
    const ringAssembly = new THREE.Group();
    const outerRingGeo = new THREE.TorusGeometry(1.05, 0.045, 24, 96);
    const outerRing = new THREE.Mesh(outerRingGeo, brassMat);
    const innerRingGeo = new THREE.TorusGeometry(0.76, 0.028, 20, 72);
    const innerRing = new THREE.Mesh(innerRingGeo, steelBlueMat);
    innerRing.rotation.y = Math.PI * 0.35;
    const nodeGeo = new THREE.OctahedronGeometry(0.12, 0);
    const nodeA = new THREE.Mesh(nodeGeo, lavenderMetalMat);
    nodeA.position.set(1.05, 0, 0);
    const nodeB = new THREE.Mesh(nodeGeo, porcelainMat);
    nodeB.position.set(-0.76, 0.45, 0.2);
    ringAssembly.add(outerRing, innerRing, nodeA, nodeB);
    ringAssembly.position.set(2.35, -1.25, -0.5);
    ringAssembly.rotation.set(0.45, -0.35, 0.2);
    rootGroup.add(ringAssembly);

    // 3. Floating translucent glass prism slab (upper-right)
    const prismGroup = new THREE.Group();
    const slabGeo = new THREE.BoxGeometry(1.18, 1.46, 0.09);
    const slabMesh = new THREE.Mesh(slabGeo, glassMat);
    slabMesh.renderOrder = 2;
    const slabEdgeGeo = new THREE.EdgesGeometry(slabGeo);
    const slabEdgeMat = new THREE.LineBasicMaterial({
      color: 0x6c63b5,
      transparent: true,
      opacity: 0.42,
    });
    const slabEdges = new THREE.LineSegments(slabEdgeGeo, slabEdgeMat);
    const pinGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.14, 16);
    const pinMesh = new THREE.Mesh(pinGeo, brassMat);
    pinMesh.rotation.x = Math.PI / 2;
    pinMesh.position.set(0.4, 0.52, 0.05);
    prismGroup.add(slabMesh, slabEdges, pinMesh);
    prismGroup.position.set(2.42, 1.38, -0.85);
    prismGroup.rotation.set(-0.18, -0.45, 0.16);
    rootGroup.add(prismGroup);

    // 4. Layered mini artboard frame (bottom-left)
    const artboardGroup = new THREE.Group();
    const backingGeo = new THREE.BoxGeometry(1.48, 1.12, 0.06);
    const backingMesh = new THREE.Mesh(backingGeo, porcelainMat);
    backingMesh.castShadow = !isSoftwareGl;
    const faceGeo = new THREE.PlaneGeometry(1.36, 1.0);
    const uiFace = new THREE.Mesh(faceGeo, uiFaceMat);
    uiFace.position.z = 0.032;
    const secondBackingGeo = new THREE.BoxGeometry(1.22, 0.9, 0.045);
    const secondBacking = new THREE.Mesh(secondBackingGeo, porcelainMat);
    secondBacking.position.set(-0.28, -0.22, -0.18);
    const gridFaceGeo = new THREE.PlaneGeometry(1.12, 0.8);
    const gridFace = new THREE.Mesh(gridFaceGeo, gridFaceMat);
    gridFace.position.set(-0.28, -0.22, -0.155);
    artboardGroup.add(backingMesh, uiFace, secondBacking, gridFace);
    artboardGroup.position.set(-2.32, -1.28, -0.25);
    artboardGroup.rotation.set(-0.12, 0.36, -0.09);
    rootGroup.add(artboardGroup);

    // 5. Subtle floating bead spheres (InstancedMesh)
    const sphereGeo = new THREE.SphereGeometry(0.055, 16, 16);
    const beadCount = 24;
    const beadMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.55,
    });
    const beads = new THREE.InstancedMesh(sphereGeo, beadMat, beadCount);
    const dummy = new THREE.Object3D();
    const palette = [
      new THREE.Color(0x6c63b5),
      new THREE.Color(0xc9a56b),
      new THREE.Color(0x4a6fa5),
      new THREE.Color(0xd7d1e9),
    ];
    for (let i = 0; i < beadCount; i++) {
      const angle = (i / beadCount) * Math.PI * 2;
      const radius = 2.65 + (i % 3) * 0.48;
      dummy.position.set(
        Math.cos(angle) * radius * 1.15,
        Math.sin(angle) * radius * 0.72,
        -1.2 + (i % 4) * 0.35
      );
      const s = 0.65 + ((i * 37) % 10) * 0.08;
      dummy.scale.setScalar(s);
      dummy.updateMatrix();
      beads.setMatrixAt(i, dummy.matrix);
      beads.setColorAt(i, palette[i % palette.length]);
    }
    beads.computeBoundingSphere();
    rootGroup.add(beads);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let pointerX = 0;
    let pointerY = 0;
    let frameId = 0;
    let disposed = false;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 620;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize);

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

    const renderFrame = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = prefersReducedMotion ? 0 : clock.elapsedTime;

      rootGroup.rotation.y = THREE.MathUtils.damp(
        rootGroup.rotation.y,
        pointerX * 0.16,
        3.5,
        dt
      );
      rootGroup.rotation.x = THREE.MathUtils.damp(
        rootGroup.rotation.x,
        pointerY * 0.1,
        3.5,
        dt
      );

      diamondGroup.position.y = 1.42 + Math.sin(t * 0.65) * 0.08;
      diamondGroup.rotation.y = t * 0.2 + pointerX * 0.2;
      diamondGroup.rotation.z = Math.sin(t * 0.32) * 0.07;

      ringAssembly.position.y = -1.25 + Math.cos(t * 0.55) * 0.09;
      ringAssembly.rotation.z = 0.2 + t * 0.11;
      ringAssembly.rotation.x = 0.45 + Math.sin(t * 0.36) * 0.09;

      prismGroup.position.y = 1.38 + Math.cos(t * 0.5 + 1.2) * 0.07;
      prismGroup.rotation.y = -0.45 + Math.sin(t * 0.3) * 0.12;

      artboardGroup.position.y = -1.28 + Math.sin(t * 0.58 + 0.8) * 0.06;
      artboardGroup.rotation.y = 0.36 + Math.cos(t * 0.28) * 0.08;

      beads.rotation.z = t * 0.025;

      renderer.render(scene, camera);

      if (prefersReducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(renderFrame);
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      diamondGeo.dispose();
      diamondRingGeo.dispose();
      diamondCoreGeo.dispose();
      outerRingGeo.dispose();
      innerRingGeo.dispose();
      nodeGeo.dispose();
      slabGeo.dispose();
      slabEdgeGeo.dispose();
      pinGeo.dispose();
      backingGeo.dispose();
      faceGeo.dispose();
      secondBackingGeo.dispose();
      gridFaceGeo.dispose();
      sphereGeo.dispose();

      lavenderMetalMat.dispose();
      brassMat.dispose();
      porcelainMat.dispose();
      steelBlueMat.dispose();
      glassMat.dispose();
      gridFaceMat.dispose();
      uiFaceMat.dispose();
      slabEdgeMat.dispose();
      beadMat.dispose();

      texGrid.dispose();
      texUi.dispose();
      envMap.dispose();
      roomEnv.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-6 -inset-y-8 z-0 sm:-inset-x-10 sm:-inset-y-10"
    />
  );
}
