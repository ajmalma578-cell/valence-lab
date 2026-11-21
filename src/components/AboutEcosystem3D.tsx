import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ORBIT_RINGS,
  SOFTWARE_ORBIT_ICONS,
  SoftwareIconId,
  computeDepthPresentation,
  getResponsiveEcosystemMetrics,
} from '../utils/ecosystem3D';

interface AboutEcosystem3DProps {
  isVisible: boolean;
  prefersReducedMotion: boolean;
}

const BRAND_BLUE = 0x1557f5;
const BRAND_GREY = 0xd6d9e0;
const BRAND_WHITE = 0xffffff;

const CUBE_VERTICES: ReadonlyArray<[number, number, number]> = [
  [-1, -1, -1],
  [1, -1, -1],
  [1, 1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
  [1, -1, 1],
  [1, 1, 1],
  [-1, 1, 1],
];

const CUBE_EDGES: ReadonlyArray<[number, number]> = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 4],
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
];

const FACE_MIDPOINTS: ReadonlyArray<[number, number, number]> = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
];

/**
 * Genuine minimal SVG line icons (no brand/language/tool logos, no text labels).
 */
const SoftwareLineIcon: React.FC<{ id: SoftwareIconId; className?: string }> = ({
  id,
  className = 'w-5 h-5',
}) => {
  const sharedProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (id) {
    case 'website':
      // Monitor
      return (
        <svg {...sharedProps}>
          <rect x="2.75" y="4" width="18.5" height="12.5" rx="2" />
          <line x1="8.5" y1="20" x2="15.5" y2="20" />
          <line x1="12" y1="16.5" x2="12" y2="20" />
        </svg>
      );
    case 'dashboard':
      // Layout dashboard
      return (
        <svg {...sharedProps}>
          <rect x="3.25" y="3.25" width="7.25" height="9" rx="1.5" />
          <rect x="13.5" y="3.25" width="7.25" height="5.25" rx="1.5" />
          <rect x="13.5" y="11.5" width="7.25" height="9.25" rx="1.5" />
          <rect x="3.25" y="15.25" width="7.25" height="5.5" rx="1.5" />
        </svg>
      );
    case 'ecommerce':
      // Shopping cart
      return (
        <svg {...sharedProps}>
          <circle cx="9" cy="19.5" r="1.4" />
          <circle cx="17.5" cy="19.5" r="1.4" />
          <path d="M2.5 4h2.6l2.1 10.6a1.5 1.5 0 0 0 1.48 1.2h8.9a1.5 1.5 0 0 0 1.46-1.15L20.5 7.5H6.1" />
        </svg>
      );
    case 'mobile':
      // Smartphone
      return (
        <svg {...sharedProps}>
          <rect x="6.5" y="2.75" width="11" height="18.5" rx="2.25" />
          <line x1="10.25" y1="17.75" x2="13.75" y2="17.75" />
        </svg>
      );
    case 'database':
      // Database
      return (
        <svg {...sharedProps}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.75" />
          <path d="M4.5 5.5v13c0 1.52 3.36 2.75 7.5 2.75s7.5-1.23 7.5-2.75v-13" />
          <path d="M4.5 12c0 1.52 3.36 2.75 7.5 2.75s7.5-1.23 7.5-2.75" />
        </svg>
      );
    case 'cloud':
      // Cloud software
      return (
        <svg {...sharedProps}>
          <path d="M6.8 18.25h10.7a4 4 0 0 0 .6-7.95 5.5 5.5 0 0 0-10.7-1.35A4.25 4.25 0 0 0 6.8 18.25Z" />
        </svg>
      );
    case 'store':
      // Shopping bag
      return (
        <svg {...sharedProps}>
          <path d="M5.25 7.5h13.5l1 12.25a1.5 1.5 0 0 1-1.5 1.5H5.75a1.5 1.5 0 0 1-1.5-1.5l1-12.25Z" />
          <path d="M8.75 7.5V6.25a3.25 3.25 0 0 1 6.5 0V7.5" />
        </svg>
      );
    case 'automation':
      // Workflow
      return (
        <svg {...sharedProps}>
          <rect x="3.25" y="3.5" width="6.25" height="6.25" rx="1.5" />
          <rect x="14.5" y="14.25" width="6.25" height="6.25" rx="1.5" />
          <circle cx="17.6" cy="6.6" r="2.6" />
          <path d="M9.5 6.6h5.5" />
          <path d="M6.4 9.75v4.2a3.4 3.4 0 0 0 3.4 3.4h4.7" />
        </svg>
      );
  }
};

