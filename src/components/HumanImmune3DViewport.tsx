import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { IMMUNE_CENTERS, ImmuneCenter } from '../data/immuneData';
import { RotateCcw, Eye, ArrowRight, Loader2 } from 'lucide-react';

export type ViewportMode = 'hero' | 'map';

interface HumanImmune3DViewportProps {
  mode: ViewportMode;
  selectedCenter: ImmuneCenter | null;
  onStartFromHero?: () => void;
  onSelectCenter?: (center: ImmuneCenter) => void;
  externalGlbPath?: string;
}

interface ProjectedHotspot {
  id: string;
  x: number;
  y: number;
  visible: boolean;
}

const isSoftwareGl = (() => {
  if (typeof document === 'undefined') return true;
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
})();

/**
 * Builds the 3D scene root containing:
 * - `proceduralFallbackGroup` (hidden unless the Draco .glb fails to load)
 * - `loadedGlbContainerGroup` (receives the centered & Box3-normalized Draco .glb model)
 * - `hotspotsGroup` (7 glowing #FD91CC 3D markers and halo rings)
 */
function buildImmuneSceneGraph(): {
  rootGroup: THREE.Group;
  proceduralFallbackGroup: THREE.Group;
  loadedGlbContainerGroup: THREE.Group;
  hotspotMeshes: Map<string, THREE.Mesh>;
  hotspotRings: Map<string, THREE.Mesh>;
} {
  const rootGroup = new THREE.Group();
  const proceduralFallbackGroup = new THREE.Group();
  const loadedGlbContainerGroup = new THREE.Group();
  const hotspotsGroup = new THREE.Group();

  // Hide procedural fallback by default; only enable if GLB load errors
  proceduralFallbackGroup.visible = false;

  const dermisMaterial = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#1E40AF'),
    emissive: new THREE.Color('#09318D'),
    emissiveIntensity: 0.22,
    roughness: 0.22,
    metalness: 0.1,
    transmission: isSoftwareGl ? 0 : 0.65,
    transparent: true,
    opacity: isSoftwareGl ? 0.45 : 0.72,
    clearcoat: 1.0,
    clearcoatRoughness: 0.15,
    ior: 1.42,
    depthWrite: false,
  });

  const coreTissueMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#0EA5E9'),
    emissive: new THREE.Color('#0284C7'),
    emissiveIntensity: 0.18,
    roughness: 0.48,
    metalness: 0.25,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
  });

  // Procedural fallback human body geometry
  const craniumGeo = new THREE.SphereGeometry(0.21, 24, 20);
  craniumGeo.scale(0.88, 1.12, 0.95);
  const cranium = new THREE.Mesh(craniumGeo, dermisMaterial);
  cranium.position.set(0, 1.54, 0);
  proceduralFallbackGroup.add(cranium);

  const neckGeo = new THREE.CylinderGeometry(0.085, 0.105, 0.22, 20);
  const neck = new THREE.Mesh(neckGeo, dermisMaterial);
  neck.position.set(0, 1.28, 0);
  proceduralFallbackGroup.add(neck);

  const torsoPoints = [
    new THREE.Vector2(0.01, -0.18),
    new THREE.Vector2(0.24, -0.12),
    new THREE.Vector2(0.26, 0.04),
    new THREE.Vector2(0.21, 0.24),
    new THREE.Vector2(0.29, 0.58),
    new THREE.Vector2(0.33, 0.92),
    new THREE.Vector2(0.27, 1.12),
    new THREE.Vector2(0.10, 1.18),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoPoints, 28);
  torsoGeo.scale(1.0, 1.0, 0.62);
  const torso = new THREE.Mesh(torsoGeo, dermisMaterial);
  proceduralFallbackGroup.add(torso);

  const innerCoreGeo = new THREE.CylinderGeometry(0.19, 0.14, 0.88, 20);
  innerCoreGeo.scale(1.0, 1.0, 0.58);
  const innerCore = new THREE.Mesh(innerCoreGeo, coreTissueMaterial);
  innerCore.position.set(0, 0.58, 0);
  proceduralFallbackGroup.add(innerCore);

  [-1, 1].forEach((side) => {
    const deltoidGeo = new THREE.SphereGeometry(0.105, 16, 14);
    deltoidGeo.scale(0.95, 1.15, 0.88);
    const deltoid = new THREE.Mesh(deltoidGeo, dermisMaterial);
    deltoid.position.set(side * 0.37, 1.02, 0);
    proceduralFallbackGroup.add(deltoid);

    const upperArmGeo = new THREE.CylinderGeometry(0.082, 0.068, 0.48, 16);
    const upperArm = new THREE.Mesh(upperArmGeo, dermisMaterial);
    upperArm.position.set(side * 0.43, 0.72, 0);
    upperArm.rotation.z = side * 0.14;
    proceduralFallbackGroup.add(upperArm);

    const forearmGeo = new THREE.CylinderGeometry(0.065, 0.048, 0.46, 16);
    const forearm = new THREE.Mesh(forearmGeo, dermisMaterial);
    forearm.position.set(side * 0.5, 0.27, 0.03);
    forearm.rotation.z = side * 0.12;
    forearm.rotation.x = -0.08;
    proceduralFallbackGroup.add(forearm);

    const handGeo = new THREE.SphereGeometry(0.055, 14, 12);
    handGeo.scale(0.65, 1.45, 0.45);
    const hand = new THREE.Mesh(handGeo, dermisMaterial);
    hand.position.set(side * 0.54, 0.0, 0.05);
    proceduralFallbackGroup.add(hand);

    const thighGeo = new THREE.CylinderGeometry(0.128, 0.092, 0.68, 18);
    const thigh = new THREE.Mesh(thighGeo, dermisMaterial);
    thigh.position.set(side * 0.16, -0.48, 0);
    thigh.rotation.z = side * 0.03;
    proceduralFallbackGroup.add(thigh);

    const kneeGeo = new THREE.SphereGeometry(0.088, 14, 12);
    const knee = new THREE.Mesh(kneeGeo, dermisMaterial);
    knee.position.set(side * 0.17, -0.84, 0.01);
    proceduralFallbackGroup.add(knee);

    const calfGeo = new THREE.CylinderGeometry(0.086, 0.056, 0.66, 18);
    const calf = new THREE.Mesh(calfGeo, dermisMaterial);
    calf.position.set(side * 0.17, -1.2, 0);
    proceduralFallbackGroup.add(calf);

    const footGeo = new THREE.BoxGeometry(0.11, 0.07, 0.24);
    const foot = new THREE.Mesh(footGeo, dermisMaterial);
    foot.position.set(side * 0.17, -1.55, 0.05);
    proceduralFallbackGroup.add(foot);
  });

  // 7 Interactive Glowing 3D Hotspots (#FD91CC)
  const hotspotMeshes = new Map<string, THREE.Mesh>();
  const hotspotRings = new Map<string, THREE.Mesh>();

  IMMUNE_CENTERS.forEach((center) => {
    const sphereGeo = new THREE.SphereGeometry(0.058, 20, 20);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#FD91CC'),
      emissive: new THREE.Color('#FD91CC'),
      emissiveIntensity: 0.95,
      roughness: 0.15,
      metalness: 0.1,
    });
    const hotspotMesh = new THREE.Mesh(sphereGeo, sphereMat);
    hotspotMesh.position.set(...center.position3D);
    hotspotMesh.userData = { centerId: center.id };
    hotspotsGroup.add(hotspotMesh);
    hotspotMeshes.set(center.id, hotspotMesh);

    const ringGeo = new THREE.RingGeometry(0.076, 0.098, 24);
    const ringMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#FD91CC'),
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(...center.position3D);
    hotspotsGroup.add(ringMesh);
    hotspotRings.set(center.id, ringMesh);
  });

  // Subtle floor ring pedestal
  const pedestalGeo = new THREE.CircleGeometry(0.85, 48);
  pedestalGeo.rotateX(-Math.PI / 2);
  const pedestalMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#0EA5E9'),
    transparent: true,
    opacity: 0.1,
    depthWrite: false,
  });
  const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
  pedestal.position.set(0, -1.62, 0);
  rootGroup.add(pedestal);

  const outerRingGeo = new THREE.RingGeometry(0.82, 0.85, 48);
  outerRingGeo.rotateX(-Math.PI / 2);
  const outerRingMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#0EA5E9'),
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.4,
  });
  const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
  outerRing.position.set(0, -1.61, 0);
  rootGroup.add(outerRing);

  rootGroup.add(loadedGlbContainerGroup);
  rootGroup.add(proceduralFallbackGroup);
  rootGroup.add(hotspotsGroup);

  return {
    rootGroup,
    proceduralFallbackGroup,
    loadedGlbContainerGroup,
    hotspotMeshes,
    hotspotRings,
  };
}

