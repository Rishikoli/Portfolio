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

const ACCENT_HEX: Record<ArchitectureStage["accent"], number> = {
  cobalt: 0x1d4ed8,
  rust: 0xc24d33,
  brass: 0xb8924a,
  seagreen: 0x2b7a72,
};

const ACCENT_CSS: Record<ArchitectureStage["accent"], string> = {
  cobalt: "#184178",
  rust: "#983621",
  brass: "#83652C",
  seagreen: "#1F564F",
};

/** Render a high-DPI engraved drafting-plate top texture (1024x640) for crisp grazing-angle legibility. */
function createStagePlateTexture(
  stage: ArchitectureStage,
  index: number,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = ACCENT_CSS[stage.accent] ?? "#184178";
    ctx.fillRect(0, 0, 1024, 640);

    // Subtle radial blueprint vignette
    const grad = ctx.createRadialGradient(512, 320, 80, 512, 320, 620);
    grad.addColorStop(0, "rgba(250, 247, 240, 0.08)");
    grad.addColorStop(1, "rgba(10, 24, 42, 0.28)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 640);

    // Fine blueprint drafting grid (major + minor)
    ctx.strokeStyle = "rgba(250, 247, 240, 0.09)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= 1024; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 640);
      ctx.stroke();
    }
    for (let y = 0; y <= 640; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(250, 247, 240, 0.2)";
    ctx.lineWidth = 1.5;
    for (let x = 0; x <= 1024; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 640);
      ctx.stroke();
    }
    for (let y = 0; y <= 640; y += 128) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Outer registration frame + inner margin
    ctx.strokeStyle = "rgba(250, 247, 240, 0.5)";
    ctx.lineWidth = 3;
    ctx.strokeRect(24, 24, 976, 592);

    // Corner registration crosshairs
    ctx.fillStyle = "rgba(250, 247, 240, 0.85)";
    [
      [44, 44],
      [980, 44],
      [44, 596],
      [980, 596],
    ].forEach(([cx, cy]) => {
      ctx.fillRect(cx - 10, cy - 1.5, 20, 3);
      ctx.fillRect(cx - 1.5, cy - 10, 3, 20);
    });

    // Engraved Stage Badge & Title
    ctx.fillStyle = "rgba(229, 215, 188, 0.96)";
    ctx.font = "bold 32px monospace";
    ctx.fillText(`STAGE 0${index + 1} // LAYER`, 58, 102);

    ctx.fillStyle = "#FAF7F0";
    ctx.font = "bold 62px sans-serif";
    ctx.fillText(stage.shortName.toUpperCase(), 58, 178);

    ctx.fillStyle = "rgba(250, 247, 240, 0.84)";
    ctx.font = "28px monospace";
    const roleText =
      stage.role.length > 34 ? `${stage.role.slice(0, 32)}...` : stage.role;
    ctx.fillText(roleText, 58, 228);

    // Silkscreen Bus Traces & Port Pads
    ctx.strokeStyle = "rgba(250, 247, 240, 0.45)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(64, 516);
    ctx.lineTo(290, 516);
    ctx.lineTo(355, 452);
    ctx.lineTo(615, 452);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(64, 548);
    ctx.lineTo(240, 548);
    ctx.lineTo(305, 488);
    ctx.lineTo(540, 488);
    ctx.stroke();

    // Bus port ring markers
    [
      [180, 460, "IN"],
      [698, 378, "CORE"],
    ].forEach(([px, py, label]) => {
      const x = px as number;
      const y = py as number;
      ctx.strokeStyle = "rgba(229, 215, 188, 0.85)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "rgba(229, 215, 188, 0.88)";
      ctx.font = "bold 20px monospace";
      ctx.fillText(label as string, x + 32, y + 7);
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(4, maxAnisotropy);
  return tex;
}

/** Build stage-specific miniature 3D hardware/system geometry seated on top of a plate. */
function buildStageSubAssembly(
  index: number,
  brassMat: THREE.Material,
  ivoryMat: THREE.Material,
  rustMat: THREE.Material
): THREE.Group {
  const sub = new THREE.Group();
  sub.position.set(0.42, 0.08, 0.14);

  if (index === 0) {
    // Stage 1: 3-port Ingest Manifold + Intake Collar
    [-0.22, 0, 0.22].forEach((offsetX) => {
      const port = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.068, 0.16, 18),
        ivoryMat
      );
      port.position.set(offsetX, 0.07, 0);
      sub.add(port);

      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.04, 14),
        rustMat
      );
      cap.position.set(offsetX, 0.16, 0);
      sub.add(cap);
    });
    const collar = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.05, 0.24),
      brassMat
    );
    collar.position.set(0, 0.02, 0);
    sub.add(collar);
  } else if (index === 1) {
    // Stage 2: Parallel Queue / Partition Bars + Broker Bridge
    [-0.24, -0.08, 0.08, 0.24].forEach((offsetX, i) => {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.095, 0.12 + (i % 2) * 0.07, 0.44),
        i === 1 ? rustMat : brassMat
      );
      bar.position.set(offsetX, 0.06, 0);
      sub.add(bar);
    });
    const bridge = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.035, 0.1),
      ivoryMat
    );
    bridge.position.set(0, 0.15, 0);
    sub.add(bridge);
  } else if (index === 2) {
    // Stage 3: Quantized Compute / Processor Die + Heatsink Fins
    const die = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.07, 0.52),
      brassMat
    );
    die.position.y = 0.035;
    sub.add(die);

    [-0.15, -0.05, 0.05, 0.15].forEach((zOff) => {
      const fin = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.1, 0.04),
        ivoryMat
      );
      fin.position.set(0, 0.095, zOff);
      sub.add(fin);
    });
  } else {
    // Stage 4: Reasoner / Synthesis Core Ring + Orbiting Beacon
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.032, 14, 32),
      brassMat
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.04;
    sub.add(ring);

    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.12, 0),
      rustMat
    );
    core.position.y = 0.16;
    sub.add(core);
  }

  return sub;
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

  const selectedRef = useRef(selectedIdx);
  const explodedRef = useRef(exploded);
  const onSelectRef = useRef(onSelectStage);
  const targetViewRef = useRef<{ yaw: number; pitch: number; zoom: number }>({
    yaw: -0.38,
    pitch: 0.1,
    zoom: 1,
  });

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

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

    const scene = new THREE.Scene();

    // Procedural Studio Environment Map for crisp metallic & sapphire reflections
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
    scene.add(stackGroup);

    const isCustomScene =
      projectId === "nexus" ||
      projectId === "interview" ||
      projectId === "dementia";
    let customHandles:
      | WatchSceneHandles
      | JetEngineSceneHandles
      | MechanicalOwlSceneHandles
      | null = null;
    if (projectId === "nexus") {
      customHandles = buildMechanicalWatchScene();
      stackGroup.add(customHandles.root);
    } else if (projectId === "interview") {
      customHandles = buildJetEngineScene();
      stackGroup.add(customHandles.root);
    } else if (projectId === "dementia") {
      customHandles = buildMechanicalOwlScene();
      stackGroup.add(customHandles.root);
    }

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd4ad62,
      metalness: 0.68,
      roughness: 0.28,
    });
    const ivoryMat = new THREE.MeshStandardMaterial({
      color: 0xfaf7f0,
      roughness: 0.42,
      metalness: 0.08,
    });
    const rustMat = new THREE.MeshStandardMaterial({
      color: 0xc24d33,
      emissive: 0xc24d33,
      emissiveIntensity: 0.28,
      roughness: 0.35,
    });

    const plateGroups: THREE.Group[] = [];
    const subAssemblies: THREE.Group[] = [];
    const hitMeshes: THREE.Mesh[] = customHandles ? [...customHandles.hitMeshes] : [];
    const plateMaterials: THREE.MeshStandardMaterial[] = [];
    const plateEdges: THREE.LineSegments[] = [];
    const pulseRings: THREE.Mesh[] = [];
    const textures: THREE.CanvasTexture[] = [];
    const count = Math.max(1, stages.length);

    // Subtle drafting floor datum grid beneath the exploded stack
    const datumGrid = new THREE.GridHelper(3.4, 12, 0xe5d7bc, 0x3b82f6);
    datumGrid.position.y = isCustomScene ? -1.04 : -1.48;
    const gridMats = Array.isArray(datumGrid.material)
      ? datumGrid.material
      : [datumGrid.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.22;
    });
    stackGroup.add(datumGrid);

    if (!isCustomScene) stages.forEach((stage, idx) => {
      const layerGroup = new THREE.Group();
      const geo = new THREE.BoxGeometry(2.35, 0.11, 1.48);
      const topTex = createStagePlateTexture(stage, idx, maxAnisotropy);
      textures.push(topTex);

      const sideMat = new THREE.MeshStandardMaterial({
        color: ACCENT_HEX[stage.accent] ?? 0x1d4ed8,
        transparent: true,
        opacity: 0.88,
        roughness: 0.35,
        metalness: 0.18,
      });
      const topMat = new THREE.MeshStandardMaterial({
        map: topTex,
        transparent: true,
        opacity: 0.96,
        roughness: 0.4,
        metalness: 0.1,
      });
      plateMaterials.push(sideMat, topMat);

      const plateMesh = new THREE.Mesh(geo, [
        sideMat,
        sideMat,
        topMat,
        sideMat,
        sideMat,
        sideMat,
      ]);
      plateMesh.userData = { stageIdx: idx };

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(geo),
        new THREE.LineBasicMaterial({
          color: 0xfaf7f0,
          transparent: true,
          opacity: 0.5,
        })
      );
      plateMesh.add(edges);

      // Signal reception pulse ring seated around bus entry point
      const pulseRing = new THREE.Mesh(
        new THREE.RingGeometry(0.08, 0.13, 24),
        new THREE.MeshBasicMaterial({
          color: 0xe5d7bc,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.55,
        })
      );
      pulseRing.rotation.x = Math.PI / 2;
      pulseRing.position.set(-0.78, 0.065, 0.42);
      layerGroup.add(pulseRing);
      pulseRings.push(pulseRing);

      const subAssembly = buildStageSubAssembly(idx, brassMat, ivoryMat, rustMat);
      layerGroup.add(plateMesh);
      layerGroup.add(subAssembly);

      stackGroup.add(layerGroup);
      plateGroups.push(layerGroup);
      subAssemblies.push(subAssembly);
      hitMeshes.push(plateMesh);
      plateEdges.push(edges);
    });

    // Four Corner Architectural Guide Pillars & Signal Buses (CAD Stack mode only)
    const guideMat = new THREE.LineBasicMaterial({
      color: 0xe5d7bc,
      transparent: true,
      opacity: 0.24,
    });
    const busMat = new THREE.LineBasicMaterial({
      color: 0xfaf7f0,
      transparent: true,
      opacity: 0.48,
    });
    const guideLines: THREE.Line[] = [];
    const packets: THREE.Mesh[] = [];

    if (!isCustomScene) {
      const guideCoords: [number, number][] = [
        [-1.14, -0.71],
        [1.14, -0.71],
        [-1.14, 0.71],
        [1.14, 0.71],
      ];
      guideCoords.forEach(([gx, gz]) => {
        const gGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(gx, -1.35, gz),
          new THREE.Vector3(gx, 1.35, gz),
        ]);
        const line = new THREE.Line(gGeo, guideMat);
        stackGroup.add(line);
        guideLines.push(line);
      });

      const busCoords: [number, number][] = [
        [-0.78, 0.42],
        [0.42, 0.14],
      ];
      busCoords.forEach(([bx, bz]) => {
        const bGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(bx, -1.25, bz),
          new THREE.Vector3(bx, 1.25, bz),
        ]);
        stackGroup.add(new THREE.Line(bGeo, busMat));

        const arrow = new THREE.Mesh(
          new THREE.ConeGeometry(0.055, 0.12, 12),
          brassMat
        );
        arrow.rotation.x = Math.PI;
        arrow.position.set(bx, -1.24, bz);
        stackGroup.add(arrow);
      });

      [0, 1, 2, 3].forEach((i) => {
        const pkt = new THREE.Mesh(
          new THREE.SphereGeometry(0.055, 14, 14),
          i % 2 === 0 ? rustMat : brassMat
        );
        const rail = busCoords[i % 2];
        pkt.position.set(rail[0], 0, rail[1]);
        stackGroup.add(pkt);
        packets.push(pkt);
      });
    }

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
      const hits = raycaster.intersectObjects(hitMeshes, false);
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
        const hits = raycaster.intersectObjects(hitMeshes, false);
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
      if (!container) return;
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

      if (customHandles) {
        customHandles.update(
          t,
          explodedRef.current,
          selectedRef.current,
          hoveredIdx
        );
      } else {
        const spacing = explodedRef.current ? 0.72 : 0.22;
        const topY = ((count - 1) * spacing) / 2;

        plateGroups.forEach((grp, idx) => {
          const isSel = idx === selectedRef.current;
          const isHover = idx === hoveredIdx;
          const floatY = isSel ? Math.sin(t * 2.2) * 0.024 : 0;
          const targetY = topY - idx * spacing + floatY;
          const targetZ = isSel ? 0.26 : isHover ? 0.12 : 0;
          const targetScale = isSel ? 1.055 : isHover ? 1.025 : 1.0;

          grp.position.y += (targetY - grp.position.y) * 0.12;
          grp.position.z += (targetZ - grp.position.z) * 0.12;
          grp.scale.x += (targetScale - grp.scale.x) * 0.12;
          grp.scale.z += (targetScale - grp.scale.z) * 0.12;

          // Subtle live micro-motion on each stage's 3D sub-assembly
          const sub = subAssemblies[idx];
          if (sub) {
            if (idx === 3) {
              const core = sub.children[1];
              if (core) core.rotation.y = t * (isSel ? 2.4 : 1.0);
            } else if (idx === 1) {
              sub.children.forEach((child, cIdx) => {
                if (cIdx < 4) {
                  child.scale.y = 0.88 + Math.sin(t * 3 + cIdx * 1.1) * (isSel ? 0.24 : 0.1);
                }
              });
            } else if (idx === 2) {
              sub.rotation.y = isSel ? Math.sin(t * 1.5) * 0.12 : 0;
            }
          }

          const edgeMat = plateEdges[idx].material as THREE.LineBasicMaterial;
          edgeMat.opacity = isSel ? 1 : isHover ? 0.8 : 0.42;
          edgeMat.color.setHex(isSel ? 0xe5d7bc : 0xfaf7f0);

          const ring = pulseRings[idx];
          const ringScale = 1 + ((t * 1.3 + idx * 0.25) % 1) * 0.9;
          ring.scale.set(ringScale, ringScale, 1);
          (ring.material as THREE.MeshBasicMaterial).opacity =
            (isSel ? 0.8 : 0.4) * (1 - ((t * 1.3 + idx * 0.25) % 1));
        });

        const span = Math.max(0.4, (count - 1) * spacing);
        packets.forEach((pkt, i) => {
          const progress = (t * 0.34 + i / packets.length) % 1;
          pkt.position.y = span / 2 - progress * span;
        });
      }

      renderer.render(scene, camera);
    };
    renderLoop();

    return () => {
      window.cancelAnimationFrame(rafId);
      domEl.removeEventListener("pointerdown", onPointerDown);
      domEl.removeEventListener("pointermove", onPointerMove);
      domEl.removeEventListener("pointerleave", onPointerLeave);
      domEl.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      customHandles?.dispose();
      envRenderTarget.dispose();
      datumGrid.geometry.dispose();
      gridMats.forEach((m) => m.dispose());
      if (!isCustomScene) {
        hitMeshes.forEach((m) => m.geometry.dispose());
      }
      plateMaterials.forEach((m) => m.dispose());
      textures.forEach((tx) => tx.dispose());
      guideLines.forEach((l) => l.geometry.dispose());
      pulseRings.forEach((r) => {
        r.geometry.dispose();
        (r.material as THREE.Material).dispose();
      });
      guideMat.dispose();
      busMat.dispose();
      brassMat.dispose();
      ivoryMat.dispose();
      rustMat.dispose();
      renderer.dispose();
    };
  }, [projectId, stages]);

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
