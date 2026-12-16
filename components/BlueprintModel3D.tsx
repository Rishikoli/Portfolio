"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import type { ArchitectureStage, ExpeditionId } from "@/data/portfolio";
import {
  buildMechanicalWatchScene,
  type WatchSceneHandles,
} from "./MechanicalWatchScene";
import {
  buildJetEngineScene,
  type JetEngineSceneHandles,
} from "./JetEngineScene";
import {
  buildMechanicalOwlScene,
  type MechanicalOwlSceneHandles,
} from "./MechanicalOwlScene";

interface BlueprintModel3DProps {
  projectId: ExpeditionId;
  stages: ArchitectureStage[];
  selectedIdx: number;
  exploded: boolean;
  onSelectStage: (idx: number) => void;
}

type CameraPreset = "iso" | "reset";
type CustomSceneHandles =
  | WatchSceneHandles
  | JetEngineSceneHandles
  | MechanicalOwlSceneHandles;

function buildSceneForProject(id: ExpeditionId): CustomSceneHandles {
  if (id === "interview") return buildJetEngineScene();
  if (id === "dementia") return buildMechanicalOwlScene();
  return buildMechanicalWatchScene();
}

export default function BlueprintModel3D({
  projectId,
  stages,
  selectedIdx,
  exploded,
  onSelectStage,
}: BlueprintModel3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);
  const [preset, setPreset] = useState<CameraPreset>("iso");

  const projectIdRef = useRef(projectId);
  const selectedRef = useRef(selectedIdx);
  const explodedRef = useRef(exploded);
  const onSelectRef = useRef(onSelectStage);
  const targetViewRef = useRef<{ yaw: number; pitch: number; zoom: number }>({
    yaw: -0.38,
    pitch: 0.1,
    zoom: 1,
  });

  const stackGroupRef = useRef<THREE.Group | null>(null);
  const sceneCacheRef = useRef<Map<ExpeditionId, CustomSceneHandles>>(new Map());
  const activeHandlesRef = useRef<CustomSceneHandles | null>(null);
  const hitMeshesRef = useRef<THREE.Mesh[]>([]);

  useEffect(() => {
    projectIdRef.current = projectId;
  }, [projectId]);

  useEffect(() => {
    selectedRef.current = selectedIdx;
  }, [selectedIdx]);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    onSelectRef.current = onSelectStage;
  }, [onSelectStage]);

  const applyCameraPreset = (next: CameraPreset) => {
    setPreset("iso");
    if (next === "iso" || next === "reset") {
      targetViewRef.current = { yaw: -0.38, pitch: 0.1, zoom: 1 };
    }
  };

  // Persistent WebGLRenderer, Studio PMREM Environment & Orbit Loop (initialized once)
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      container.innerHTML =
        '<div class="h-full flex items-center justify-center font-mono text-xs text-[#FAF7F0]/65">3D Architecture Stack (WebGL unavailable)</div>';
      return;
    }

    const width = container.clientWidth || 540;
    const height = container.clientHeight || 290;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural Studio Environment Map computed once for the lifetime of the canvas
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x0b1f3a);
    const envWarmPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(8, 3),
      new THREE.MeshBasicMaterial({ color: 0xfff3db, side: THREE.DoubleSide })
    );
    envWarmPanel.position.set(2.5, 4.5, 2.5);
    envWarmPanel.lookAt(0, 0, 0);
    envScene.add(envWarmPanel);

    const envCoolPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(7, 2.5),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc, side: THREE.DoubleSide })
    );
    envCoolPanel.position.set(-4.2, 2.2, -3.2);
    envCoolPanel.lookAt(0, 0, 0);
    envScene.add(envCoolPanel);

    const envRimPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 2),
      new THREE.MeshBasicMaterial({ color: 0xe5d7bc, side: THREE.DoubleSide })
    );
    envRimPanel.position.set(0, -4.0, 2.0);
    envRimPanel.lookAt(0, 0, 0);
    envScene.add(envRimPanel);

    const envRenderTarget = pmremGenerator.fromScene(envScene, 0.04);
    scene.environment = envRenderTarget.texture;
    scene.environmentIntensity = 0.85;
    envWarmPanel.geometry.dispose();
    (envWarmPanel.material as THREE.Material).dispose();
    envCoolPanel.geometry.dispose();
    (envCoolPanel.material as THREE.Material).dispose();
    envRimPanel.geometry.dispose();
    (envRimPanel.material as THREE.Material).dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(3.55, 2.35, 4.75);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xfaf7f0, 1.48));
    const keyLight = new THREE.DirectionalLight(0xfff5dc, 1.9);
    keyLight.position.set(4.2, 6.5, 4.5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0x7fb3e8, 0.7);
    fillLight.position.set(-4.5, 1.5, -3.5);
    scene.add(fillLight);

    const stackGroup = new THREE.Group();
    stackGroupRef.current = stackGroup;
    scene.add(stackGroup);

    const datumGrid = new THREE.GridHelper(3.4, 12, 0xe5d7bc, 0x3b82f6);
    datumGrid.position.y = -1.04;
    const gridMats = Array.isArray(datumGrid.material)
      ? datumGrid.material
      : [datumGrid.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.22;
    });
    stackGroup.add(datumGrid);

    // Mount initial project scene immediately
    const initialId = projectIdRef.current;
    const initialHandles = buildSceneForProject(initialId);
    sceneCacheRef.current.set(initialId, initialHandles);
    activeHandlesRef.current = initialHandles;
    hitMeshesRef.current = initialHandles.hitMeshes;
    stackGroup.add(initialHandles.root);

    let isDragging = false;
    let draggedDist = 0;
    let prevX = 0;
    let prevY = 0;
    let hoveredIdx = -1;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const domEl = renderer.domElement;

    const updateHover = (e: PointerEvent) => {
      const rect = domEl.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitMeshesRef.current, false);
      const nextHover =
        hits.length > 0 && typeof hits[0].object.userData.stageIdx === "number"
          ? hits[0].object.userData.stageIdx
          : -1;

      if (nextHover !== hoveredIdx) {
        hoveredIdx = nextHover;
        setHoveredStage(nextHover >= 0 ? nextHover : null);
      }

      domEl.style.cursor = isDragging
        ? "grabbing"
        : hoveredIdx >= 0
          ? "pointer"
          : "grab";
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      draggedDist = 0;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        draggedDist += Math.hypot(dx, dy);
        prevX = e.clientX;
        prevY = e.clientY;
        targetViewRef.current.yaw += dx * 0.011;
        targetViewRef.current.pitch = THREE.MathUtils.clamp(
          targetViewRef.current.pitch + dy * 0.008,
          -0.45,
          0.65
        );
      }
      updateHover(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (isDragging && draggedDist < 6) {
        const rect = domEl.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(hitMeshesRef.current, false);
        if (hits.length > 0) {
          const hitIdx = hits[0].object.userData.stageIdx;
          if (typeof hitIdx === "number") {
            onSelectRef.current(hitIdx);
          }
        }
      }
      isDragging = false;
    };

    const onPointerLeave = () => {
      if (hoveredIdx !== -1) {
        hoveredIdx = -1;
        setHoveredStage(null);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && Math.abs(e.deltaY) < 4) return;
      if (e.ctrlKey) {
        e.preventDefault();
        targetViewRef.current.zoom = THREE.MathUtils.clamp(
          targetViewRef.current.zoom - e.deltaY * 0.002,
          0.78,
          1.45
        );
      }
    };

    domEl.addEventListener("pointerdown", onPointerDown);
    domEl.addEventListener("pointermove", onPointerMove);
    domEl.addEventListener("pointerleave", onPointerLeave);
    domEl.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      const w = container.clientWidth || 540;
      const h = container.clientHeight || 290;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    let t = 0;
    let currentZoom = 1;
    const renderLoop = () => {
      rafId = window.requestAnimationFrame(renderLoop);
      t += 0.018;

      if (!isDragging && hoveredIdx < 0) {
        targetViewRef.current.yaw += 0.0012;
      }

      stackGroup.rotation.y += (targetViewRef.current.yaw - stackGroup.rotation.y) * 0.09;
      stackGroup.rotation.x += (targetViewRef.current.pitch - stackGroup.rotation.x) * 0.09;
      currentZoom += (targetViewRef.current.zoom - currentZoom) * 0.1;
      camera.position.set(3.55 / currentZoom, 2.35 / currentZoom, 4.75 / currentZoom);
      camera.lookAt(0, 0, 0);

      activeHandlesRef.current?.update(
        t,
        explodedRef.current,
        selectedRef.current,
        hoveredIdx
      );

      renderer.render(scene, camera);
    };
    renderLoop();

    const cache = sceneCacheRef.current;
    return () => {
      window.cancelAnimationFrame(rafId);
      domEl.removeEventListener("pointerdown", onPointerDown);
      domEl.removeEventListener("pointermove", onPointerMove);
      domEl.removeEventListener("pointerleave", onPointerLeave);
      domEl.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      cache.forEach((handles) => handles.dispose());
      cache.clear();
      activeHandlesRef.current = null;
      stackGroupRef.current = null;
      hitMeshesRef.current = [];
      envRenderTarget.dispose();
      datumGrid.geometry.dispose();
      gridMats.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, []);

  // Swap active 3D model cleanly without tearing down WebGLRenderer or PMREM envMap
  useEffect(() => {
    const stackGroup = stackGroupRef.current;
    if (!stackGroup) return;

    const current = activeHandlesRef.current;
    if (current) {
      stackGroup.remove(current.root);
    }

    let next = sceneCacheRef.current.get(projectId);
    if (!next) {
      next = buildSceneForProject(projectId);
      sceneCacheRef.current.set(projectId, next);
    }

    stackGroup.add(next.root);
    activeHandlesRef.current = next;
    hitMeshesRef.current = next.hitMeshes;
  }, [projectId]);

  return (
    <div className="relative rounded-[3px] bg-[#081C36]/75 border border-[#FAF7F0]/22 p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-[10px] uppercase tracking-widest text-[#E5D7BC]">
        <span>
          {projectId === "nexus"
            ? "3D MECHANICAL WATCH // DRAG TO ORBIT · CLICK PART"
            : projectId === "interview"
              ? "3D JET TURBOFAN ENGINE // DRAG TO ORBIT · CLICK PART"
              : projectId === "dementia"
                ? "3D MECHANICAL ORIGAMI OWL // DRAG TO ORBIT · CLICK PART"
                : "3D EXPLODED ARCHITECTURE // DRAG OR CLICK LAYER"}
        </span>
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            onClick={() => onSelectStage(-1)}
            className={`cursor-pointer rounded-[2px] px-2 py-0.5 border text-[9px] uppercase transition-colors ${
              selectedIdx < 0
                ? "bg-[#FAF7F0] text-[#0F2135] border-[#FAF7F0] font-semibold"
                : "bg-[#0F2135]/60 text-[#FAF7F0]/75 border-[#FAF7F0]/25 hover:text-[#FAF7F0]"
            }`}
          >
            all layers
          </button>
          {(["iso", "reset"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => applyCameraPreset(mode)}
              className={`cursor-pointer rounded-[2px] px-2 py-0.5 border text-[9px] uppercase transition-colors ${
                preset === mode && mode !== "reset"
                  ? "bg-[#FAF7F0] text-[#0F2135] border-[#FAF7F0] font-semibold"
                  : "bg-[#0F2135]/60 text-[#FAF7F0]/75 border-[#FAF7F0]/25 hover:text-[#FAF7F0]"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={mountRef}
        className="w-full h-[265px] sm:h-[295px] select-none rounded-[2px]"
        aria-label="Interactive 3D exploded engineering architecture stack — drag to orbit or click a layer"
      />

      {/* Live Hover / Active Stage Callout Footer */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#FAF7F0]/80">
        <span>
          {hoveredStage !== null
            ? `HOVER: STAGE 0${hoveredStage + 1} (${stages[hoveredStage]?.shortName}) — CLICK TO INSPECT`
            : selectedIdx < 0
              ? "ACTIVE: ALL LAYERS // FULL EXPLODED ASSEMBLY"
              : `ACTIVE: STAGE 0${selectedIdx + 1} // ${stages[selectedIdx]?.shortName} · ${stages[selectedIdx]?.role}`}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[#E5D7BC]/85">
          <span className="h-1.5 w-1.5 rounded-full bg-[#C24D33] animate-pulse" />
          TELEMETRY LIVE
        </span>
      </div>
    </div>
  );
}
