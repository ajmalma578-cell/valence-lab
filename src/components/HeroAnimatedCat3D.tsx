import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

interface HeroAnimatedCat3DProps {
  className?: string;
  prefersReducedMotion?: boolean;
}

// Scene storyboard phases
type AnimationScene =
  | 'scene_01_waiting'
  | 'scene_02_action'
  | 'scene_03_switch_on'
  | 'scene_04_activation'
  | 'scene_05_success';

/**
 * Creates a procedural 512x512 canvas texture with orange tabby fur & tiger stripes.
 */
function createTabbyFurTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Base warm ginger-orange fur
    const gradient = ctx.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, '#f99b38');
    gradient.addColorStop(0.5, '#ea7617');
    gradient.addColorStop(1, '#d85f09');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle fine fur grain
    ctx.fillStyle = 'rgba(255, 235, 200, 0.08)';
    for (let i = 0; i < 800; i++) {
      const rx = Math.random() * 512;
      const ry = Math.random() * 512;
      ctx.fillRect(rx, ry, 2, 4);
    }

    // Tabby stripes (caramel / dark ginger stripes)
    ctx.strokeStyle = 'rgba(146, 50, 4, 0.85)';
    ctx.fillStyle = 'rgba(146, 50, 4, 0.85)';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';

    // Forehead "M" mark & stripes
    ctx.beginPath();
    ctx.moveTo(256, 40);
    ctx.lineTo(256, 120);
    ctx.moveTo(220, 60);
    ctx.lineTo(236, 130);
    ctx.moveTo(292, 60);
    ctx.lineTo(276, 130);
    ctx.stroke();

    // Cheek tiger stripes (left)
    const drawTaperedStripe = (x1: number, y1: number, cx: number, cy: number, x2: number, y2: number) => {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(cx, cy, x2, y2);
      ctx.stroke();
    };

    drawTaperedStripe(40, 200, 110, 215, 170, 225);
    drawTaperedStripe(30, 250, 105, 260, 160, 270);
    drawTaperedStripe(45, 300, 110, 305, 155, 312);

    // Cheek tiger stripes (right)
    drawTaperedStripe(472, 200, 402, 215, 342, 225);
    drawTaperedStripe(482, 250, 407, 260, 352, 270);
    drawTaperedStripe(467, 300, 402, 305, 357, 312);

    // Body & tail horizontal bands
    for (let y = 360; y < 512; y += 38) {
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(100, y);
      ctx.quadraticCurveTo(256, y + 16, 412, y);
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

/**
 * Creates procedural 256x256 cat eye texture with vivid emerald iris and catchlight.
 */
function createCatEyeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Sclera
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 256, 256);

    // Emerald iris outer
    const radial = ctx.createRadialGradient(128, 128, 20, 128, 128, 110);
    radial.addColorStop(0, '#34d399');
    radial.addColorStop(0.5, '#059669');
    radial.addColorStop(0.85, '#047857');
    radial.addColorStop(1, '#064e3b');
    ctx.fillStyle = radial;
    ctx.beginPath();
    ctx.arc(128, 128, 110, 0, Math.PI * 2);
    ctx.fill();

    // Iris spokes
    ctx.strokeStyle = 'rgba(5, 150, 105, 0.4)';
    ctx.lineWidth = 2;
    for (let a = 0; a < Math.PI * 2; a += 0.15) {
      ctx.beginPath();
      ctx.moveTo(128 + Math.cos(a) * 35, 128 + Math.sin(a) * 35);
      ctx.lineTo(128 + Math.cos(a) * 105, 128 + Math.sin(a) * 105);
      ctx.stroke();
    }

    // Pupil (almond/oval cat pupil)
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.ellipse(128, 128, 38, 76, 0, 0, Math.PI * 2);
    ctx.fill();

    // Specular highlight reflections (matches character reference)
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(104, 100, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(150, 152, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Creates subtle switch panel graphic texture with VALENCE LAB logo branding.
 */
function createSwitchFaceplateTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 256, 512);

    // Subtle edge border
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, 232, 488);

    // VALENCE LAB branding at top
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 22px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('VALENCE LAB', 128, 64);

    ctx.fillStyle = '#1557F5';
    ctx.font = 'bold 13px system-ui, -apple-system, sans-serif';
    ctx.fillText('DIGITAL SWITCH', 128, 86);

    // Bottom status label
    ctx.fillStyle = '#64748b';
    ctx.font = 'bold 12px system-ui, -apple-system, sans-serif';
    ctx.fillText('ONLINE POWER', 128, 460);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Synthesizes a crisp, subtle mechanical switch click via Web Audio API.
 */
function playSwitchSound(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const t = ctx.currentTime;
    // Primary mechanical snap
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1200, t);
    osc.frequency.exponentialRampToValueAtTime(140, t + 0.04);

    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.055);

    // Subtle second resonance thud
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(320, t + 0.012);
    osc2.frequency.exponentialRampToValueAtTime(80, t + 0.08);

    gain2.gain.setValueAtTime(0.25, t + 0.012);
    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.085);

    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(t + 0.012);
    osc2.stop(t + 0.09);
  } catch {
    // Graceful fallback if audio is blocked
  }
}

