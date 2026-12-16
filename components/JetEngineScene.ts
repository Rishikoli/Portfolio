import * as THREE from "three";

export interface JetEngineSceneHandles {
  root: THREE.Group;
  hitMeshes: THREE.Mesh[];
  update: (
    t: number,
    exploded: boolean,
    selectedIdx: number,
    hoveredIdx: number
  ) => void;
  dispose: () => void;
}

/**
 * Generates a white spiral swirl texture for the jet intake nosecone spinner.
 */
function createSpinnerSwirlTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#16243b";
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = "#faf7f0";
  ctx.lineWidth = 24;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 28);
  ctx.bezierCurveTo(96, 78, 160, 162, 256, 228);
  ctx.stroke();

  const tx = new THREE.CanvasTexture(canvas);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

/**
 * Generates a brushed aerospace nacelle panel texture with rivet seams & warning stripe.
 */
function createNacelleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#1d3b66");
  grad.addColorStop(0.5, "#152c4e");
  grad.addColorStop(1, "#0f213a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = "rgba(229, 215, 188, 0.24)";
  ctx.lineWidth = 2;
  [64, 192, 320, 448].forEach((x) => {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  });

  ctx.fillStyle = "#c24d33";
  ctx.fillRect(0, 118, 512, 12);
  ctx.fillStyle = "#e0b96b";
  ctx.fillRect(0, 134, 512, 4);

  const tx = new THREE.CanvasTexture(canvas);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

/**
 * Generates a swept wide-chord turbofan blade geometry extending along +Y.
 */
function createSweptFanBladeGeometry(
  length: number,
  rootChord: number,
  tipChord: number,
  thickness: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-rootChord * 0.45, 0);
  shape.lineTo(rootChord * 0.55, 0);
  shape.quadraticCurveTo(tipChord * 0.85, length * 0.55, tipChord * 0.35, length);
  shape.lineTo(-tipChord * 0.65, length);
  shape.quadraticCurveTo(-rootChord * 0.72, length * 0.5, -rootChord * 0.45, 0);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 1,
  });
  geo.rotateY(Math.PI / 2);
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

/**
 * Helper to create a radial InstancedMesh around the X-axis (reduces ~220 draw calls to ~10).
 */
function createRadialInstances(
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  count: number,
  x: number,
  radius: number,
  rotY = 0,
  rotZ = 0,
  rotXOffset = 0
): THREE.InstancedMesh {
  const inst = new THREE.InstancedMesh(geo, mat, count);
  const dummy = new THREE.Object3D();
  const holder = new THREE.Object3D();
  holder.add(dummy);

  for (let i = 0; i < count; i++) {
    holder.rotation.set((i * Math.PI * 2) / count + rotXOffset, 0, 0);
    dummy.position.set(x, radius, 0);
    dummy.rotation.set(0, rotY, rotZ);
    holder.updateMatrixWorld(true);
    inst.setMatrixAt(i, dummy.matrixWorld);
  }
  inst.instanceMatrix.needsUpdate = true;
  return inst;
}

/**
 * Builds a GPU-optimized, high-detail axial-exploded 3D Jet Turbofan Engine:
 * - Uses InstancedMesh for all radial blades, bolts, injectors & nozzle petals (~10x fewer draw calls)
 * - stageIdx 0: 20 Wide-Chord Fan Blades + Titanium Leading-Edge Sheaths, Spinner & OGVs
 * - stageIdx 1: 3-Stage Dense Compressor (90 blades), Bolted Housing & Bleed-Air Pipes
 * - stageIdx 2: Annular Combustor, 16 Injectors, Dual-Layer Plasma Flames & Igniters
 * - stageIdx 3: Dual HP/LP Turbine, 14 Chevron Nozzle Petals, Actuators & Mach Exhaust Glow
 */