function detectSoftwareWebGL(): boolean {
  try {
    const testCanvas = document.createElement('canvas');
    const gl = testCanvas.getContext('webgl2') || testCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createSoftShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      4,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(21, 87, 245, 0.14)');
    grad.addColorStop(0.38, 'rgba(17, 17, 17, 0.08)');
    grad.addColorStop(0.72, 'rgba(17, 17, 17, 0.025)');
    grad.addColorStop(1, 'rgba(17, 17, 17, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createCylinderEdge(
  p1: THREE.Vector3,
  p2: THREE.Vector3,
  radius: number,
  material: THREE.Material
): THREE.Mesh {
  const direction = new THREE.Vector3().subVectors(p2, p1);
  const length = direction.length();
  const geometry = new THREE.CylinderGeometry(radius, radius, length, 8, 1);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.addVectors(p1, p2).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(
    new THREE.Vector3(0, 1, 0),
    direction.normalize()
  );
  return mesh;
}

function buildCentralGeometricStructure(isSoftwareGl: boolean): {
  cubeGroup: THREE.Group;
  innerGroup: THREE.Group;
  nodeMeshes: THREE.Mesh[];
  corePulseMesh: THREE.Mesh;
} {
  const cubeGroup = new THREE.Group();
  const innerGroup = new THREE.Group();
  const nodeMeshes: THREE.Mesh[] = [];

  const outerHalf = 0.88;
  const innerHalf = 0.45;

  // Materials
  const outerGlassMat = new THREE.MeshPhysicalMaterial({
    color: BRAND_WHITE,
    transparent: true,
    opacity: isSoftwareGl ? 0.24 : 0.26,
    roughness: 0.14,
    metalness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.12,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const innerGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xfaf9f8,
    transparent: true,
    opacity: isSoftwareGl ? 0.36 : 0.42,
    roughness: 0.2,
    metalness: 0.08,
    clearcoat: 0.8,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const outerEdgeMat = new THREE.MeshStandardMaterial({
    color: BRAND_BLUE,
    emissive: BRAND_BLUE,
    emissiveIntensity: 0.34,
    roughness: 0.22,
    metalness: 0.28,
  });

  const innerEdgeMat = new THREE.MeshStandardMaterial({
    color: BRAND_BLUE,
    emissive: BRAND_BLUE,
    emissiveIntensity: 0.48,
    roughness: 0.25,
    metalness: 0.2,
  });

  const nodeCoreMat = new THREE.MeshStandardMaterial({
    color: BRAND_BLUE,
    emissive: BRAND_BLUE,
    emissiveIntensity: 0.42,
    roughness: 0.18,
    metalness: 0.22,
  });

  const nodeHaloMat = new THREE.MeshStandardMaterial({
    color: BRAND_WHITE,
    roughness: 0.15,
    metalness: 0.15,
  });

  const archLineMat = new THREE.LineBasicMaterial({
    color: BRAND_BLUE,
    transparent: true,
    opacity: 0.48,
  });

  const subtleLineMat = new THREE.LineBasicMaterial({
    color: BRAND_GREY,
    transparent: true,
    opacity: 0.72,
  });

  // 1. Subtle transparent white outer cube glass faces
  const outerBoxGeo = new THREE.BoxGeometry(
    outerHalf * 2,
    outerHalf * 2,
    outerHalf * 2
  );
  const outerBoxMesh = new THREE.Mesh(outerBoxGeo, outerGlassMat);
  outerBoxMesh.renderOrder = 2;
  cubeGroup.add(outerBoxMesh);

  // 2. Outer electric-blue architectural edges & circular blue connection nodes
  const outerVectors = CUBE_VERTICES.map(
    ([x, y, z]) => new THREE.Vector3(x * outerHalf, y * outerHalf, z * outerHalf)
  );
  const innerVectors = CUBE_VERTICES.map(
    ([x, y, z]) => new THREE.Vector3(x * innerHalf, y * innerHalf, z * innerHalf)
  );

  for (const [a, b] of CUBE_EDGES) {
    cubeGroup.add(createCylinderEdge(outerVectors[a], outerVectors[b], 0.017, outerEdgeMat));
  }

  const outerNodeGeo = new THREE.SphereGeometry(0.068, 20, 20);
  const outerRingGeo = new THREE.TorusGeometry(0.092, 0.008, 8, 24);
  const outerRingMat = new THREE.MeshBasicMaterial({
    color: BRAND_BLUE,
    transparent: true,
    opacity: 0.42,
  });

  outerVectors.forEach((v) => {
    const node = new THREE.Mesh(outerNodeGeo, nodeCoreMat);
    node.position.copy(v);
    cubeGroup.add(node);
    nodeMeshes.push(node);

    const accentRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    accentRing.position.copy(v);
    accentRing.lookAt(0, 0, 0);
    cubeGroup.add(accentRing);
  });

  // 3. Subtle face-center architectural nodes and delicate cross-bracing
  const faceNodeGeo = new THREE.SphereGeometry(0.032, 12, 12);
  const bracePositions: number[] = [];
  FACE_MIDPOINTS.forEach(([x, y, z]) => {
    const pos = new THREE.Vector3(x * outerHalf, y * outerHalf, z * outerHalf);
    const dot = new THREE.Mesh(faceNodeGeo, nodeHaloMat);
    dot.position.copy(pos);
    cubeGroup.add(dot);

    const ringDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 10, 10),
      nodeCoreMat
    );
    ringDot.position.copy(pos);
    cubeGroup.add(ringDot);

    // Connect face midpoint to central origin with thin architectural line
    bracePositions.push(0, 0, 0, pos.x, pos.y, pos.z);
  });
  const braceGeo = new THREE.BufferGeometry();
  braceGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(bracePositions, 3)
  );
  cubeGroup.add(new THREE.LineSegments(braceGeo, subtleLineMat));

  // 4. Thin electric-blue architectural diagonals linking outer cube vertices to inner cube vertices
  const diagPositions: number[] = [];
  for (let i = 0; i < 8; i++) {
    diagPositions.push(
      outerVectors[i].x,
      outerVectors[i].y,
      outerVectors[i].z,
      innerVectors[i].x,
      innerVectors[i].y,
      innerVectors[i].z
    );
  }
  const diagGeo = new THREE.BufferGeometry();
  diagGeo.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(diagPositions, 3)
  );
  cubeGroup.add(new THREE.LineSegments(diagGeo, archLineMat));

  // 5. Inner nested transparent cube + blue edges + inner corner nodes
  const innerBoxGeo = new THREE.BoxGeometry(
    innerHalf * 2,
    innerHalf * 2,
    innerHalf * 2
  );
  const innerBoxMesh = new THREE.Mesh(innerBoxGeo, innerGlassMat);
  innerBoxMesh.renderOrder = 1;
  innerGroup.add(innerBoxMesh);

  for (const [a, b] of CUBE_EDGES) {
    innerGroup.add(createCylinderEdge(innerVectors[a], innerVectors[b], 0.011, innerEdgeMat));
  }

  const innerNodeGeo = new THREE.SphereGeometry(0.04, 14, 14);
  innerVectors.forEach((v) => {
    const node = new THREE.Mesh(innerNodeGeo, nodeCoreMat);
    node.position.copy(v);
    innerGroup.add(node);
    nodeMeshes.push(node);
  });

  // 6. Central geometric core with subtle electric-blue pulse
  const corePulseGeo = new THREE.OctahedronGeometry(0.18, 0);
  const corePulseMat = new THREE.MeshStandardMaterial({
    color: BRAND_BLUE,
    emissive: BRAND_BLUE,
    emissiveIntensity: 0.65,
    roughness: 0.15,
    metalness: 0.15,
    transparent: true,
    opacity: 0.88,
  });
  const corePulseMesh = new THREE.Mesh(corePulseGeo, corePulseMat);
  innerGroup.add(corePulseMesh);

  cubeGroup.add(innerGroup);

  return { cubeGroup, innerGroup, nodeMeshes, corePulseMesh };
}