export const HeroAnimatedCat3D: React.FC<HeroAnimatedCat3DProps> = ({
  className = '',
  prefersReducedMotion = false,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [sceneState, setSceneState] = useState<AnimationScene>(
    prefersReducedMotion ? 'scene_05_success' : 'scene_01_waiting'
  );
  const [isSwitchOn, setIsSwitchOn] = useState<boolean>(prefersReducedMotion);
  const [userInteracted, setUserInteracted] = useState<boolean>(false);

  // Manual toggle trigger
  const handleToggleSwitch = useCallback(() => {
    setUserInteracted(true);
    setIsSwitchOn((prev) => {
      const next = !prev;
      playSwitchSound();
      setSceneState(next ? 'scene_05_success' : 'scene_01_waiting');
      return next;
    });
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL
    const isSoftwareGl = (() => {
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
    })();

    // Setup Three.js Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 400;
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(0.18, 1.25, 4.45);
    camera.lookAt(0.12, 1.05, 0);

    // Environment map for authentic PBR reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Textures
    const furTexture = createTabbyFurTexture();
    const eyeTexture = createCatEyeTexture();
    const faceplateTexture = createSwitchFaceplateTexture();

    // Materials Library
    const furMaterial = new THREE.MeshStandardMaterial({
      map: furTexture,
      roughness: 0.65,
      metalness: 0.05,
    });

    const creamMuzzleMaterial = new THREE.MeshStandardMaterial({
      color: 0xfff3e0,
      roughness: 0.6,
      metalness: 0.02,
    });

    const pinkNoseMaterial = new THREE.MeshStandardMaterial({
      color: 0xf598a8,
      roughness: 0.45,
      metalness: 0.05,
    });

    const eyeMaterial = new THREE.MeshStandardMaterial({
      map: eyeTexture,
      roughness: 0.15,
      metalness: 0.05,
    });

    const yellowGlassesMaterial = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      roughness: 0.25,
      metalness: 0.2,
    });

    const glassesLensMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: isSoftwareGl ? 0 : 0.9,
      transparent: true,
      opacity: isSoftwareGl ? 0.35 : 1,
      roughness: 0.08,
      ior: 1.5,
    });

    const navyHoodieMaterial = new THREE.MeshStandardMaterial({
      color: 0x1b283d,
      roughness: 0.8,
      metalness: 0.05,
    });

    const headphonesWhiteMaterial = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.3,
      metalness: 0.2,
    });

    const electricBlueMaterial = new THREE.MeshStandardMaterial({
      color: 0x1557f5,
      roughness: 0.35,
      metalness: 0.15,
    });

    const switchLedMaterial = new THREE.MeshStandardMaterial({
      color: prefersReducedMotion ? 0x1557f5 : 0x94a3b8,
      emissive: prefersReducedMotion ? 0x1557f5 : 0x000000,
      emissiveIntensity: prefersReducedMotion ? 2.8 : 0,
      roughness: 0.2,
    });

    const plinthMaterial = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.4,
      metalness: 0.08,
    });

    // -------------------------------------------------------------------------
    // 1. Studio Pedestal / Plinth
    // -------------------------------------------------------------------------
    const plinthGroup = new THREE.Group();
    const plinthGeom = new THREE.CylinderGeometry(1.65, 1.72, 0.25, 48);
    const plinthMesh = new THREE.Mesh(plinthGeom, plinthMaterial);
    plinthMesh.position.y = -0.125;
    plinthMesh.receiveShadow = true;
    plinthGroup.add(plinthMesh);

    // Subtle plinth rim accent
    const rimGeom = new THREE.TorusGeometry(1.68, 0.02, 16, 64);
    rimGeom.rotateX(Math.PI / 2);
    const rimMesh = new THREE.Mesh(
      rimGeom,
      new THREE.MeshStandardMaterial({ color: 0x1557f5, roughness: 0.3, metalness: 0.4 })
    );
    rimMesh.position.y = -0.01;
    plinthGroup.add(rimMesh);
    scene.add(plinthGroup);

    // -------------------------------------------------------------------------
    // 2. Wall Switch Beside the Cat (Right side)
    // -------------------------------------------------------------------------
    const switchRoot = new THREE.Group();
    switchRoot.position.set(0.88, 1.05, 0.15);
    switchRoot.rotation.y = -0.15; // angled gently toward viewer & cat

    // Wall mounting plate
    const wallPlateGeom = new THREE.BoxGeometry(0.72, 1.08, 0.08);
    const wallPlateMesh = new THREE.Mesh(wallPlateGeom, [
      plinthMaterial, // px
      plinthMaterial, // nx
      plinthMaterial, // py
      plinthMaterial, // ny
      new THREE.MeshStandardMaterial({ map: faceplateTexture, roughness: 0.3, metalness: 0.05 }), // pz (face)
      plinthMaterial, // nz
    ]);
    wallPlateMesh.castShadow = true;
    wallPlateMesh.receiveShadow = true;
    switchRoot.add(wallPlateMesh);

    // Switch rocker housing recess
    const housingGeom = new THREE.BoxGeometry(0.38, 0.58, 0.04);
    const housingMesh = new THREE.Mesh(
      housingGeom,
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 })
    );
    housingMesh.position.set(0, -0.02, 0.045);
    switchRoot.add(housingMesh);

    // Switch Rocker (pivoting switch mechanism)
    const rockerPivot = new THREE.Group();
    rockerPivot.position.set(0, -0.02, 0.055);

    const rockerGeom = new THREE.BoxGeometry(0.32, 0.52, 0.09);
    // Center geometry so pivot is along the middle horizontal X axis
    const rockerMesh = new THREE.Mesh(rockerGeom, electricBlueMaterial);
    rockerMesh.castShadow = true;
    rockerMesh.receiveShadow = true;
    rockerPivot.add(rockerMesh);

    // Subtle tactile power dot on rocker top
    const powerDotGeom = new THREE.CylinderGeometry(0.022, 0.022, 0.015, 16);
    powerDotGeom.rotateX(Math.PI / 2);
    const powerDotMesh = new THREE.Mesh(
      powerDotGeom,
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 })
    );
    powerDotMesh.position.set(0, 0.14, 0.046);
    rockerPivot.add(powerDotMesh);

    // Initial rocker angle: OFF (+18° tilted up) or ON (-18° tilted down)
    const offAngle = 0.32;
    const onAngle = -0.32;
    rockerPivot.rotation.x = prefersReducedMotion ? onAngle : offAngle;
    switchRoot.add(rockerPivot);

    // LED status indicator jewel
    const ledGeom = new THREE.CylinderGeometry(0.035, 0.035, 0.025, 24);
    ledGeom.rotateX(Math.PI / 2);
    const ledMesh = new THREE.Mesh(ledGeom, switchLedMaterial);
    ledMesh.position.set(0, 0.38, 0.048);
    switchRoot.add(ledMesh);

    // Activation Pulse Wave Ring
    const pulseRingGeom = new THREE.RingGeometry(0.04, 0.08, 36);
    const pulseRingMaterial = new THREE.MeshBasicMaterial({
      color: 0x1557f5,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const pulseRingMesh = new THREE.Mesh(pulseRingGeom, pulseRingMaterial);
    pulseRingMesh.position.set(0, -0.02, 0.09);
    switchRoot.add(pulseRingMesh);

    scene.add(switchRoot);

    // -------------------------------------------------------------------------
    // 3. Orange Tabby Mascot 3D Character (Matching Character Reference)
    // -------------------------------------------------------------------------
    const catRoot = new THREE.Group();
    catRoot.position.set(-0.35, 0, 0);

    // Torso / Navy Hoodie
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.65, 0);

    const hoodieBodyGeom = new THREE.CylinderGeometry(0.48, 0.58, 0.72, 32);
    const hoodieBody = new THREE.Mesh(hoodieBodyGeom, navyHoodieMaterial);
    hoodieBody.castShadow = true;
    hoodieBody.receiveShadow = true;
    torsoGroup.add(hoodieBody);

    // Hoodie pocket front
    const pocketGeom = new THREE.BoxGeometry(0.44, 0.22, 0.12);
    const pocketMesh = new THREE.Mesh(pocketGeom, navyHoodieMaterial);
    pocketMesh.position.set(0, -0.14, 0.46);
    pocketMesh.castShadow = true;
    torsoGroup.add(pocketMesh);

    // Hoodie collar roll / hood ring
    const hoodCollarGeom = new THREE.TorusGeometry(0.42, 0.11, 16, 32);
    hoodCollarGeom.rotateX(Math.PI / 2);
    const hoodCollarMesh = new THREE.Mesh(hoodCollarGeom, navyHoodieMaterial);
    hoodCollarMesh.position.set(0, 0.36, -0.02);
    hoodCollarMesh.castShadow = true;
    torsoGroup.add(hoodCollarMesh);

    // Exposed cream lower belly
    const bellyGeom = new THREE.SphereGeometry(0.38, 24, 24);
    bellyGeom.scale(1, 0.7, 0.6);
    const bellyMesh = new THREE.Mesh(bellyGeom, creamMuzzleMaterial);
    bellyMesh.position.set(0, -0.42, 0.28);
    bellyMesh.receiveShadow = true;
    torsoGroup.add(bellyMesh);

    // Seated Hind Legs & Paws
    const leftHindLegGeom = new THREE.SphereGeometry(0.24, 20, 20);
    leftHindLegGeom.scale(1, 0.8, 1.3);
    const leftHindLeg = new THREE.Mesh(leftHindLegGeom, furMaterial);
    leftHindLeg.position.set(-0.48, -0.42, 0.1);
    leftHindLeg.castShadow = true;
    torsoGroup.add(leftHindLeg);

    const rightHindLeg = new THREE.Mesh(leftHindLegGeom, furMaterial);
    rightHindLeg.position.set(0.48, -0.42, 0.1);
    rightHindLeg.castShadow = true;
    torsoGroup.add(rightHindLeg);

    // Front paws grounded on plinth
    const frontPawGeom = new THREE.BoxGeometry(0.18, 0.12, 0.28);
    const leftPaw = new THREE.Mesh(frontPawGeom, creamMuzzleMaterial);
    leftPaw.position.set(-0.25, -0.6, 0.38);
    leftPaw.castShadow = true;
    torsoGroup.add(leftPaw);

    // Left arm resting comfortably against torso
    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.46, 0.15, 0.05);
    const leftArmGeom = new THREE.CylinderGeometry(0.11, 0.12, 0.44, 16);
    leftArmGeom.rotateZ(0.2);
    const leftArmMesh = new THREE.Mesh(leftArmGeom, navyHoodieMaterial);
    leftArmMesh.castShadow = true;
    leftArmGroup.add(leftArmMesh);
    torsoGroup.add(leftArmGroup);

    // Sinuous Striped Cat Tail
    const tailGroup = new THREE.Group();
    tailGroup.position.set(0, -0.45, -0.48);
    const tailGeom = new THREE.CylinderGeometry(0.08, 0.11, 0.75, 16);
    tailGeom.rotateX(1.1);
    const tailMesh = new THREE.Mesh(tailGeom, furMaterial);
    tailMesh.castShadow = true;
    tailGroup.add(tailMesh);
    torsoGroup.add(tailGroup);

    catRoot.add(torsoGroup);

    // -------------------------------------------------------------------------
    // 4. Articulated Right Arm & Paw Hierarchy (Reaches & Switches ON)
    // -------------------------------------------------------------------------
    const rightShoulder = new THREE.Group();
    rightShoulder.position.set(0.46, 0.85, 0.12);

    const rightUpperArmGeom = new THREE.CylinderGeometry(0.11, 0.1, 0.36, 16);
    rightUpperArmGeom.translate(0, -0.16, 0);
    const rightUpperArmMesh = new THREE.Mesh(rightUpperArmGeom, navyHoodieMaterial);
    rightUpperArmMesh.castShadow = true;
    rightShoulder.add(rightUpperArmMesh);

    const rightElbow = new THREE.Group();
    rightElbow.position.set(0, -0.32, 0);

    const rightForearmGeom = new THREE.CylinderGeometry(0.1, 0.09, 0.32, 16);
    rightForearmGeom.translate(0, -0.14, 0);
    const rightForearmMesh = new THREE.Mesh(rightForearmGeom, navyHoodieMaterial);
    rightForearmMesh.castShadow = true;
    rightElbow.add(rightForearmMesh);

    const rightWrist = new THREE.Group();
    rightWrist.position.set(0, -0.28, 0);

    // Cute White/Cream Cat Paw
    const pawGeom = new THREE.SphereGeometry(0.12, 18, 18);
    pawGeom.scale(1.1, 0.9, 1.2);
    const pawMesh = new THREE.Mesh(pawGeom, creamMuzzleMaterial);
    pawMesh.castShadow = true;
    rightWrist.add(pawMesh);

    // Individual paw pads / toe definitions
    for (let toe = -1; toe <= 1; toe++) {
      const toeGeom = new THREE.SphereGeometry(0.04, 12, 12);
      const toeMesh = new THREE.Mesh(toeGeom, creamMuzzleMaterial);
      toeMesh.position.set(toe * 0.065, -0.04, 0.1);
      rightWrist.add(toeMesh);
    }

    rightElbow.add(rightWrist);
    rightShoulder.add(rightElbow);
    catRoot.add(rightShoulder);

    // -------------------------------------------------------------------------
    // 5. Expressive Cat Head with Tabby Stripes, Yellow Glasses & Headphones
    // -------------------------------------------------------------------------
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.28, 0.05);

    // Head sphere with tabby texture
    const headGeom = new THREE.SphereGeometry(0.56, 32, 32);
    headGeom.scale(1.08, 0.98, 1.02);
    const headMesh = new THREE.Mesh(headGeom, furMaterial);
    headMesh.castShadow = true;
    headGroup.add(headMesh);

    // Pointed Cat Ears (Left & Right)
    const createEar = (isRight: boolean) => {
      const earGroup = new THREE.Group();
      const earGeom = new THREE.ConeGeometry(0.24, 0.42, 18);
      earGeom.scale(1, 1, 0.6);
      const earOuter = new THREE.Mesh(earGeom, furMaterial);
      earOuter.castShadow = true;
      earGroup.add(earOuter);

      const earInnerGeom = new THREE.ConeGeometry(0.17, 0.32, 16);
      earInnerGeom.scale(0.9, 0.9, 0.5);
      const earInner = new THREE.Mesh(earInnerGeom, pinkNoseMaterial);
      earInner.position.set(0, -0.02, 0.04);
      earGroup.add(earInner);

      earGroup.position.set(isRight ? 0.36 : -0.36, 0.52, 0.05);
      earGroup.rotation.z = isRight ? -0.38 : 0.38;
      earGroup.rotation.x = -0.15;
      return earGroup;
    };
    headGroup.add(createEar(false));
    headGroup.add(createEar(true));

    // Cream Muzzle / Cheeks
    const muzzleGeom = new THREE.SphereGeometry(0.28, 24, 24);
    muzzleGeom.scale(1.3, 0.85, 0.9);
    const muzzleMesh = new THREE.Mesh(muzzleGeom, creamMuzzleMaterial);
    muzzleMesh.position.set(0, -0.12, 0.42);
    muzzleMesh.castShadow = true;
    headGroup.add(muzzleMesh);

    // Pink triangular nose
    const noseGeom = new THREE.ConeGeometry(0.065, 0.06, 16);
    noseGeom.rotateZ(Math.PI);
    noseGeom.rotateX(0.4);
    const noseMesh = new THREE.Mesh(noseGeom, pinkNoseMaterial);
    noseMesh.position.set(0, -0.04, 0.65);
    headGroup.add(noseMesh);

    // Whiskers (left & right)
    const whiskerMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const createWhisker = (angle: number, isRight: boolean) => {
      const wGeom = new THREE.CylinderGeometry(0.005, 0.005, 0.32, 8);
      wGeom.rotateZ(Math.PI / 2);
      const wMesh = new THREE.Mesh(wGeom, whiskerMaterial);
      wMesh.position.set(isRight ? 0.28 : -0.28, -0.12, 0.52);
      wMesh.rotation.z = (isRight ? -1 : 1) * angle;
      wMesh.rotation.y = isRight ? 0.3 : -0.3;
      return wMesh;
    };
    headGroup.add(createWhisker(0.12, false));
    headGroup.add(createWhisker(-0.08, false));
    headGroup.add(createWhisker(0.12, true));
    headGroup.add(createWhisker(-0.08, true));

    // Expressive Eyes (Left & Right)
    const eyeGeom = new THREE.SphereGeometry(0.165, 24, 24);
    const leftEye = new THREE.Mesh(eyeGeom, eyeMaterial);
    leftEye.position.set(-0.24, 0.1, 0.44);
    leftEye.rotation.y = 0.22;
    headGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeom, eyeMaterial);
    rightEye.position.set(0.24, 0.1, 0.44);
    rightEye.rotation.y = -0.22;
    headGroup.add(rightEye);

    // -------------------------------------------------------------------------
    // 6. Yellow Round Glasses (Exact Mascot Reference)
    // -------------------------------------------------------------------------
    const glassesGroup = new THREE.Group();
    glassesGroup.position.set(0, 0.1, 0.48);

    const rimRadius = 0.22;
    const tubeRadius = 0.032;
    const ringGeom = new THREE.TorusGeometry(rimRadius, tubeRadius, 16, 40);

    // Left Yellow Ring
    const leftRing = new THREE.Mesh(ringGeom, yellowGlassesMaterial);
    leftRing.position.set(-0.25, 0, 0.06);
    leftRing.castShadow = true;
    glassesGroup.add(leftRing);

    // Right Yellow Ring
    const rightRing = new THREE.Mesh(ringGeom, yellowGlassesMaterial);
    rightRing.position.set(0.25, 0, 0.06);
    rightRing.castShadow = true;
    glassesGroup.add(rightRing);

    // Glasses bridge over nose
    const bridgeGeom = new THREE.CylinderGeometry(0.024, 0.024, 0.16, 12);
    bridgeGeom.rotateZ(Math.PI / 2);
    const bridgeMesh = new THREE.Mesh(bridgeGeom, yellowGlassesMaterial);
    bridgeMesh.position.set(0, 0.03, 0.08);
    glassesGroup.add(bridgeMesh);

    // Glasses Lenses (Subtle transparent glass)
    const lensGeom = new THREE.CylinderGeometry(rimRadius * 0.94, rimRadius * 0.94, 0.015, 32);
    lensGeom.rotateX(Math.PI / 2);
    const leftLens = new THREE.Mesh(lensGeom, glassesLensMaterial);
    leftLens.position.set(-0.25, 0, 0.06);
    glassesGroup.add(leftLens);

    const rightLens = new THREE.Mesh(lensGeom, glassesLensMaterial);
    rightLens.position.set(0.25, 0, 0.06);
    glassesGroup.add(rightLens);

    headGroup.add(glassesGroup);

    // -------------------------------------------------------------------------
    // 7. Blue Studio Headphones (Exact Mascot Reference)
    // -------------------------------------------------------------------------
    const headphonesGroup = new THREE.Group();
    headphonesGroup.position.set(0, 0.12, 0);

    // White Headband Arch
    const bandGeom = new THREE.TorusGeometry(0.62, 0.05, 16, 48, Math.PI);
    const bandMesh = new THREE.Mesh(bandGeom, headphonesWhiteMaterial);
    bandMesh.position.set(0, 0.18, -0.02);
    bandMesh.castShadow = true;
    headphonesGroup.add(bandMesh);

    // Inner Blue Headband Cushion
    const innerBandGeom = new THREE.TorusGeometry(0.58, 0.035, 16, 40, Math.PI * 0.65);
    const innerBandMesh = new THREE.Mesh(innerBandGeom, electricBlueMaterial);
    innerBandMesh.position.set(0, 0.19, -0.02);
    innerBandMesh.rotation.z = -Math.PI * 0.175;
    headphonesGroup.add(innerBandMesh);

    // Left & Right Earcups
    const createEarcup = (isRight: boolean) => {
      const earcupGroup = new THREE.Group();

      // Outer White Cup Dome
      const cupGeom = new THREE.CylinderGeometry(0.24, 0.22, 0.16, 32);
      cupGeom.rotateZ(Math.PI / 2);
      const cupMesh = new THREE.Mesh(cupGeom, headphonesWhiteMaterial);
      cupMesh.castShadow = true;
      earcupGroup.add(cupMesh);

      // Royal Blue Cushion Foam
      const cushionGeom = new THREE.TorusGeometry(0.18, 0.07, 16, 32);
      cushionGeom.rotateY(Math.PI / 2);
      const cushionMesh = new THREE.Mesh(cushionGeom, electricBlueMaterial);
      cushionMesh.position.set(isRight ? -0.06 : 0.06, 0, 0);
      earcupGroup.add(cushionMesh);

      // Positioning over cat's sides
      earcupGroup.position.set(isRight ? 0.62 : -0.62, 0.12, 0);
      earcupGroup.rotation.y = isRight ? 0.08 : -0.08;
      return earcupGroup;
    };
    headphonesGroup.add(createEarcup(false));
    headphonesGroup.add(createEarcup(true));

    headGroup.add(headphonesGroup);
    catRoot.add(headGroup);

    scene.add(catRoot);

    // -------------------------------------------------------------------------
    // 8. Studio Lighting Rig & Dynamic Electric-Blue Activation Light
    // -------------------------------------------------------------------------
    // Key Light
    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.1);
    keyLight.position.set(3.2, 4.5, 3.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 12;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    // Fill Light (Cool sky blue + warm ground bounce)
    const hemiLight = new THREE.HemisphereLight(0xebf2ff, 0xfaf9f6, 0.9);
    scene.add(hemiLight);

    // Rim Light (back-left edge highlight)
    const rimLight = new THREE.DirectionalLight(0xcfd8dc, 1.1);
    rimLight.position.set(-3.5, 3.0, -2.5);
    scene.add(rimLight);

    // Dynamic Electric-Blue Switch Light
    const switchBlueLight = new THREE.PointLight(0x1557f5, prefersReducedMotion ? 2.6 : 0.05, 5.5, 1.6);
    switchBlueLight.position.set(0.88, 1.05, 0.5);
    scene.add(switchBlueLight);

    // -------------------------------------------------------------------------
    // 9. Interactive Raycasting on the Switch
    // -------------------------------------------------------------------------
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handlePointerDown = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects([switchRoot, catRoot], true);

      if (intersects.length > 0) {
        handleToggleSwitch();
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);

    // -------------------------------------------------------------------------
    // 10. Animation Storyboard State Machine & Render Loop
    // -------------------------------------------------------------------------
    let animClock = 0;
    let frameId = 0;
    let isVisible = true;
    let activationTimer = 0;

    // IntersectionObserver to pause rendering when offscreen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          isVisible = e.isIntersecting;
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    // Easing helper
    const smoothStep = (t: number) => t * t * (3 - 2 * t);

    const animate = () => {
      if (!isVisible) {
        frameId = requestAnimationFrame(animate);
        return;
      }

      const delta = 0.016; // approx 60fps
      animClock += delta;

      // Base idle breathing & tail motion
      const breathing = Math.sin(animClock * 2.2) * 0.015;
      torsoGroup.scale.set(1 + breathing * 0.5, 1 + breathing, 1 + breathing * 0.5);
      tailGroup.rotation.y = Math.sin(animClock * 1.8) * 0.28;
      tailGroup.rotation.z = Math.cos(animClock * 1.4) * 0.12;

      // Determine Storyboard Sequence Time (Cycle duration ~10.5 seconds if auto-looping)
      let currentPhase: AnimationScene = 'scene_01_waiting';
      const cycleTime = animClock % 11.0;

      if (!userInteracted && !prefersReducedMotion) {
        if (cycleTime < 2.4) {
          currentPhase = 'scene_01_waiting';
        } else if (cycleTime < 4.2) {
          currentPhase = 'scene_02_action';
        } else if (cycleTime < 4.9) {
          currentPhase = 'scene_03_switch_on';
        } else if (cycleTime < 6.4) {
          currentPhase = 'scene_04_activation';
        } else {
          currentPhase = 'scene_05_success';
        }
      } else {
        currentPhase = isSwitchOn ? 'scene_05_success' : 'scene_01_waiting';
      }

      setSceneState((prev) => (prev !== currentPhase ? currentPhase : prev));

      // -----------------------------------------------------------------------
      // Poses & Kinematics per Storyboard Scene
      // -----------------------------------------------------------------------
      if (currentPhase === 'scene_01_waiting') {
        // Cat stands beside switch. Switch is OFF. Cat looks curiously at it.
        // Head turned slightly towards the switch (to the right)
        const targetHeadRotY = -0.32 + Math.sin(animClock * 1.5) * 0.06;
        const targetHeadRotX = 0.08 + Math.cos(animClock * 1.2) * 0.04;
        const targetHeadRotZ = 0.08;

        headGroup.rotation.y = THREE.MathUtils.damp(headGroup.rotation.y, targetHeadRotY, 4, delta);
        headGroup.rotation.x = THREE.MathUtils.damp(headGroup.rotation.x, targetHeadRotX, 4, delta);
        headGroup.rotation.z = THREE.MathUtils.damp(headGroup.rotation.z, targetHeadRotZ, 4, delta);

        // Right arm resting down/forward comfortably
        rightShoulder.rotation.x = THREE.MathUtils.damp(rightShoulder.rotation.x, 0.2, 5, delta);
        rightShoulder.rotation.y = THREE.MathUtils.damp(rightShoulder.rotation.y, 0, 5, delta);
        rightShoulder.rotation.z = THREE.MathUtils.damp(rightShoulder.rotation.z, 0.1, 5, delta);
        rightElbow.rotation.x = THREE.MathUtils.damp(rightElbow.rotation.x, 0.45, 5, delta);
        rightWrist.rotation.x = THREE.MathUtils.damp(rightWrist.rotation.x, 0.1, 5, delta);

        // Switch is OFF
        rockerPivot.rotation.x = THREE.MathUtils.damp(rockerPivot.rotation.x, offAngle, 6, delta);
        switchBlueLight.intensity = THREE.MathUtils.damp(switchBlueLight.intensity, 0.05, 4, delta);
        switchLedMaterial.emissiveIntensity = THREE.MathUtils.damp(switchLedMaterial.emissiveIntensity, 0, 6, delta);
        pulseRingMaterial.opacity = THREE.MathUtils.damp(pulseRingMaterial.opacity, 0, 8, delta);
        setIsSwitchOn(false);
      } else if (currentPhase === 'scene_02_action') {
        // SCENE 02 — ACTION: Cat turns head towards switch, raises paw and reaches towards it.
        const targetHeadRotY = -0.48; // direct focus on switch
        const targetHeadRotX = -0.05;
        const targetHeadRotZ = 0.12;

        headGroup.rotation.y = THREE.MathUtils.damp(headGroup.rotation.y, targetHeadRotY, 6, delta);
        headGroup.rotation.x = THREE.MathUtils.damp(headGroup.rotation.x, targetHeadRotX, 6, delta);
        headGroup.rotation.z = THREE.MathUtils.damp(headGroup.rotation.z, targetHeadRotZ, 6, delta);

        // Shoulder lifts up and forward, elbow points towards the switch
        rightShoulder.rotation.x = THREE.MathUtils.damp(rightShoulder.rotation.x, -0.65, 5, delta);
        rightShoulder.rotation.y = THREE.MathUtils.damp(rightShoulder.rotation.y, 0.55, 5, delta);
        rightShoulder.rotation.z = THREE.MathUtils.damp(rightShoulder.rotation.z, 0.45, 5, delta);
        rightElbow.rotation.x = THREE.MathUtils.damp(rightElbow.rotation.x, -0.52, 5, delta);
        rightWrist.rotation.x = THREE.MathUtils.damp(rightWrist.rotation.x, -0.15, 5, delta);

        // Switch remains ready
        rockerPivot.rotation.x = THREE.MathUtils.damp(rockerPivot.rotation.x, offAngle, 6, delta);
      } else if (currentPhase === 'scene_03_switch_on') {
        // SCENE 03 — SWITCH ON: Cat presses the switch. The switch physically moves into ON position.
        headGroup.rotation.y = THREE.MathUtils.damp(headGroup.rotation.y, -0.44, 7, delta);
        headGroup.rotation.x = THREE.MathUtils.damp(headGroup.rotation.x, 0.02, 7, delta);

        // Arm presses forward firmly into the rocker
        rightShoulder.rotation.x = THREE.MathUtils.damp(rightShoulder.rotation.x, -0.78, 9, delta);
        rightShoulder.rotation.y = THREE.MathUtils.damp(rightShoulder.rotation.y, 0.68, 9, delta);
        rightShoulder.rotation.z = THREE.MathUtils.damp(rightShoulder.rotation.z, 0.52, 9, delta);
        rightElbow.rotation.x = THREE.MathUtils.damp(rightElbow.rotation.x, -0.72, 9, delta);

        // Snap rocker to ON position
        rockerPivot.rotation.x = THREE.MathUtils.damp(rockerPivot.rotation.x, onAngle, 14, delta);

        if (!isSwitchOn) {
          setIsSwitchOn(true);
          playSwitchSound();
          activationTimer = 0;
        }
      } else if (currentPhase === 'scene_04_activation') {
        // SCENE 04 — ACTIVATION: Soft electric-blue light pulse spreads from switch.
        activationTimer += delta;

        // Rocker holds ON
        rockerPivot.rotation.x = THREE.MathUtils.damp(rockerPivot.rotation.x, onAngle, 10, delta);

        // LED glows vibrant electric blue
        switchLedMaterial.emissive.setHex(0x1557f5);
        switchLedMaterial.emissiveIntensity = THREE.MathUtils.damp(switchLedMaterial.emissiveIntensity, 3.2, 8, delta);

        // Electric-blue light illuminates scene
        switchBlueLight.intensity = THREE.MathUtils.damp(switchBlueLight.intensity, 2.7, 7, delta);

        // Expanding pulse wave ring
        const pulseProgress = Math.min(activationTimer / 1.2, 1.0);
        const pulseScale = 1.0 + pulseProgress * 7.5;
        pulseRingMesh.scale.set(pulseScale, pulseScale, pulseScale);
        pulseRingMaterial.opacity = (1 - smoothStep(pulseProgress)) * 0.85;

        // Cat arm still resting on switch, head begins turning slightly to camera with surprise
        headGroup.rotation.y = THREE.MathUtils.damp(headGroup.rotation.y, -0.18, 4, delta);
        headGroup.rotation.x = THREE.MathUtils.damp(headGroup.rotation.x, 0.04, 4, delta);
      } else if (currentPhase === 'scene_05_success') {
        // SCENE 05 — SUCCESS: Cat looks towards visitor with a happy, confident expression. Switch remains ON.
        // Head turns directly toward the visitor / camera with charming confident tilt
        const targetHeadRotY = 0.05 + Math.sin(animClock * 1.2) * 0.04;
        const targetHeadRotX = -0.04 + Math.cos(animClock * 1.5) * 0.03;
        const targetHeadRotZ = -0.06; // slight endearing tilt

        headGroup.rotation.y = THREE.MathUtils.damp(headGroup.rotation.y, targetHeadRotY, 4, delta);
        headGroup.rotation.x = THREE.MathUtils.damp(headGroup.rotation.x, targetHeadRotX, 4, delta);
        headGroup.rotation.z = THREE.MathUtils.damp(headGroup.rotation.z, targetHeadRotZ, 4, delta);

        // Arm returns to a relaxed, proud pose (hand near chest/lap or confident posture)
        rightShoulder.rotation.x = THREE.MathUtils.damp(rightShoulder.rotation.x, 0.15, 4, delta);
        rightShoulder.rotation.y = THREE.MathUtils.damp(rightShoulder.rotation.y, -0.1, 4, delta);
        rightShoulder.rotation.z = THREE.MathUtils.damp(rightShoulder.rotation.z, 0.18, 4, delta);
        rightElbow.rotation.x = THREE.MathUtils.damp(rightElbow.rotation.x, 0.55, 4, delta);
        rightWrist.rotation.x = THREE.MathUtils.damp(rightWrist.rotation.x, 0.1, 4, delta);

        // Switch remains ON & glowing
        rockerPivot.rotation.x = THREE.MathUtils.damp(rockerPivot.rotation.x, onAngle, 8, delta);
        switchBlueLight.intensity = THREE.MathUtils.damp(switchBlueLight.intensity, 2.4, 4, delta);
        switchLedMaterial.emissiveIntensity = THREE.MathUtils.damp(switchLedMaterial.emissiveIntensity, 2.5, 4, delta);
        pulseRingMaterial.opacity = THREE.MathUtils.damp(pulseRingMaterial.opacity, 0, 6, delta);
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    // Resize handling
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;

      camera.aspect = w / h;
      // Proportional framing for mobile screens
      if (w < 380) {
        camera.position.z = 4.85;
      } else {
        camera.position.z = 4.45;
      }
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      // Clean disposal
      furTexture.dispose();
      eyeTexture.dispose();
      faceplateTexture.dispose();
      furMaterial.dispose();
      creamMuzzleMaterial.dispose();
      pinkNoseMaterial.dispose();
      eyeMaterial.dispose();
      yellowGlassesMaterial.dispose();
      glassesLensMaterial.dispose();
      navyHoodieMaterial.dispose();
      headphonesWhiteMaterial.dispose();
      electricBlueMaterial.dispose();
      switchLedMaterial.dispose();
      plinthMaterial.dispose();
      pulseRingMaterial.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
        }
      });

      renderer.dispose();
    };
  }, [prefersReducedMotion, userInteracted, isSwitchOn, handleToggleSwitch]);

  // Storyboard badge display text
  const getSceneLabel = () => {
    switch (sceneState) {
      case 'scene_01_waiting':
        return 'READY';
      case 'scene_02_action':
        return 'CONNECTING...';
      case 'scene_03_switch_on':
        return 'SWITCHING ON';
      case 'scene_04_activation':
        return 'POWERING ONLINE';
      case 'scene_05_success':
        return 'DIGITAL ACTIVE';
    }
  };

  return (
    <div className={`relative w-full h-full select-none ${className}`}>
      {/* 3D WebGL Canvas Container */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-pointer"
        title="Click to toggle switch"
        role="img"
        aria-label="3D animated VALENCE LAB orange cat mascot switching on electric blue wall switch"
      />

      {/* Floating Interactive Switch Badge in Hero Visual */}
      <div className="absolute top-3 right-3 z-30 pointer-events-auto">
        <button
          type="button"
          onClick={handleToggleSwitch}
          className={`flex items-center gap-2 px-3 py-1.5 text-[11px] font-mono font-bold tracking-wider rounded-none border transition-all duration-200 cursor-pointer ${
            isSwitchOn
              ? 'bg-[#1557F5] text-white border-[#1557F5] shadow-md'
              : 'bg-white/95 text-[#111111] border-[#EAEAEA] hover:border-[#1557F5]'
          }`}
          title="Click to toggle the switch manually"
        >
          <span
            className={`w-2 h-2 rounded-full ${
              isSwitchOn ? 'bg-white' : 'bg-[#94a3b8]'
            }`}
          />
          <span>{getSceneLabel()}</span>
        </button>
      </div>

      {/* Subtle bottom helper hint */}
      <div className="absolute bottom-2.5 left-3 z-30 pointer-events-none">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#111111]/45">
          {isSwitchOn ? 'VALENCE LAB • ONLINE' : 'CLICK SWITCH TO POWER'}
        </span>
      </div>
    </div>
  );
};