export function buildJetEngineScene(): JetEngineSceneHandles {
  const root = new THREE.Group();
  root.scale.setScalar(0.88);
  const hitMeshes: THREE.Mesh[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.CanvasTexture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };
  const trackTex = (tx: THREE.CanvasTexture): THREE.CanvasTexture => {
    textures.push(tx);
    return tx;
  };

  const registerHit = (mesh: THREE.Mesh, stageIdx: number) => {
    mesh.userData = { stageIdx };
    hitMeshes.push(mesh);
  };

  // --- Studio Specular Lights (3 total for fast fragment shading) ---
  const warmKeySpot = new THREE.PointLight(0xfff1d6, 2.2, 9);
  warmKeySpot.position.set(-2.0, 2.5, 2.2);
  root.add(warmKeySpot);

  const coolRimSpot = new THREE.PointLight(0x93c5fd, 1.8, 9);
  coolRimSpot.position.set(2.2, 1.8, -2.0);
  root.add(coolRimSpot);

  // --- Aerospace Materials ---
  const titaniumMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xdbe4ee,
      metalness: 0.88,
      roughness: 0.18,
    })
  );
  const carbonBladeMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.55,
      roughness: 0.34,
    })
  );
  const darkInconelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.84,
      roughness: 0.28,
    })
  );
  const nacelleTex = trackTex(createNacelleTexture());
  const nacelleMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: nacelleTex,
      metalness: 0.62,
      roughness: 0.3,
      side: THREE.DoubleSide,
    })
  );
  const acousticMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0b1f3a,
      metalness: 0.35,
      roughness: 0.55,
      side: THREE.DoubleSide,
    })
  );
  const brassMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe0b96b,
      metalness: 0.86,
      roughness: 0.2,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd97757,
      metalness: 0.85,
      roughness: 0.22,
    })
  );
  const spinnerTex = trackTex(createSpinnerSwirlTexture());
  const spinnerMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: spinnerTex,
      metalness: 0.35,
      roughness: 0.32,
    })
  );
  const plasmaMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfb923c,
      emissive: 0xf97316,
      emissiveIntensity: 1.65,
      roughness: 0.2,
      metalness: 0.1,
    })
  );
  const coreFlameMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfacc15,
      emissiveIntensity: 1.9,
      roughness: 0.15,
    })
  );
  const exhaustGlowMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x60a5fa,
      emissive: 0x38bdf8,
      emissiveIntensity: 1.25,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      side: THREE.DoubleSide,
      roughness: 0.15,
    })
  );

  // ============================================================================
  // STAGE 0: Wide-Chord Carbon/Titanium Fan, Leading-Edge Sheaths & Cowl (-X)
  // ============================================================================
  const fanGroup = new THREE.Group();

  const intakeLipGeo = trackGeo(new THREE.TorusGeometry(0.84, 0.068, 16, 48));
  intakeLipGeo.rotateY(Math.PI / 2);
  const intakeLip = new THREE.Mesh(intakeLipGeo, titaniumMat);
  intakeLip.position.x = -0.15;
  registerHit(intakeLip, 0);
  fanGroup.add(intakeLip);

  // 24 Cowl Lip Bolts (1 InstancedMesh draw call)
  const rivetGeo = trackGeo(new THREE.CylinderGeometry(0.012, 0.012, 0.02, 8));
  rivetGeo.rotateZ(Math.PI / 2);
  fanGroup.add(createRadialInstances(rivetGeo, brassMat, 24, -0.21, 0.84));

  const intakeBarrelGeo = trackGeo(
    new THREE.CylinderGeometry(0.85, 0.85, 0.36, 48, 1, true)
  );
  intakeBarrelGeo.rotateZ(Math.PI / 2);
  const intakeBarrel = new THREE.Mesh(intakeBarrelGeo, nacelleMat);
  intakeBarrel.position.x = 0.03;
  registerHit(intakeBarrel, 0);
  fanGroup.add(intakeBarrel);

  const acousticGeo = trackGeo(
    new THREE.CylinderGeometry(0.81, 0.81, 0.32, 44, 1, true)
  );
  acousticGeo.rotateZ(Math.PI / 2);
  const acoustic = new THREE.Mesh(acousticGeo, acousticMat);
  acoustic.position.x = 0.02;
  fanGroup.add(acoustic);

  // 18 Outlet Guide Vanes (1 InstancedMesh draw call)
  const ogvGeo = trackGeo(new THREE.BoxGeometry(0.09, 0.52, 0.018));
  const ogvs = createRadialInstances(ogvGeo, darkInconelMat, 18, 0.18, 0.54, -0.22);
  registerHit(ogvs, 0);
  fanGroup.add(ogvs);

  // Spinning Fan Rotor + Nosecone + Metallic Apex Tip
  const fanRotorPivot = new THREE.Group();
  const spinnerGeo = trackGeo(new THREE.ConeGeometry(0.25, 0.44, 32));
  spinnerGeo.rotateZ(Math.PI / 2);
  const spinner = new THREE.Mesh(spinnerGeo, spinnerMat);
  spinner.position.x = -0.23;
  registerHit(spinner, 0);
  fanRotorPivot.add(spinner);

  const tipGeo = trackGeo(new THREE.ConeGeometry(0.068, 0.12, 20));
  tipGeo.rotateZ(Math.PI / 2);
  const spinnerTip = new THREE.Mesh(tipGeo, titaniumMat);
  spinnerTip.position.x = -0.43;
  fanRotorPivot.add(spinnerTip);

  const fanHubGeo = trackGeo(new THREE.CylinderGeometry(0.25, 0.29, 0.24, 28));
  fanHubGeo.rotateZ(Math.PI / 2);
  const fanHub = new THREE.Mesh(fanHubGeo, darkInconelMat);
  fanHub.position.x = 0.06;
  registerHit(fanHub, 0);
  fanRotorPivot.add(fanHub);

  // 20 Swept Carbon Fan Blades + 20 Titanium Leading-Edge Sheaths (2 draw calls)
  const fanBladeGeo = trackGeo(createSweptFanBladeGeometry(0.54, 0.15, 0.18, 0.018));
  const fanBlades = createRadialInstances(fanBladeGeo, carbonBladeMat, 20, 0.03, 0.25, 0.52);
  registerHit(fanBlades, 0);
  fanRotorPivot.add(fanBlades);

  const sheathGeo = trackGeo(new THREE.BoxGeometry(0.02, 0.53, 0.022));
  const sheaths = createRadialInstances(sheathGeo, titaniumMat, 20, 0.01, 0.515, 0.52);
  fanRotorPivot.add(sheaths);

  fanGroup.add(fanRotorPivot);
  root.add(fanGroup);

  // ============================================================================
  // STAGE 1: 3-Stage Dense Compressor, Cutaway Housing & Bleed-Air Pipes
  // ============================================================================
  const compressorGroup = new THREE.Group();
  const compRotors: THREE.Group[] = [];

  const compSpecs = [
    { x: -0.22, r: 0.58, bladeLen: 0.33, blades: 28 },
    { x: 0.0, r: 0.5, bladeLen: 0.27, blades: 30 },
    { x: 0.22, r: 0.43, bladeLen: 0.21, blades: 32 },
  ];

  compSpecs.forEach((spec, idx) => {
    const rotorPivot = new THREE.Group();
    rotorPivot.position.x = spec.x;

    const hubGeo = trackGeo(
      new THREE.CylinderGeometry(spec.r * 0.48, spec.r * 0.45, 0.14, 24)
    );
    hubGeo.rotateZ(Math.PI / 2);
    const hub = new THREE.Mesh(hubGeo, darkInconelMat);
    registerHit(hub, 1);
    rotorPivot.add(hub);

    const bGeo = trackGeo(new THREE.BoxGeometry(0.072, spec.bladeLen, 0.016));
    const bladesInst = createRadialInstances(
      bGeo,
      idx % 2 === 0 ? titaniumMat : brassMat,
      spec.blades,
      0,
      spec.r * 0.48 + spec.bladeLen * 0.46,
      idx % 2 === 0 ? 0.44 : -0.44
    );
    registerHit(bladesInst, 1);
    rotorPivot.add(bladesInst);

    compressorGroup.add(rotorPivot);
    compRotors.push(rotorPivot);

    const statorGeo = trackGeo(new THREE.TorusGeometry(spec.r + 0.04, 0.022, 10, 36));
    statorGeo.rotateY(Math.PI / 2);
    const stator = new THREE.Mesh(statorGeo, brassMat);
    stator.position.x = spec.x + 0.1;
    registerHit(stator, 1);
    compressorGroup.add(stator);
  });

  // Cutaway Compressor Housing + Bolted Flange Rail + Bleed-Air Pipes
  const compShellGeo = trackGeo(
    new THREE.CylinderGeometry(0.64, 0.5, 0.6, 36, 1, true, Math.PI * 0.85, Math.PI * 1.15)
  );
  compShellGeo.rotateZ(Math.PI / 2);
  const compShell = new THREE.Mesh(compShellGeo, darkInconelMat);
  registerHit(compShell, 1);
  compressorGroup.add(compShell);

  const flangeRail = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.58, 0.04, 0.08)),
    titaniumMat
  );
  flangeRail.position.set(0, 0.04, -0.58);
  registerHit(flangeRail, 1);
  compressorGroup.add(flangeRail);

  const pipeGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.54, 10));
  pipeGeo.rotateZ(Math.PI / 2);
  [-0.5, 0.5].forEach((pz) => {
    const pipe = new THREE.Mesh(pipeGeo, copperMat);
    pipe.position.set(0, -0.44, pz * 0.65);
    compressorGroup.add(pipe);
  });

  const shaftGeo = trackGeo(new THREE.CylinderGeometry(0.085, 0.085, 0.7, 20));
  shaftGeo.rotateZ(Math.PI / 2);
  const shaft = new THREE.Mesh(shaftGeo, titaniumMat);
  registerHit(shaft, 1);
  compressorGroup.add(shaft);

  root.add(compressorGroup);

  // ============================================================================
  // STAGE 2: Annular Combustor, 16 Injectors, Dual-Layer Flames & Igniters
  // ============================================================================
  const combustorGroup = new THREE.Group();

  const plasmaGeo = trackGeo(new THREE.TorusGeometry(0.32, 0.08, 14, 40));
  plasmaGeo.rotateY(Math.PI / 2);
  const plasmaRing = new THREE.Mesh(plasmaGeo, plasmaMat);
  registerHit(plasmaRing, 2);
  combustorGroup.add(plasmaRing);

  const combustorLight = new THREE.PointLight(0xf97316, 2.4, 3.6);
  combustorGroup.add(combustorLight);

  // Dual-Layer Flame Cones (outer orange + inner yellow-white, 2 InstancedMesh calls)
  const outerFlameGeo = trackGeo(new THREE.ConeGeometry(0.044, 0.21, 10));
  outerFlameGeo.rotateZ(-Math.PI / 2);
  const flameRing = createRadialInstances(outerFlameGeo, plasmaMat, 16, 0.06, 0.32);
  combustorGroup.add(flameRing);

  const innerFlameGeo = trackGeo(new THREE.ConeGeometry(0.022, 0.14, 8));
  innerFlameGeo.rotateZ(-Math.PI / 2);
  const innerFlameRing = createRadialInstances(innerFlameGeo, coreFlameMat, 16, 0.03, 0.32);
  combustorGroup.add(innerFlameRing);

  const linerGeo = trackGeo(new THREE.CylinderGeometry(0.46, 0.46, 0.38, 36, 1, true));
  linerGeo.rotateZ(Math.PI / 2);
  const liner = new THREE.Mesh(linerGeo, darkInconelMat);
  registerHit(liner, 2);
  combustorGroup.add(liner);

  const manifoldGeo = trackGeo(new THREE.TorusGeometry(0.51, 0.024, 12, 40));
  manifoldGeo.rotateY(Math.PI / 2);
  const manifold = new THREE.Mesh(manifoldGeo, copperMat);
  manifold.position.x = -0.13;
  registerHit(manifold, 2);
  combustorGroup.add(manifold);

  const injectorGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.18, 10));
  const injectors = createRadialInstances(injectorGeo, brassMat, 16, -0.08, 0.42, 0, 0.25);
  registerHit(injectors, 2);
  combustorGroup.add(injectors);

  // 2 Top Spark Igniter Plugs
  const igniterGeo = trackGeo(new THREE.CylinderGeometry(0.024, 0.024, 0.16, 10));
  [-0.18, 0.18].forEach((iz) => {
    const plug = new THREE.Mesh(igniterGeo, titaniumMat);
    plug.position.set(0.02, 0.5, iz);
    plug.rotation.x = iz < 0 ? -0.35 : 0.35;
    combustorGroup.add(plug);
  });

  root.add(combustorGroup);

  // ============================================================================
  // STAGE 3: Dual-Stage Turbine, Actuated Nozzle, Nacelle & Mach Exhaust Plume
  // ============================================================================
  const nozzleGroup = new THREE.Group();

  const hpTurbinePivot = new THREE.Group();
  hpTurbinePivot.position.x = -0.26;
  const lpTurbinePivot = new THREE.Group();
  lpTurbinePivot.position.x = -0.1;

  [
    { pivot: hpTurbinePivot, r: 0.2, len: 0.22, blades: 24, mat: copperMat },
    { pivot: lpTurbinePivot, r: 0.23, len: 0.26, blades: 26, mat: brassMat },
  ].forEach((spec, idx) => {
    const tHubGeo = trackGeo(new THREE.CylinderGeometry(spec.r, spec.r * 0.9, 0.11, 24));
    tHubGeo.rotateZ(Math.PI / 2);
    const tHub = new THREE.Mesh(tHubGeo, darkInconelMat);
    registerHit(tHub, 3);
    spec.pivot.add(tHub);

    const tbGeo = trackGeo(new THREE.BoxGeometry(0.068, spec.len, 0.016));
    const tBlades = createRadialInstances(
      tbGeo,
      spec.mat,
      spec.blades,
      0,
      spec.r + spec.len * 0.46,
      idx === 0 ? 0.45 : -0.45
    );
    registerHit(tBlades, 3);
    spec.pivot.add(tBlades);
    nozzleGroup.add(spec.pivot);
  });

  const tailConeGeo = trackGeo(new THREE.ConeGeometry(0.21, 0.58, 28));
  tailConeGeo.rotateZ(-Math.PI / 2);
  const tailCone = new THREE.Mesh(tailConeGeo, darkInconelMat);
  tailCone.position.x = 0.18;
  registerHit(tailCone, 3);
  nozzleGroup.add(tailCone);

  // Subtle Mach-Blue Exhaust Thrust Plume + 4 Afterburner Shock Diamonds
  const plumeGeo = trackGeo(new THREE.ConeGeometry(0.32, 0.72, 24, 1, true));
  plumeGeo.rotateZ(-Math.PI / 2);
  const exhaustPlume = new THREE.Mesh(plumeGeo, exhaustGlowMat);
  exhaustPlume.position.x = 0.52;
  nozzleGroup.add(exhaustPlume);

  const shockDiamondMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xa5b4fc,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    })
  );
  const shockDiamondGeo = trackGeo(new THREE.OctahedronGeometry(1, 0));
  const shockDiamonds: THREE.Mesh[] = [];
  [0.36, 0.5, 0.64, 0.78].forEach((dx, idx) => {
    const d = new THREE.Mesh(shockDiamondGeo, shockDiamondMat);
    const r = 0.16 - idx * 0.026;
    d.position.set(dx, 0, 0);
    d.scale.set(r * 1.45, r, r);
    nozzleGroup.add(d);
    shockDiamonds.push(d);
  });

  // 14 Variable Chevron Exhaust Petals + 7 Hydraulic Actuators (2 InstancedMesh calls)
  const petalGeo = trackGeo(new THREE.BoxGeometry(0.38, 0.135, 0.03));
  const petals = createRadialInstances(
    petalGeo,
    darkInconelMat,
    14,
    0.2,
    0.47,
    0,
    -0.22
  );
  registerHit(petals, 3);
  nozzleGroup.add(petals);

  const actuatorGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 10));
  actuatorGeo.rotateZ(Math.PI / 2);
  nozzleGroup.add(createRadialInstances(actuatorGeo, brassMat, 7, 0.02, 0.56));

  // Cutaway Outer Nacelle Shroud + Pylon
  const nacelleArcGeo = trackGeo(
    new THREE.CylinderGeometry(0.84, 0.68, 0.88, 44, 1, true, 0.4, Math.PI * 1.25)
  );
  nacelleArcGeo.rotateZ(Math.PI / 2);
  const nacelleArc = new THREE.Mesh(nacelleArcGeo, nacelleMat);
  nacelleArc.position.x = -0.35;
  registerHit(nacelleArc, 3);
  nozzleGroup.add(nacelleArc);

  const pylon = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.76, 0.24, 0.12)),
    titaniumMat
  );
  pylon.position.set(-0.32, 0.88, 0);
  registerHit(pylon, 3);
  nozzleGroup.add(pylon);

  root.add(nozzleGroup);

  // ============================================================================
  // Per-Stage Cloned Material Registry for Isolate-on-Focus Fade-Out
  // ============================================================================
  interface StageMatEntry {
    mat: THREE.Material & {
      opacity: number;
      transparent: boolean;
      depthWrite: boolean;
    };
    baseOpacity: number;
    baseTransparent: boolean;
    baseDepthWrite: boolean;
  }
  const stageGroups = [fanGroup, compressorGroup, combustorGroup, nozzleGroup];
  const stageMatEntries: StageMatEntry[][] = stageGroups.map((grp) => {
    const cloneMap = new Map<THREE.Material, THREE.Material>();
    const entries: StageMatEntry[] = [];
    grp.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const origMat = obj.material as THREE.Material;
      let cloned = cloneMap.get(origMat);
      if (!cloned) {
        cloned = origMat.clone();
        materials.push(cloned);
        cloneMap.set(origMat, cloned);
        const m = cloned as THREE.Material & {
          opacity: number;
          transparent: boolean;
          depthWrite: boolean;
        };
        entries.push({
          mat: m,
          baseOpacity: m.opacity ?? 1,
          baseTransparent: m.transparent ?? false,
          baseDepthWrite: m.depthWrite ?? true,
        });
      }
      obj.material = cloned;
    });
    return entries;
  });

  // ============================================================================
  // Axial Centerline Datum Pin
  // ============================================================================
  const axisMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xe5d7bc,
      transparent: true,
      opacity: 0.28,
    })
  );
  const axisGeo = trackGeo(new THREE.CylinderGeometry(0.006, 0.006, 3.6, 8));
  axisGeo.rotateZ(Math.PI / 2);
  const axisPin = new THREE.Mesh(axisGeo, axisMat);
  root.add(axisPin);

  // ============================================================================
  // Animated Airflow & Thrust Streamlines (Single InstancedMesh Draw Call)
  // ============================================================================
  const AIRFLOW_COUNT = 54;
  const airflowGeo = trackGeo(new THREE.BoxGeometry(0.16, 0.011, 0.011));
  const airflowMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    })
  );
  const airflowMesh = new THREE.InstancedMesh(airflowGeo, airflowMat, AIRFLOW_COUNT);
  const airflowSeeds = Array.from({ length: AIRFLOW_COUNT }, (_, i) => ({
    phase: i / AIRFLOW_COUNT,
    angle: ((i * 2.39996) % (Math.PI * 2)),
    radialNorm: 0.38 + ((i * 17) % 100) / 160,
    speed: 0.38 + ((i * 13) % 40) / 160,
  }));
  const flowDummy = new THREE.Object3D();
  const cIntake = new THREE.Color(0x7dd3fc);
  const cComp = new THREE.Color(0x38bdf8);
  const cCombust = new THREE.Color(0xfb923c);
  const cExhaust = new THREE.Color(0x818cf8);
  const tmpFlowColor = new THREE.Color();
  root.add(airflowMesh);

  // ============================================================================
  // Animation, Turbine Kinematics & Isolate-on-Focus Fade-Out Loop
  // ============================================================================
  const update = (
    t: number,
    exploded: boolean,
    selectedIdx: number,
    hoveredIdx: number
  ) => {
    const targetFanX =
      (exploded ? -1.45 : -0.34) +
      (selectedIdx === 0 ? -0.16 : hoveredIdx === 0 ? -0.06 : 0);
    const targetCompX =
      (exploded ? -0.45 : -0.02) +
      (selectedIdx === 1 ? -0.06 : hoveredIdx === 1 ? -0.02 : 0);
    const targetCombX =
      (exploded ? 0.52 : 0.24) +
      (selectedIdx === 2 ? 0.06 : hoveredIdx === 2 ? 0.02 : 0);
    const targetNozX =
      (exploded ? 1.54 : 0.44) +
      (selectedIdx === 3 ? 0.16 : hoveredIdx === 3 ? 0.06 : 0);

    fanGroup.position.x += (targetFanX - fanGroup.position.x) * 0.1;
    compressorGroup.position.x += (targetCompX - compressorGroup.position.x) * 0.1;
    combustorGroup.position.x += (targetCombX - combustorGroup.position.x) * 0.1;
    nozzleGroup.position.x += (targetNozX - nozzleGroup.position.x) * 0.1;

    const hasFocus = selectedIdx >= 0 || hoveredIdx >= 0;
    stageMatEntries.forEach((entries, sIdx) => {
      const isFocused = sIdx === selectedIdx || sIdx === hoveredIdx;
      const factor = !hasFocus || isFocused ? 1.0 : 0.0;
      const targetScale = !hasFocus ? 1.0 : isFocused ? 1.045 : 0.94;
      const grp = stageGroups[sIdx];
      grp.scale.x += (targetScale - grp.scale.x) * 0.12;
      grp.scale.y += (targetScale - grp.scale.y) * 0.12;
      grp.scale.z += (targetScale - grp.scale.z) * 0.12;

      let maxOpacity = 0;
      entries.forEach((entry) => {
        const targetOp = entry.baseOpacity * factor;
        entry.mat.transparent = entry.baseTransparent || targetOp < 0.99;
        entry.mat.depthWrite = isFocused || !hasFocus ? entry.baseDepthWrite : false;
        entry.mat.opacity += (targetOp - entry.mat.opacity) * 0.16;
        if (entry.mat.opacity > maxOpacity) maxOpacity = entry.mat.opacity;
      });
      grp.visible = isFocused || !hasFocus || maxOpacity > 0.015;
    });

    const targetAxisOp = exploded && !hasFocus ? 0.28 : 0.0;
    axisMat.opacity += (targetAxisOp - axisMat.opacity) * 0.14;
    axisPin.visible = axisMat.opacity > 0.015;

    // Live Spinning Fan, Compressor & Dual-Stage Turbine Kinematics
    fanRotorPivot.rotation.x = t * 2.2;
    compRotors.forEach((r, idx) => {
      r.rotation.x = t * (idx % 2 === 0 ? -3.4 : 3.9);
    });
    hpTurbinePivot.rotation.x = t * 5.0;
    lpTurbinePivot.rotation.x = -t * 3.6;

    // Combustor Plasma & Exhaust Thrust Plume Pulse
    const combActive = !hasFocus || selectedIdx === 2 || hoveredIdx === 2;
    const pulse = 1.45 + Math.sin(t * 9.0) * 0.35;
    combustorLight.intensity = combActive ? pulse * 1.4 : 0;
    flameRing.scale.x = 0.92 + Math.sin(t * 14) * 0.12;
    innerFlameRing.scale.x = 0.9 + Math.cos(t * 16) * 0.14;
    exhaustPlume.scale.x = 0.94 + Math.sin(t * 12) * 0.08;

    shockDiamonds.forEach((d, idx) => {
      const baseR = 0.16 - idx * 0.026;
      const beat = 1 + Math.sin(t * 13 - idx * 1.1) * 0.16;
      d.scale.set(baseR * 1.45 * beat, baseR * beat, baseR * beat);
    });

    // Animated Airflow & Thrust Streamlines (1 InstancedMesh update)
    airflowMat.opacity += ((hasFocus ? 0.0 : 0.78) - airflowMat.opacity) * 0.15;
    airflowMesh.visible = airflowMat.opacity > 0.02;
    if (airflowMesh.visible) {
      for (let i = 0; i < AIRFLOW_COUNT; i++) {
        const s = airflowSeeds[i];
        const u = (s.phase + t * s.speed) % 1;
        // Accelerate non-linearly after the combustor
        const accelU = u < 0.55 ? u : 0.55 + Math.pow((u - 0.55) / 0.45, 0.78) * 0.45;
        const x = -1.65 + accelU * 3.85;

        // Taper radius through compressor & combustor, expand slightly in exhaust
        const radialEnvelope =
          x < -0.1
            ? 0.74
            : x < 0.5
              ? 0.46
              : x < 1.0
                ? 0.34
                : 0.28 + (x - 1.0) * 0.08;
        const r = s.radialNorm * radialEnvelope;
        const swirl = s.angle + (x > -0.2 ? (x + 0.2) * 1.15 : 0);

        flowDummy.position.set(x, Math.sin(swirl) * r, Math.cos(swirl) * r);
        const streakLen = x > 0.7 ? 1.55 : x > 0.1 ? 1.15 : 0.85;
        flowDummy.scale.set(streakLen, 1, 1);
        flowDummy.updateMatrix();
        airflowMesh.setMatrixAt(i, flowDummy.matrix);

        if (x < -0.1) {
          tmpFlowColor.copy(cIntake);
        } else if (x < 0.25) {
          tmpFlowColor.copy(cIntake).lerp(cComp, (x + 0.1) / 0.35);
        } else if (x < 0.85) {
          tmpFlowColor.copy(cComp).lerp(cCombust, (x - 0.25) / 0.6);
        } else {
          tmpFlowColor.copy(cCombust).lerp(cExhaust, Math.min(1, (x - 0.85) / 0.65));
        }
        airflowMesh.setColorAt(i, tmpFlowColor);
      }
      airflowMesh.instanceMatrix.needsUpdate = true;
      if (airflowMesh.instanceColor) airflowMesh.instanceColor.needsUpdate = true;
    }
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((tx) => tx.dispose());
  };

  return { root, hitMeshes, update, dispose };
}