export const AboutEcosystem3D: React.FC<AboutEcosystem3DProps> = ({
  isVisible,
  prefersReducedMotion,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const iconButtonRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hoveredIconRef = useRef<number | null>(null);

  const [hoveredIconIndex, setHoveredIconIndex] = useState<number | null>(null);
  const [iconSizePx, setIconSizePx] = useState<number>(46);
  const [webglUnavailable, setWebglUnavailable] = useState<boolean>(false);
  const [isDraggingUI, setIsDraggingUI] = useState<boolean>(false);

  const prefersReducedMotionRef = useRef(prefersReducedMotion);
  prefersReducedMotionRef.current = prefersReducedMotion;

  useEffect(() => {
    hoveredIconRef.current = hoveredIconIndex;
  }, [hoveredIconIndex]);

  useEffect(() => {
    const stageEl = stageRef.current;
    const mountEl = canvasMountRef.current;
    if (!stageEl || !mountEl) return;

    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    );
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.pointerEvents = 'none';

    mountEl.innerHTML = '';
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural Studio Environment Map for crisp glass and blue-edge reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // Balanced studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xeaeaea, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdbe7ff, 0.9);
    rimLight.position.set(-6, -3, -5);
    scene.add(rimLight);

    const blueAccentLight = new THREE.PointLight(BRAND_BLUE, 1.2, 12);
    blueAccentLight.position.set(0, 1.2, 2.8);
    scene.add(blueAccentLight);

    // Camera
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.12, 9.3);
    camera.lookAt(0, 0, 0);

    // Root interactive group (rotates with drag + momentum + subtle idle spin)
    const ecosystemGroup = new THREE.Group();
    ecosystemGroup.rotation.set(0.34, -0.58, 0.08);
    scene.add(ecosystemGroup);

    // Central 3D Geometric Cube Structure
    const { cubeGroup, innerGroup, corePulseMesh } =
      buildCentralGeometricStructure(isSoftwareGl);
    ecosystemGroup.add(cubeGroup);

    // 3D Orbital Track Rings + Traveling Light Pulses
    const orbitGroups: THREE.Group[] = [];
    const pulseBeads: { mesh: THREE.Mesh; ringIndex: number; speed: number; offset: number }[] = [];
    const pulseBeadGeo = new THREE.SphereGeometry(0.045, 12, 12);
    const pulseBeadMat = new THREE.MeshBasicMaterial({
      color: BRAND_BLUE,
      transparent: true,
      opacity: 0.88,
    });

    ORBIT_RINGS.forEach((ring, idx) => {
      const orbitGroup = new THREE.Group();
      orbitGroup.rotation.set(ring.tiltX, ring.tiltY, ring.tiltZ);

      const ringGeo = new THREE.TorusGeometry(ring.radius, 0.0065, 8, 128);
      const ringMat = new THREE.MeshBasicMaterial({
        color: ring.isPrimary ? BRAND_BLUE : BRAND_GREY,
        transparent: true,
        opacity: ring.isPrimary ? 0.24 : 0.65,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2;
      orbitGroup.add(ringMesh);

      // Subtle traveling light pulse node on each orbit ring
      const bead = new THREE.Mesh(pulseBeadGeo, pulseBeadMat);
      orbitGroup.add(bead);
      pulseBeads.push({
        mesh: bead,
        ringIndex: idx,
        speed: ring.pulseSpeed,
        offset: idx * 2.1,
      });

      ecosystemGroup.add(orbitGroup);
      orbitGroups.push(orbitGroup);
    });

    // Soft grounded shadow plane directly beneath the floating sculpture
    const shadowTexture = createSoftShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 4.2),
      new THREE.MeshBasicMaterial({
        map: shadowTexture,
        transparent: true,
        depthWrite: false,
        opacity: 0.85,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.35;
    scene.add(shadowPlane);

    // Responsive sizing state
    let stageWidth = stageEl.clientWidth || 480;
    let stageHeight = stageEl.clientHeight || 480;
    let metrics = getResponsiveEcosystemMetrics(stageWidth);

    const applySize = () => {
      stageWidth = Math.max(240, stageEl.clientWidth || 480);
      stageHeight = Math.max(240, stageEl.clientHeight || 480);
      metrics = getResponsiveEcosystemMetrics(stageWidth);

      setIconSizePx((prev) => (prev !== metrics.iconSizePx ? metrics.iconSizePx : prev));

      camera.aspect = stageWidth / stageHeight;
      camera.position.z = metrics.cameraZ;
      camera.updateProjectionMatrix();
      renderer.setSize(stageWidth, stageHeight, false);

      cubeGroup.scale.setScalar(metrics.cubeScale);
      orbitGroups.forEach((group) => {
        group.scale.setScalar(metrics.orbitScale);
      });
      shadowPlane.scale.setScalar(metrics.cubeScale);
    };

    applySize();

    // Pre-allocated vectors for zero-GC per-frame orbit projection
    const localPos = new THREE.Vector3();
    const worldPos = new THREE.Vector3();
    const ndcPos = new THREE.Vector3();

    // Interaction & momentum state
    let isDragging = false;
    let activePointerId: number | null = null;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let velX = 0;
    let velY = 0;
    let pointerNormX = 0;
    let pointerNormY = 0;
    let elapsedSimTime = 0;
    let isInViewport = true;
    let isContextLost = false;
    let frameId = 0;
    let lastTimestamp = performance.now();

    const updateIconPositions = () => {
      ecosystemGroup.updateMatrixWorld(true);
      const maxScaledRadius = 2.52 * metrics.orbitScale;

      SOFTWARE_ORBIT_ICONS.forEach((spec, idx) => {
        const el = iconButtonRefs.current[idx];
        if (!el) return;

        const orbitGroup = orbitGroups[spec.orbitIndex];
        const angle = spec.initialAngle + elapsedSimTime * spec.speed;
        localPos.set(
          Math.cos(angle) * spec.baseRadius,
          0,
          Math.sin(angle) * spec.baseRadius
        );
        worldPos.copy(localPos).applyMatrix4(orbitGroup.matrixWorld);
        ndcPos.copy(worldPos).project(camera);

        const screenX = (ndcPos.x * 0.5 + 0.5) * stageWidth;
        const screenY = (-ndcPos.y * 0.5 + 0.5) * stageHeight;

        const { scale, opacity, zIndex } = computeDepthPresentation(
          worldPos.z,
          maxScaledRadius
        );

        const isHovered = hoveredIconRef.current === idx;
        const finalScale = isHovered ? Number((scale * 1.13).toFixed(3)) : scale;
        const finalOpacity = isHovered ? 1 : opacity;
        const finalZ = isHovered ? 35 : zIndex;

        el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(
          1
        )}px, 0) translate(-50%, -50%) scale(${finalScale})`;
        el.style.opacity = String(finalOpacity);
        el.style.zIndex = String(finalZ);
      });
    };

    const renderSingleFrame = (dt: number) => {
      if (isContextLost) return;

      const reduced = prefersReducedMotionRef.current;

      if (!reduced) {
        elapsedSimTime += dt;

        // Gentle central geometric structure rotation + smooth momentum damping
        if (!isDragging) {
          ecosystemGroup.rotation.y += (0.14 + velY) * dt;
          ecosystemGroup.rotation.x += velX * dt;

          const damp = Math.exp(-3.4 * dt);
          velX *= damp;
          velY *= damp;

          // Keep pitch within graceful architectural viewing limits
          const targetRestX = 0.34;
          if (Math.abs(velX) < 0.08) {
            ecosystemGroup.rotation.x = THREE.MathUtils.damp(
              ecosystemGroup.rotation.x,
              THREE.MathUtils.clamp(ecosystemGroup.rotation.x, -0.75, 0.92),
              2.2,
              dt
            );
          } else {
            ecosystemGroup.rotation.x = THREE.MathUtils.clamp(
              ecosystemGroup.rotation.x,
              -1.15,
              1.15
            );
          }
          // Subtle counter-rotation of inner crystal core
          innerGroup.rotation.y = -elapsedSimTime * 0.16;
          innerGroup.rotation.x = Math.sin(elapsedSimTime * 0.45) * 0.09;

          // Subtle breathing vertical levitation
          ecosystemGroup.position.y = Math.sin(elapsedSimTime * 0.9) * 0.06;
          // Subtle blue light pulse on core
          const pulse = 0.5 + 0.5 * Math.sin(elapsedSimTime * 1.8);
          corePulseMesh.scale.setScalar(0.92 + pulse * 0.14);
          (corePulseMesh.material as THREE.MeshStandardMaterial).emissiveIntensity =
            0.48 + pulse * 0.42;
          blueAccentLight.intensity = 1.0 + pulse * 0.45;
          void targetRestX;
        }

        // Advance traveling light pulses on orbital paths
        pulseBeads.forEach((bead) => {
          const ring = ORBIT_RINGS[bead.ringIndex];
          const a = bead.offset + elapsedSimTime * bead.speed;
          bead.mesh.position.set(
            Math.cos(a) * ring.radius,
            0,
            Math.sin(a) * ring.radius
          );
        });
      }

      // Subtle mouse-driven perspective camera parallax on desktop
      const targetCamX = reduced ? 0 : pointerNormX * 0.42;
      const targetCamY = reduced ? 0.12 : 0.12 + pointerNormY * 0.32;
      camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 4.2, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 4.2, dt);
      camera.lookAt(0, 0, 0);

      updateIconPositions();
      renderer.render(scene, camera);
    };

    const scheduleAfterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (!isInViewport || isContextLost) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const stopLoop = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        window.clearTimeout(frameId);
        frameId = 0;
      }
    };

    const tick = () => {
      if (!isInViewport || isContextLost) {
        frameId = 0;
        return;
      }
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTimestamp) / 1000));
      lastTimestamp = now;

      renderSingleFrame(dt);

      if (prefersReducedMotionRef.current) {
        frameId = 0;
        return;
      }

      if (isSoftwareGl) {
        scheduleAfterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      stopLoop();
      lastTimestamp = performance.now();
      if (prefersReducedMotionRef.current) {
        renderSingleFrame(0.016);
        return;
      }
      if (isInViewport && !isContextLost) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    // Pre-warm shaders on hardware GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer / Touch Drag & Hover Parallax Handlers
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      isDragging = true;
      activePointerId = e.pointerId;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      velX = 0;
      velY = 0;
      setIsDraggingUI(true);
      try {
        stageEl.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture unavailable
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = stageEl.getBoundingClientRect();
      if (e.pointerType === 'mouse' && rect.width > 0 && rect.height > 0) {
        pointerNormX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerNormY = -(((e.clientY - rect.top) / rect.height - 0.5) * 2);
      }

      if (!isDragging || activePointerId !== e.pointerId) return;

      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;

      const sensitivity = e.pointerType === 'touch' ? 0.0095 : 0.0075;
      ecosystemGroup.rotation.y += dx * sensitivity;
      ecosystemGroup.rotation.x = THREE.MathUtils.clamp(
        ecosystemGroup.rotation.x + dy * sensitivity,
        -1.2,
        1.2
      );

      velY = THREE.MathUtils.clamp(dx * 0.16, -4.5, 4.5);
      velX = THREE.MathUtils.clamp(dy * 0.14, -3.5, 3.5);

      // Update projected icon coordinates immediately for crisp zero-latency drag feel
      updateIconPositions();
      if (prefersReducedMotionRef.current) {
        renderer.render(scene, camera);
      }
    };

    const endDrag = (e: PointerEvent) => {
      if (activePointerId !== e.pointerId) return;
      isDragging = false;
      activePointerId = null;
      setIsDraggingUI(false);
      try {
        stageEl.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if already released
      }
    };

    const onPointerLeave = () => {
      pointerNormX = 0;
      pointerNormY = 0;
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      stopLoop();
    };

    const onContextRestored = () => {
      isContextLost = false;
      startLoop();
    };

    stageEl.addEventListener('pointerdown', onPointerDown);
    stageEl.addEventListener('pointermove', onPointerMove);
    stageEl.addEventListener('pointerup', endDrag);
    stageEl.addEventListener('pointercancel', endDrag);
    stageEl.addEventListener('pointerleave', onPointerLeave);
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // ResizeObserver for crisp responsive sizing
    let resizeObserver: ResizeObserver | null = null;
    const onWindowResize = () => {
      applySize();
      if (prefersReducedMotionRef.current) {
        renderSingleFrame(0.016);
      }
    };
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(onWindowResize);
      resizeObserver.observe(stageEl);
    } else {
      window.addEventListener('resize', onWindowResize, { passive: true });
    }

    // IntersectionObserver pauses animation outside the viewport
    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const visible = Boolean(entries[0]?.isIntersecting);
          if (visible !== isInViewport) {
            isInViewport = visible;
            if (visible) {
              startLoop();
            } else {
              stopLoop();
            }
          }
        },
        { rootMargin: '120px 0px 120px 0px', threshold: 0 }
      );
      io.observe(stageEl);
    }

    // Initial render + kick off loop
    renderSingleFrame(0.016);
    startLoop();

    return () => {
      stopLoop();
      if (io) io.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener('resize', onWindowResize);

      stageEl.removeEventListener('pointerdown', onPointerDown);
      stageEl.removeEventListener('pointermove', onPointerMove);
      stageEl.removeEventListener('pointerup', endDrag);
      stageEl.removeEventListener('pointercancel', endDrag);
      stageEl.removeEventListener('pointerleave', onPointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        onContextRestored
      );

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh || (obj as THREE.LineSegments).isLineSegments) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      shadowTexture.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  // Fallback static geometric cube wireframe if WebGL is unavailable
  if (webglUnavailable) {
    return (
      <div
        data-testid="about-3d-ecosystem-fallback"
        className="relative w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[520px] aspect-square mx-auto flex items-center justify-center"
      >
        <svg
          viewBox="0 0 360 360"
          className="w-full h-full"
          fill="none"
          role="img"
          aria-label="VALENCE LAB 3D geometric software ecosystem"
        >
          <ellipse cx="180" cy="180" rx="145" ry="54" stroke="#EAEAEA" strokeWidth="1.2" transform="rotate(-14 180 180)" />
          <ellipse cx="180" cy="180" rx="145" ry="54" stroke="#1557F5" strokeOpacity="0.25" strokeWidth="1.2" transform="rotate(42 180 180)" />
          <polygon points="180,82 256,126 256,214 180,258 104,214 104,126" fill="#FFFFFF" fillOpacity="0.55" stroke="#1557F5" strokeWidth="2" />
          <path d="M180 82 L180 170 L256 126 M180 170 L104 126 M180 170 L180 258" stroke="#1557F5" strokeWidth="1.8" />
          <circle cx="180" cy="82" r="5" fill="#1557F5" />
          <circle cx="256" cy="126" r="5" fill="#1557F5" />
          <circle cx="256" cy="214" r="5" fill="#1557F5" />
          <circle cx="180" cy="258" r="5" fill="#1557F5" />
          <circle cx="104" cy="214" r="5" fill="#1557F5" />
          <circle cx="104" cy="126" r="5" fill="#1557F5" />
          <circle cx="180" cy="170" r="6" fill="#1557F5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full flex items-center justify-center select-none ${
        prefersReducedMotion
          ? ''
          : 'transition-[opacity,transform] duration-700 ease-out'
      } ${
        isVisible || prefersReducedMotion
          ? 'opacity-100 scale-100 translate-y-0'
          : 'opacity-0 scale-95 translate-y-4'
      }`}
    >
      {/* Interactive 3D Stage (Touch drag inside stage; normal scroll outside) */}
      <div
        ref={stageRef}
        data-testid="about-3d-ecosystem"
        role="application"
        aria-label="Interactive 3D rotating geometric structure with eight orbiting software icons"
        className={`relative w-full max-w-[330px] h-[330px] sm:max-w-[440px] sm:h-[440px] lg:max-w-[540px] lg:h-[520px] mx-auto touch-none ${
          isDraggingUI ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Subtle ambient electric-blue glow beneath central geometry */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center z-0"
        >
          <div
            className="w-[64%] h-[64%] rounded-full"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(21, 87, 245, 0.11) 0%, rgba(21, 87, 245, 0.03) 50%, transparent 74%)',
            }}
          />
        </div>

        {/* Isolated WebGL Canvas Container (z-index 10 for true front/back icon occlusion) */}
        <div
          ref={canvasMountRef}
          className="pointer-events-none absolute inset-0 z-10"
        />

        {/* Eight Orbiting Software-Related SVG Line Icons (Zero Text Labels) */}
        {SOFTWARE_ORBIT_ICONS.map((icon, index) => {
          const isHovered = hoveredIconIndex === index;
          return (
            <div
              key={icon.id}
              ref={(el) => {
                iconButtonRefs.current[index] = el;
              }}
              data-testid={`about-orbit-icon-${icon.id}`}
              aria-label={icon.ariaLabel}
              onPointerEnter={() => setHoveredIconIndex(index)}
              onPointerLeave={() =>
                setHoveredIconIndex((prev) => (prev === index ? null : prev))
              }
              style={{
                width: `${iconSizePx}px`,
                height: `${iconSizePx}px`,
                left: 0,
                top: 0,
                willChange: prefersReducedMotion ? undefined : 'transform, opacity',
              }}
              className={`absolute rounded-full bg-white flex items-center justify-center text-[#1557F5] transition-[border-color,box-shadow,background-color] duration-200 ${
                isHovered
                  ? 'border border-[#1557F5] ring-4 ring-[#1557F5]/14 shadow-[0_14px_30px_-8px_rgba(21,87,245,0.34)]'
                  : 'border border-[#EAEAEA] shadow-[0_10px_24px_-10px_rgba(17,17,17,0.16)]'
              }`}
            >
              <SoftwareLineIcon
                id={icon.id}
                className={iconSizePx <= 38 ? 'w-[18px] h-[18px]' : 'w-[21px] h-[21px]'}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