export const HumanImmune3DViewport: React.FC<HumanImmune3DViewportProps> = ({
  mode,
  selectedCenter,
  onStartFromHero,
  onSelectCenter,
  externalGlbPath = '/Immune_System/3D/human_body_3d.glb',
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [projectedHotspots, setProjectedHotspots] = useState<ProjectedHotspot[]>([]);
  const [hoveredCenterId, setHoveredCenterId] = useState<string | null>(null);
  const [isZoomingTransition, setIsZoomingTransition] = useState(false);
  const [zoomingCenterName, setZoomingCenterName] = useState<string | null>(null);
  const [glbStatus, setGlbStatus] = useState<'loading' | 'loaded' | 'fallback'>('loading');

  const modeRef = useRef<ViewportMode>(mode);
  const selectedCenterRef = useRef<ImmuneCenter | null>(selectedCenter);
  const hoveredCenterIdRef = useRef<string | null>(null);
  const triggerCenterZoomRef = useRef<((center: ImmuneCenter) => void) | null>(null);

  const desiredCameraPosRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.1, 4.35));
  const desiredLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.02, 0));
  const currentLookAtRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0.02, 0));
  const scriptedCameraActiveRef = useRef<boolean>(false);

  useEffect(() => {
    modeRef.current = mode;
    selectedCenterRef.current = selectedCenter;

    if (mode === 'hero') {
      desiredCameraPosRef.current.set(0, 0.1, 4.35);
      desiredLookAtRef.current.set(0, 0.02, 0);
      scriptedCameraActiveRef.current = true;
    } else if (mode === 'map') {
      desiredCameraPosRef.current.set(0, 0.08, 3.85);
      desiredLookAtRef.current.set(0, 0.02, 0);
      scriptedCameraActiveRef.current = true;
    }
  }, [mode, selectedCenter]);

  useEffect(() => {
    hoveredCenterIdRef.current = hoveredCenterId;
  }, [hoveredCenterId]);

  const handleHotspotActivate = (center: ImmuneCenter) => {
    if (isZoomingTransition) return;
    setIsZoomingTransition(true);
    setZoomingCenterName(center.nameEn);
    desiredCameraPosRef.current.set(...center.cameraFocusPos);
    desiredLookAtRef.current.set(...center.cameraLookAt);
    scriptedCameraActiveRef.current = true;

    window.setTimeout(() => {
      setIsZoomingTransition(false);
      setZoomingCenterName(null);
      if (onSelectCenter) {
        onSelectCenter(center);
      }
    }, 450);
  };

  triggerCenterZoomRef.current = handleHotspotActivate;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 580;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#061539');
    scene.fog = new THREE.FogExp2('#061539', 0.075);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 3.9);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight('#E0F2FE', '#09318D', 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.65);
    keyLight.position.set(2.5, 3.5, 3.0);
    scene.add(keyLight);

    const cyanRimLight = new THREE.DirectionalLight('#0EA5E9', 2.4);
    cyanRimLight.position.set(-2.8, 1.8, -2.5);
    scene.add(cyanRimLight);

    const rightCyanRimLight = new THREE.DirectionalLight('#0EA5E9', 1.8);
    rightCyanRimLight.position.set(2.8, 0.8, -2.2);
    scene.add(rightCyanRimLight);

    const {
      rootGroup,
      proceduralFallbackGroup,
      loadedGlbContainerGroup,
      hotspotMeshes,
      hotspotRings,
    } = buildImmuneSceneGraph();
    scene.add(rootGroup);

    // Configure DRACOLoader + GLTFLoader to load /Immune_System/3D/human_body_3d.glb
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');

    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    let isDisposed = false;
    setGlbStatus('loading');

    gltfLoader.load(
      externalGlbPath,
      (gltf) => {
        if (isDisposed) return;
        const model = gltf.scene;

        // Normalize and center the loaded model via Box3 so it fits cleanly inside [-1.6, +1.6] height
        const rawBox = new THREE.Box3().setFromObject(model);
        const rawSize = rawBox.getSize(new THREE.Vector3());
        const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z) || 1;
        const targetHeight = 3.2;
        const scaleFactor = targetHeight / maxDim;
        model.scale.setScalar(scaleFactor);

        // Recompute bounding box after scaling to center at (0, 0, 0)
        const scaledBox = new THREE.Box3().setFromObject(model);
        const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
        model.position.sub(scaledCenter);

        loadedGlbContainerGroup.clear();
        loadedGlbContainerGroup.add(model);
        proceduralFallbackGroup.visible = false;
        setGlbStatus('loaded');
      },
      undefined,
      () => {
        if (isDisposed) return;
        // Automatic fallback to procedural 3D human mesh ONLY if the file fails to load
        proceduralFallbackGroup.visible = true;
        setGlbStatus('fallback');
      }
    );

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 0.85;
    controls.maxDistance = 6.0;
    controls.target.set(0, 0.12, 0);

    controls.addEventListener('start', () => {
      scriptedCameraActiveRef.current = false;
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const clickableMeshes = Array.from(hotspotMeshes.values());

    const handleCanvasClick = (event: MouseEvent) => {
      if (modeRef.current === 'hero') return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitCenterId = hits[0].object.userData?.centerId;
        const found = IMMUNE_CENTERS.find((c) => c.id === hitCenterId);
        if (found && triggerCenterZoomRef.current) {
          triggerCenterZoomRef.current(found);
        }
      }
    };

    renderer.domElement.addEventListener('click', handleCanvasClick);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 580;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const _worldPos = new THREE.Vector3();
    const clock = new THREE.Clock();
    let frameId = 0;
    let lastProjectionTime = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function tick() {
      const dt = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (modeRef.current === 'hero') {
        rootGroup.rotation.y += dt * 0.34;
      } else {
        const currentY = ((rootGroup.rotation.y % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const targetY = currentY > Math.PI ? Math.PI * 2 : 0;
        rootGroup.rotation.y = THREE.MathUtils.damp(currentY, targetY, 4.5, dt);
      }

      IMMUNE_CENTERS.forEach((center) => {
        const mesh = hotspotMeshes.get(center.id);
        const ring = hotspotRings.get(center.id);
        const isSelected = selectedCenterRef.current?.id === center.id;
        const isHovered = hoveredCenterIdRef.current === center.id;
        const showHotspot = modeRef.current !== 'hero';

        if (mesh) {
          mesh.visible = showHotspot;
          const targetScale = isSelected ? 1.45 : isHovered ? 1.3 : 1.0;
          mesh.scale.setScalar(THREE.MathUtils.damp(mesh.scale.x, targetScale, 8, dt));
        }
        if (ring) {
          ring.visible = showHotspot;
          ring.lookAt(camera.position);
          const ringScale = isSelected
            ? 1.65
            : isHovered
            ? 1.35
            : 1.0 + 0.08 * Math.sin(elapsed * 2.5);
          ring.scale.setScalar(ringScale);
        }
      });

      if (scriptedCameraActiveRef.current) {
        const dampFactor = 1 - Math.exp(-5.0 * dt);
        camera.position.lerp(desiredCameraPosRef.current, dampFactor);
        currentLookAtRef.current.lerp(desiredLookAtRef.current, dampFactor);
        controls.target.copy(currentLookAtRef.current);

        if (camera.position.distanceTo(desiredCameraPosRef.current) < 0.02) {
          scriptedCameraActiveRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (modeRef.current !== 'hero' && elapsed - lastProjectionTime > 0.08) {
        lastProjectionTime = elapsed;
        const w = container?.clientWidth || 800;
        const h = container?.clientHeight || 580;
        const nextProjected: ProjectedHotspot[] = IMMUNE_CENTERS.map((center) => {
          const mesh = hotspotMeshes.get(center.id);
          if (mesh) {
            mesh.getWorldPosition(_worldPos);
          } else {
            _worldPos.set(...center.position3D);
          }
          _worldPos.project(camera);
          return {
            id: center.id,
            x: ((_worldPos.x + 1) / 2) * w,
            y: ((-_worldPos.y + 1) / 2) * h,
            visible: _worldPos.z < 1,
          };
        });
        setProjectedHotspots(nextProjected);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    tick();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('click', handleCanvasClick);
      dracoLoader.dispose();
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [externalGlbPath]);

  const handleLetsGetStartedClick = () => {
    setIsZoomingTransition(true);
    desiredCameraPosRef.current.set(0, 0.08, 3.85);
    desiredLookAtRef.current.set(0, 0.02, 0);
    scriptedCameraActiveRef.current = true;
    window.setTimeout(() => {
      setIsZoomingTransition(false);
      if (onStartFromHero) onStartFromHero();
    }, 360);
  };

  const handleResetCamera = () => {
    if (mode === 'hero') {
      desiredCameraPosRef.current.set(0, 0.1, 4.35);
      desiredLookAtRef.current.set(0, 0.02, 0);
    } else {
      desiredCameraPosRef.current.set(0, 0.08, 3.85);
      desiredLookAtRef.current.set(0, 0.02, 0);
    }
    scriptedCameraActiveRef.current = true;
  };

  return (
    <div className="relative w-full h-full min-h-[560px] bg-[#061539] rounded-2xl overflow-hidden border border-slate-200 flex flex-col justify-between select-none">
      {/* Dedicated WebGL Mount Container */}
      <div
        ref={mountRef}
        data-testid="human-3d-canvas-container"
        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Sleek Loading Overlay while Draco 3D Model loads */}
      {glbStatus === 'loading' && (
        <div
          data-testid="glb-loading-indicator"
          className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#061539]/75 backdrop-blur-xs pointer-events-none"
        >
          <div className="bg-[#09318D] text-white px-5 py-3.5 rounded-xl border border-[#0EA5E9]/40 flex items-center gap-3 shadow-lg">
            <Loader2 className="w-5 h-5 text-[#0EA5E9] animate-spin" />
            <div className="text-xs">
              <div className="font-semibold">Loading 3D Anatomical Model (Draco GLB)...</div>
              <div className="text-slate-300 font-mono text-[11px]">{externalGlbPath}</div>
            </div>
          </div>
        </div>
      )}

      {/* Top HUD Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 p-4 pointer-events-none">
        <div className="bg-[#09318D]/90 text-white px-3.5 py-2 rounded-lg border border-[#0EA5E9]/35 pointer-events-auto">
          <div className="text-xs text-[#0EA5E9] font-semibold">
            {mode === 'hero'
              ? '3D Human Model · 360° Rotation'
              : 'Interactive Body Map · 7 Immune Centers'}
          </div>
          <div className="text-[11px] text-slate-200 mt-0.5">
            {glbStatus === 'loaded'
              ? '3D Human Model Ready'
              : glbStatus === 'loading'
              ? 'Loading 3D Model...'
              : 'Interactive Reference Model'}
          </div>
        </div>

        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={handleResetCamera}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#09318D] hover:bg-[#0c3eb0] border border-white/20 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#0EA5E9]" />
            <span>Reset View</span>
          </button>
        </div>
      </div>

      {/* Screen 3: 7 Glowing #FD91CC Interactive 3D Hotspots with Crisp 100% English Labels */}
      {mode === 'map' && (
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          {IMMUNE_CENTERS.map((center) => {
            const proj = projectedHotspots.find((p) => p.id === center.id);
            const isSelected = selectedCenter?.id === center.id;
            const isHovered = hoveredCenterId === center.id;

            const fallbackX = 50 + center.position3D[0] * 75;
            const fallbackY = 50 - center.position3D[1] * 26;

            const styleLeft = proj
              ? `${Math.min(86, Math.max(14, (proj.x / (mountRef.current?.clientWidth || 800)) * 100))}%`
              : `${fallbackX}%`;
            const styleTop = proj
              ? `${Math.min(88, Math.max(12, (proj.y / (mountRef.current?.clientHeight || 580)) * 100))}%`
              : `${fallbackY}%`;

            return (
              <button
                key={center.id}
                type="button"
                onClick={() => handleHotspotActivate(center)}
                onMouseEnter={() => setHoveredCenterId(center.id)}
                onMouseLeave={() => setHoveredCenterId(null)}
                style={{ left: styleLeft, top: styleTop }}
                aria-label={`Inspect ${center.number}. ${center.nameEn}`}
                className={`pointer-events-auto absolute -translate-x-1/2 translate-y-2 group flex flex-col items-center transition-transform duration-150 cursor-pointer ${
                  isSelected || isHovered ? 'scale-105 z-30' : 'z-20'
                }`}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full border-2 border-white shadow-md transition-colors ${
                    isSelected ? 'bg-[#0EA5E9]' : 'bg-[#FD91CC] group-hover:bg-[#0EA5E9]'
                  }`}
                />
                <span
                  className={`mt-1 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap border transition-colors shadow-xs ${
                    isSelected
                      ? 'bg-[#FD91CC] text-[#0F172A] border-white font-semibold'
                      : 'bg-[#09318D]/95 text-white border-[#FD91CC]/70 group-hover:bg-[#FD91CC] group-hover:text-[#0F172A]'
                  }`}
                >
                  {center.number}. {center.nameEn}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Bottom Dock */}
      <div className="relative z-10 p-4 flex flex-col items-center pointer-events-none">
        {mode === 'hero' ? (
          <div className="bg-[#09318D]/95 border border-[#0EA5E9]/40 rounded-xl p-4 max-w-md w-full text-center pointer-events-auto shadow-lg">
            <p className="text-xs text-slate-200 mb-3">
              Rotate the 3D human model or click below to zoom in and explore the 7 major immune
              system centers.
            </p>
            <button
              type="button"
              onClick={handleLetsGetStartedClick}
              disabled={isZoomingTransition}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0EA5E9] hover:bg-[#0284c7] active:bg-[#0369a1] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>
                {isZoomingTransition ? 'Zooming in...' : "Let's Get Started"}
              </span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
          </div>
        ) : (
          <div className="bg-[#09318D]/95 border border-white/15 rounded-xl px-4 py-2.5 max-w-3xl w-full pointer-events-auto">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <Eye className="w-3.5 h-3.5 text-[#FD91CC] shrink-0" />
                <span>
                  {zoomingCenterName
                    ? `Zooming into ${zoomingCenterName}...`
                    : 'Click any pink marker on the body to zoom in and view its details.'}
                </span>
              </div>
              <div className="text-xs text-[#0EA5E9]">
                Drag to rotate · Scroll to zoom
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
