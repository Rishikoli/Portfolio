import * as THREE from "three";

export interface MechanicalOwlSceneHandles {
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
 * Generates an origami feather-barb & gold-filigree crease texture.
 */
function createFeatherEtchTexture(baseHex: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  // Diagonal feather barb hatch lines
  ctx.strokeStyle = "rgba(229, 215, 188, 0.14)";
  ctx.lineWidth = 1.5;
  for (let y = -128; y < 384; y += 12) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y + 72);
    ctx.stroke();
  }

  // Origami fold crease highlight
  ctx.strokeStyle = "rgba(224, 185, 107, 0.28)";
  ctx.lineWidth = 2;
  ctx.strokeRect(4, 4, 248, 248);

  const tx = new THREE.CanvasTexture(canvas);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

/**
 * Generates a layered scalloped owl plumage texture with gold-edged feather arcs.
 */
function createScallopedPlumageTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#1c4273");
  grad.addColorStop(0.55, "#143056");
  grad.addColorStop(1, "#0d203b");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const cols = 8;
  const rows = 9;
  const cellW = 512 / cols;
  const cellH = 512 / rows;

  for (let r = 0; r <= rows; r++) {
    const offsetX = r % 2 === 0 ? 0 : cellW * 0.5;
    for (let c = -1; c <= cols; c++) {
      const x = c * cellW + offsetX + cellW * 0.5;
      const y = r * cellH;

      ctx.fillStyle = r % 2 === 0 ? "rgba(22, 54, 96, 0.85)" : "rgba(38, 56, 82, 0.78)";
      ctx.beginPath();
      ctx.arc(x, y, cellW * 0.52, 0, Math.PI);
      ctx.fill();

      ctx.strokeStyle = "rgba(224, 185, 107, 0.42)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, cellW * 0.52, 0.12, Math.PI - 0.12);
      ctx.stroke();

      // Center quill line
      ctx.strokeStyle = "rgba(229, 215, 188, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + cellW * 0.46);
      ctx.stroke();
    }
  }

  const tx = new THREE.CanvasTexture(canvas);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

/**
 * Generates an engraved brass plaque & guilloché dial texture for the plinth top.
 */
function createPlinthEngravingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const cx = 256;
  const cy = 256;

  ctx.fillStyle = "#3e2515";
  ctx.fillRect(0, 0, 512, 512);

  // Concentric brass astrolabe rings
  ctx.strokeStyle = "rgba(224, 185, 107, 0.45)";
  ctx.lineWidth = 2;
  [110, 155, 196, 224].forEach((r) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // 24 radial degree ticks
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI * 2) / 24;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 196, cy + Math.sin(a) * 196);
    ctx.lineTo(cx + Math.cos(a) * 224, cy + Math.sin(a) * 224);
    ctx.stroke();
  }

  ctx.fillStyle = "#e0b96b";
  ctx.font = "700 18px monospace";
  ctx.textAlign = "center";
  ctx.fillText("AUTOMATON // EXP-03", cx, 446);

  const tx = new THREE.CanvasTexture(canvas);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

/**
 * Generates a sharp faceted origami feather blade geometry extending along +X.
 */
function createOrigamiFeatherGeometry(
  length: number,
  width: number,
  thickness: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(length * 0.35, width * 0.55);
  shape.lineTo(length, width * 0.08);
  shape.lineTo(length * 0.85, -width * 0.38);
  shape.lineTo(0, -width * 0.18);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

/**
 * Generates a compact toothed gear for the owl's clockwork chest & shoulder joints.
 */
function createMiniGearGeometry(
  teeth: number,
  outerR: number,
  thickness: number
): THREE.ExtrudeGeometry {
  const rootR = outerR - 0.022;
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.2;
    const a2 = a0 + step * 0.45;
    const a3 = a0 + step * 0.65;

    const p0x = Math.cos(a0) * rootR;
    const p0y = Math.sin(a0) * rootR;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * rootR, Math.sin(a3) * rootR);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, outerR * 0.3, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 1,
  });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

/**
 * Builds a highly detailed exploded 3D Mechanical Origami Owl for EXP-03 ("dementia"):
 * - stageIdx 0: Origami Head, 12-Petal Facial Discs, Domed Sapphire Optical Eyes & Ear Tufts
 * - stageIdx 1: 3-Tiered Articulated Wings (18 feathers + brass spines), Shoulder Gears & 7-Feather Tail
 * - stageIdx 2: 6-Rib Thorax, Hinged Chest Shutters, 5-Gear Clockwork Train, Balance Wheel & Gyro Core
 * - stageIdx 3: Feathered Leg Cuffs, 8 Segmented Talons, Finial Perch & Engraved Astrolabe Plinth
 */
export function buildMechanicalOwlScene(): MechanicalOwlSceneHandles {
  const root = new THREE.Group();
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

  // --- Studio Specular Lights ---
  const warmKeySpot = new THREE.PointLight(0xfff1d6, 2.2, 9);
  warmKeySpot.position.set(1.8, 2.4, 2.2);
  root.add(warmKeySpot);

  const coolRimSpot = new THREE.PointLight(0x93c5fd, 1.7, 9);
  coolRimSpot.position.set(-2.0, 1.5, -1.8);
  root.add(coolRimSpot);

  // --- Etched Origami & Horological Materials ---
  const navyTex = trackTex(createFeatherEtchTexture("#163660"));
  const slateTex = trackTex(createFeatherEtchTexture("#263852"));
  const plumageTex = trackTex(createScallopedPlumageTexture());
  const plinthTex = trackTex(createPlinthEngravingTexture());

  const navyFoldMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: navyTex,
      metalness: 0.44,
      roughness: 0.32,
      flatShading: true,
    })
  );
  const slateFoldMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: slateTex,
      metalness: 0.6,
      roughness: 0.26,
      flatShading: true,
    })
  );
  const steelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xdbe4ee,
      metalness: 0.88,
      roughness: 0.18,
    })
  );
  const brassMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe0b96b,
      metalness: 0.88,
      roughness: 0.18,
    })
  );
  const copperMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd97757,
      metalness: 0.86,
      roughness: 0.2,
    })
  );
  const bluedSteelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      metalness: 0.86,
      roughness: 0.18,
    })
  );
  const walnutMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x4b2e1b,
      metalness: 0.14,
      roughness: 0.65,
    })
  );
  const plinthTopMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: plinthTex,
      metalness: 0.24,
      roughness: 0.48,
    })
  );
  const amberGlowMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.65,
      roughness: 0.14,
      metalness: 0.1,
    })
  );
  const emeraldCoreMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 1.5,
      roughness: 0.18,
      metalness: 0.15,
      flatShading: true,
    })
  );
  const eyeGlassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.34,
      roughness: 0.05,
      metalness: 0.1,
      reflectivity: 0.95,
      depthWrite: false,
    })
  );

  // ============================================================================
  // STAGE 0: Ultra-Detailed Origami Head, Facial Discs & Domed Optical Eyes
  // ============================================================================
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.54;
  const headPivot = new THREE.Group();

  const cranium = new THREE.Mesh(
    trackGeo(new THREE.IcosahedronGeometry(0.42, 0)),
    navyFoldMat
  );
  cranium.scale.set(1.16, 0.92, 0.96);
  registerHit(cranium, 0);
  headPivot.add(cranium);

  // 5 Overlapping Crown Plumage Scales
  const scaleGeo = trackGeo(new THREE.ConeGeometry(0.11, 0.16, 4));
  for (let i = 0; i < 5; i++) {
    const sc = new THREE.Mesh(scaleGeo, i % 2 === 0 ? brassMat : slateFoldMat);
    sc.position.set((i - 2) * 0.09, 0.34 - Math.abs(i - 2) * 0.025, 0.16);
    sc.rotation.x = -0.75;
    headPivot.add(sc);
  }

  // V-Shaped Brow Crest + Cheek Fold Plates
  [-1, 1].forEach((side) => {
    const browWing = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.38, 0.065, 0.14)),
      brassMat
    );
    browWing.position.set(side * 0.16, 0.19, 0.32);
    browWing.rotation.z = side * 0.26;
    browWing.rotation.y = side * -0.18;
    registerHit(browWing, 0);
    headPivot.add(browWing);

    const cheek = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.15, 0.26, 4)),
      slateFoldMat
    );
    cheek.position.set(side * 0.36, -0.08, 0.18);
    cheek.rotation.z = side * 0.65;
    cheek.rotation.x = 0.25;
    registerHit(cheek, 0);
    headPivot.add(cheek);
  });

  // 2 Multi-Vane Articulated Origami Ear Tufts
  const tuftGeo = trackGeo(new THREE.ConeGeometry(0.11, 0.38, 4));
  const tuftTipGeo = trackGeo(new THREE.ConeGeometry(0.055, 0.24, 4));
  const tuftPinGeo = trackGeo(new THREE.CylinderGeometry(0.015, 0.015, 0.26, 8));
  [-1, 1].forEach((side) => {
    const tuft = new THREE.Mesh(tuftGeo, brassMat);
    tuft.position.set(side * 0.34, 0.39, 0.06);
    tuft.rotation.z = side * -0.42;
    tuft.rotation.x = -0.18;
    registerHit(tuft, 0);
    headPivot.add(tuft);

    const tuftTip = new THREE.Mesh(tuftTipGeo, copperMat);
    tuftTip.position.set(side * 0.43, 0.49, 0.02);
    tuftTip.rotation.z = side * -0.58;
    headPivot.add(tuftTip);

    const tPin = new THREE.Mesh(tuftPinGeo, steelMat);
    tPin.position.set(side * 0.38, 0.44, 0.04);
    tPin.rotation.z = side * -0.48;
    headPivot.add(tPin);
  });

  // 2 Multi-Part Optical Camera Eyes with 12-Petal Radial Facial Discs & Glass Domes
  const discGeo = trackGeo(new THREE.CylinderGeometry(0.21, 0.22, 0.025, 12));
  discGeo.rotateX(Math.PI / 2);
  const eyeRingGeo = trackGeo(createMiniGearGeometry(20, 0.165, 0.024));
  const irisGeo = trackGeo(new THREE.CylinderGeometry(0.125, 0.125, 0.04, 20));
  irisGeo.rotateX(Math.PI / 2);
  const pupilGeo = trackGeo(new THREE.SphereGeometry(0.068, 16, 16));
  const domeGeo = trackGeo(
    new THREE.SphereGeometry(0.135, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.45)
  );
  domeGeo.rotateX(Math.PI / 2);
  const petalGeo = trackGeo(new THREE.BoxGeometry(0.045, 0.085, 0.012));
  const eyelidGeo = trackGeo(new THREE.BoxGeometry(0.24, 0.11, 0.03));
  const eyelids: THREE.Mesh[] = [];
  const eyeBezels: THREE.Mesh[] = [];

  [-1, 1].forEach((side) => {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(side * 0.195, 0.04, 0.33);
    eyeGroup.rotation.y = side * 0.22;

    const facialDisc = new THREE.Mesh(discGeo, slateFoldMat);
    facialDisc.position.z = -0.022;
    registerHit(facialDisc, 0);
    eyeGroup.add(facialDisc);

    // 12 Radial Facial Disc Feathers (1 InstancedMesh per eye)
    const petalInst = new THREE.InstancedMesh(petalGeo, brassMat, 12);
    const dummy = new THREE.Object3D();
    for (let p = 0; p < 12; p++) {
      const a = (p * Math.PI * 2) / 12;
      dummy.position.set(Math.cos(a) * 0.185, Math.sin(a) * 0.185, -0.01);
      dummy.rotation.set(0, 0, a + Math.PI / 2);
      dummy.updateMatrix();
      petalInst.setMatrixAt(p, dummy.matrix);
    }
    petalInst.instanceMatrix.needsUpdate = true;
    eyeGroup.add(petalInst);

    // Knurled Camera Bezel Ring
    const ring = new THREE.Mesh(eyeRingGeo, brassMat);
    registerHit(ring, 0);
    eyeGroup.add(ring);
    eyeBezels.push(ring);

    eyeGroup.add(new THREE.Mesh(irisGeo, navyFoldMat));

    const pupil = new THREE.Mesh(pupilGeo, amberGlowMat);
    pupil.position.z = 0.024;
    registerHit(pupil, 0);
    eyeGroup.add(pupil);

    const glassDome = new THREE.Mesh(domeGeo, eyeGlassMat);
    glassDome.position.z = -0.02;
    eyeGroup.add(glassDome);

    const eyelid = new THREE.Mesh(eyelidGeo, brassMat);
    eyelid.position.set(0, 0.09, 0.056);
    eyelid.scale.y = 0.05;
    eyeGroup.add(eyelid);
    eyelids.push(eyelid);

    headPivot.add(eyeGroup);
  });

  // Articulated Upper + Lower Hooked Beak
  const beakGeo = trackGeo(new THREE.ConeGeometry(0.082, 0.24, 4));
  beakGeo.rotateX(Math.PI * 0.62);
  const beak = new THREE.Mesh(beakGeo, copperMat);
  beak.position.set(0, -0.06, 0.44);
  registerHit(beak, 0);
  headPivot.add(beak);

  const lowerBeak = new THREE.Mesh(
    trackGeo(new THREE.ConeGeometry(0.052, 0.15, 4)),
    brassMat
  );
  lowerBeak.rotation.x = Math.PI * 0.72;
  lowerBeak.position.set(0, -0.13, 0.41);
  headPivot.add(lowerBeak);

  headGroup.add(headPivot);
  root.add(headGroup);

  // ============================================================================
  // STAGE 1: 3-Tiered Articulated Wings, Shoulder Gears & 7-Feather Tail Fan
  // ============================================================================
  const wingsGroup = new THREE.Group();
  const shoulderGears: THREE.Mesh[] = [];

  const buildWingSide = (side: -1 | 1): THREE.Group => {
    const wingPivot = new THREE.Group();
    wingPivot.position.set(side * 0.34, 0.22, -0.04);

    // Titanium Shoulder Hinge + Exposed Shoulder Drive Gear
    const hingeGeo = trackGeo(new THREE.CylinderGeometry(0.08, 0.08, 0.18, 16));
    hingeGeo.rotateX(Math.PI / 2);
    const hinge = new THREE.Mesh(hingeGeo, steelMat);
    registerHit(hinge, 1);
    wingPivot.add(hinge);

    const sGear = new THREE.Mesh(
      trackGeo(createMiniGearGeometry(14, 0.125, 0.024)),
      brassMat
    );
    sGear.position.set(0, 0, 0.1);
    registerHit(sGear, 1);
    wingPivot.add(sGear);
    shoulderGears.push(sGear);

    // Hydraulic Piston Strut + Linkage Spar
    const spar = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.46, 0.028, 0.036)),
      brassMat
    );
    spar.position.set(side * 0.22, -0.05, 0.06);
    spar.rotation.z = side * -0.45;
    wingPivot.add(spar);

    const piston = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 10)),
      steelMat
    );
    piston.position.set(side * 0.16, -0.14, 0.04);
    piston.rotation.z = side * 0.92;
    wingPivot.add(piston);

    // 9 Overlapping Feathers across 3 Tiers (Primary, Secondary Covert, Upper Alula)
    const featherSpecs = [
      { len: 0.88, w: 0.25, y: -0.04, z: 0.03, rotZ: -0.52, mat: navyFoldMat },
      { len: 0.82, w: 0.23, y: -0.12, z: 0.0, rotZ: -0.68, mat: slateFoldMat },
      { len: 0.74, w: 0.21, y: -0.2, z: -0.03, rotZ: -0.84, mat: navyFoldMat },
      { len: 0.65, w: 0.19, y: -0.28, z: -0.06, rotZ: -1.0, mat: slateFoldMat },
      { len: 0.56, w: 0.17, y: 0.02, z: 0.07, rotZ: -0.36, mat: brassMat },
      { len: 0.5, w: 0.16, y: -0.06, z: 0.08, rotZ: -0.56, mat: navyFoldMat },
      { len: 0.44, w: 0.14, y: -0.14, z: 0.08, rotZ: -0.76, mat: slateFoldMat },
      { len: 0.34, w: 0.12, y: 0.05, z: 0.1, rotZ: -0.22, mat: copperMat },
      { len: 0.28, w: 0.1, y: -0.02, z: 0.11, rotZ: -0.42, mat: brassMat },
    ];

    const spineGeo = trackGeo(new THREE.BoxGeometry(0.38, 0.01, 0.028));
    featherSpecs.forEach((spec, fIdx) => {
      const fGeo = trackGeo(createOrigamiFeatherGeometry(spec.len, spec.w, 0.022));
      if (side === -1) fGeo.scale(-1, 1, 1);
      const feather = new THREE.Mesh(fGeo, spec.mat);
      feather.position.set(side * 0.04, spec.y, spec.z);
      feather.rotation.z = side * spec.rotZ;
      feather.rotation.y = side * -0.28;
      registerHit(feather, 1);
      wingPivot.add(feather);

      if (fIdx < 4) {
        const rib = new THREE.Mesh(spineGeo, brassMat);
        rib.position.set(side * 0.24, 0.01, 0);
        feather.add(rib);
      }
    });

    return wingPivot;
  };

  const leftWingPivot = buildWingSide(-1);
  const rightWingPivot = buildWingSide(1);
  wingsGroup.add(leftWingPivot);
  wingsGroup.add(rightWingPivot);

  // 7-Feather Tiered Origami Tail Fan
  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, -0.34, -0.32);
  const tailFeatherGeo = trackGeo(createOrigamiFeatherGeometry(0.56, 0.16, 0.02));
  tailFeatherGeo.rotateZ(-Math.PI / 2);
  for (let i = -3; i <= 3; i++) {
    const tf = new THREE.Mesh(
      tailFeatherGeo,
      i === 0 ? brassMat : i % 2 === 0 ? navyFoldMat : slateFoldMat
    );
    tf.rotation.z = i * 0.14;
    tf.rotation.x = 0.48 + Math.abs(i) * 0.03;
    registerHit(tf, 1);
    tailGroup.add(tf);
  }
  wingsGroup.add(tailGroup);

  root.add(wingsGroup);

  // ============================================================================
  // STAGE 2: Sculpted Ovoid Origami Body, Belly Plumage, 5-Gear Train & Gyro Core
  // ============================================================================
  const coreGroup = new THREE.Group();

  // Sculpted Ovoid Origami Torso Shell (10-facet LatheGeometry with open front chest window)
  const torsoProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -0.36),
    new THREE.Vector2(0.22, -0.34),
    new THREE.Vector2(0.34, -0.22),
    new THREE.Vector2(0.43, -0.02),
    new THREE.Vector2(0.45, 0.16),
    new THREE.Vector2(0.38, 0.3),
    new THREE.Vector2(0.28, 0.36),
  ];
  const torsoShellMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: plumageTex,
      metalness: 0.46,
      roughness: 0.3,
      flatShading: true,
      side: THREE.DoubleSide,
    })
  );
  const torsoShellGeo = trackGeo(
    new THREE.LatheGeometry(torsoProfile, 10, 0.72, Math.PI * 2 - 1.44)
  );
  const torsoShell = new THREE.Mesh(torsoShellGeo, torsoShellMat);
  registerHit(torsoShell, 2);
  coreGroup.add(torsoShell);

  // Brass Neck Collar & Lower Waist Trim Rings
  const neckCollarGeo = trackGeo(new THREE.TorusGeometry(0.29, 0.026, 10, 24));
  neckCollarGeo.rotateX(Math.PI / 2);
  const neckCollar = new THREE.Mesh(neckCollarGeo, brassMat);
  neckCollar.position.y = 0.35;
  registerHit(neckCollar, 2);
  coreGroup.add(neckCollar);

  // 3 Stepped Brass Rib Rings wrapping the outer torso
  [-0.2, 0.0, 0.2].forEach((ry, idx) => {
    const rad = idx === 1 ? 0.44 : idx === 2 ? 0.43 : 0.36;
    const rGeo = trackGeo(new THREE.TorusGeometry(rad, 0.016, 8, 28, Math.PI * 1.38));
    rGeo.rotateX(Math.PI / 2);
    rGeo.rotateZ(Math.PI * 0.81);
    const rib = new THREE.Mesh(rGeo, brassMat);
    rib.position.y = ry;
    registerHit(rib, 2);
    coreGroup.add(rib);
  });

  // Dorsal Spine Vertebrae (5 articulated segments along the back -Z)
  const vertGeo = trackGeo(new THREE.BoxGeometry(0.11, 0.075, 0.1));
  for (let v = 0; v < 5; v++) {
    const vert = new THREE.Mesh(vertGeo, v % 2 === 0 ? brassMat : steelMat);
    vert.position.set(0, -0.22 + v * 0.12, -0.42);
    registerHit(vert, 2);
    coreGroup.add(vert);
  }

  // Sculpted Shoulder Epaulets & Brass Clockwork Porthole Frame
  const epauletGeo = trackGeo(new THREE.BoxGeometry(0.24, 0.12, 0.14));
  [-1, 1].forEach((side) => {
    const ep = new THREE.Mesh(epauletGeo, slateFoldMat);
    ep.position.set(side * 0.29, 0.27, 0.18);
    ep.rotation.y = side * -0.42;
    ep.rotation.z = side * -0.22;
    registerHit(ep, 2);
    coreGroup.add(ep);
  });

  const portholeGeo = trackGeo(new THREE.TorusGeometry(0.29, 0.022, 10, 32));
  const porthole = new THREE.Mesh(portholeGeo, brassMat);
  porthole.position.set(0, 0.04, 0.28);
  registerHit(porthole, 2);
  coreGroup.add(porthole);

  // Hinged Armored Chest Shutter Doors (swing open when exploded or Stage 2 active)
  const doorGeo = trackGeo(new THREE.BoxGeometry(0.22, 0.38, 0.024));
  const doorTrimGeo = trackGeo(new THREE.BoxGeometry(0.23, 0.028, 0.032));
  const buildChestDoor = (side: -1 | 1): THREE.Group => {
    const hinge = new THREE.Group();
    hinge.position.set(side * 0.27, 0.04, 0.29);

    const panel = new THREE.Mesh(doorGeo, slateFoldMat);
    panel.position.x = side * -0.11;
    registerHit(panel, 2);
    hinge.add(panel);

    [-0.16, 0.16].forEach((ty) => {
      const trim = new THREE.Mesh(doorTrimGeo, brassMat);
      trim.position.set(side * -0.11, ty, 0);
      hinge.add(trim);
    });

    coreGroup.add(hinge);
    return hinge;
  };
  const leftDoorPivot = buildChestDoor(-1);
  const rightDoorPivot = buildChestDoor(1);

  // Ornate Brass Automaton Winding Key on Dorsal Spine (-Z)
  const keyGroup = new THREE.Group();
  keyGroup.position.set(0, 0.02, -0.49);
  const keyShaftGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.2, 12));
  keyShaftGeo.rotateX(Math.PI / 2);
  const keyShaft = new THREE.Mesh(keyShaftGeo, brassMat);
  registerHit(keyShaft, 2);
  keyGroup.add(keyShaft);

  const keyBowGeo = trackGeo(new THREE.TorusGeometry(0.065, 0.016, 8, 20));
  [-0.065, 0.065].forEach((ky) => {
    const bow = new THREE.Mesh(keyBowGeo, brassMat);
    bow.position.set(0, ky, -0.1);
    registerHit(bow, 2);
    keyGroup.add(bow);
  });
  coreGroup.add(keyGroup);

  // Glowing Telemetry Fiber-Optic & Copper Conduits from Core to Neck & Shoulders
  [-1, 1].forEach((side) => {
    const fiberCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.09, 0.08, 0.06),
      new THREE.Vector3(side * 0.18, 0.22, 0.08),
      new THREE.Vector3(side * 0.16, 0.34, 0.02),
    ]);
    const fiberTube = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(fiberCurve, 16, 0.012, 6, false)),
      emeraldCoreMat
    );
    coreGroup.add(fiberTube);

    const copperCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.14, 0.02, 0.02),
      new THREE.Vector3(side * 0.28, 0.14, -0.02),
      new THREE.Vector3(side * 0.34, 0.22, -0.04),
    ]);
    const copperTube = new THREE.Mesh(
      trackGeo(new THREE.TubeGeometry(copperCurve, 14, 0.014, 6, false)),
      copperMat
    );
    coreGroup.add(copperTube);
  });

  // Swinging Brass Escapement Pendulum inside Lower Chest Cavity
  const pendulumPivot = new THREE.Group();
  pendulumPivot.position.set(0, 0.02, 0.2);
  const pendRod = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.008, 0.008, 0.24, 8)),
    steelMat
  );
  pendRod.position.y = -0.12;
  pendulumPivot.add(pendRod);
  const pendBob = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 0.022, 16)),
    brassMat
  );
  pendBob.rotation.x = Math.PI / 2;
  pendBob.position.y = -0.24;
  registerHit(pendBob, 2);
  pendulumPivot.add(pendBob);
  coreGroup.add(pendulumPivot);

  // 6 Overlapping V-Chevron Origami Belly Plumage Scales below the chest window
  const bellyScaleGeo = trackGeo(new THREE.ConeGeometry(0.095, 0.15, 4));
  bellyScaleGeo.rotateX(Math.PI);
  [
    [-0.14, -0.2, 0.31],
    [0.0, -0.22, 0.34],
    [0.14, -0.2, 0.31],
    [-0.08, -0.31, 0.25],
    [0.08, -0.31, 0.25],
    [0.0, -0.37, 0.18],
  ].forEach(([bx, by, bz], idx) => {
    const bScale = new THREE.Mesh(
      bellyScaleGeo,
      idx % 2 === 0 ? slateFoldMat : brassMat
    );
    bScale.position.set(bx, by, bz);
    bScale.rotation.x = 0.24;
    registerHit(bScale, 2);
    coreGroup.add(bScale);
  });

  // Pulsing Emerald Companion Core + Internal Light
  const coreCrystal = new THREE.Mesh(
    trackGeo(new THREE.OctahedronGeometry(0.155, 1)),
    emeraldCoreMat
  );
  registerHit(coreCrystal, 2);
  coreGroup.add(coreCrystal);

  const coreLight = new THREE.PointLight(0x34d399, 2.0, 3.6);
  coreGroup.add(coreLight);

  const gyroOuterPivot = new THREE.Group();
  const gyroOuter = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.265, 0.018, 10, 36)),
    brassMat
  );
  registerHit(gyroOuter, 2);
  gyroOuterPivot.add(gyroOuter);
  coreGroup.add(gyroOuterPivot);

  const gyroInnerPivot = new THREE.Group();
  const gyroInnerGeo = trackGeo(new THREE.TorusGeometry(0.205, 0.015, 10, 32));
  gyroInnerGeo.rotateY(Math.PI / 2);
  gyroInnerPivot.add(new THREE.Mesh(gyroInnerGeo, copperMat));
  coreGroup.add(gyroInnerPivot);

  // 5-Gear Clockwork Train + Oscillating Balance Wheel on Front Chest
  const chestGear1 = new THREE.Mesh(
    trackGeo(createMiniGearGeometry(16, 0.14, 0.022)),
    brassMat
  );
  chestGear1.position.set(-0.14, 0.13, 0.24);
  registerHit(chestGear1, 2);
  coreGroup.add(chestGear1);

  const chestGear2 = new THREE.Mesh(
    trackGeo(createMiniGearGeometry(12, 0.105, 0.022)),
    steelMat
  );
  chestGear2.position.set(0.08, 0.07, 0.26);
  registerHit(chestGear2, 2);
  coreGroup.add(chestGear2);

  const chestGear3 = new THREE.Mesh(
    trackGeo(createMiniGearGeometry(12, 0.11, 0.02)),
    copperMat
  );
  chestGear3.position.set(0.02, -0.14, 0.25);
  registerHit(chestGear3, 2);
  coreGroup.add(chestGear3);

  const chestGear4 = new THREE.Mesh(
    trackGeo(createMiniGearGeometry(10, 0.085, 0.02)),
    bluedSteelMat
  );
  chestGear4.position.set(-0.14, -0.11, 0.24);
  coreGroup.add(chestGear4);

  // Oscillating Horological Balance Wheel at Bottom-Right Chest
  const chestBalancePivot = new THREE.Group();
  chestBalancePivot.position.set(0.15, -0.12, 0.26);
  chestBalancePivot.add(
    new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.08, 0.012, 8, 24)), brassMat)
  );
  chestBalancePivot.add(
    new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.15, 0.012, 0.012)), steelMat)
  );
  coreGroup.add(chestBalancePivot);

  root.add(coreGroup);

  // ============================================================================
  // STAGE 3: Feathered Leg Cuffs, 8 Segmented Talons & Astrolabe Plinth
  // ============================================================================
  const perchGroup = new THREE.Group();
  perchGroup.position.y = -0.58;

  const legCuffGeo = trackGeo(new THREE.ConeGeometry(0.072, 0.16, 6));
  const legGeo = trackGeo(new THREE.CylinderGeometry(0.036, 0.028, 0.22, 10));
  const ankleGeo = trackGeo(new THREE.SphereGeometry(0.044, 12, 12));
  const clawGeo = trackGeo(new THREE.ConeGeometry(0.022, 0.15, 6));

  [-0.2, 0.2].forEach((lx) => {
    const cuff = new THREE.Mesh(legCuffGeo, navyFoldMat);
    cuff.position.set(lx, 0.22, 0.03);
    registerHit(cuff, 3);
    perchGroup.add(cuff);

    const leg = new THREE.Mesh(legGeo, brassMat);
    leg.position.set(lx, 0.11, 0.04);
    registerHit(leg, 3);
    perchGroup.add(leg);

    const ankle = new THREE.Mesh(ankleGeo, steelMat);
    ankle.position.set(lx, 0.02, 0.04);
    perchGroup.add(ankle);

    [-0.042, 0, 0.042].forEach((cx) => {
      const claw = new THREE.Mesh(clawGeo, copperMat);
      claw.position.set(lx + cx, 0.005, 0.095);
      claw.rotation.x = Math.PI * 0.68;
      registerHit(claw, 3);
      perchGroup.add(claw);
    });

    const rearClaw = new THREE.Mesh(clawGeo, copperMat);
    rearClaw.position.set(lx, 0.005, -0.055);
    rearClaw.rotation.x = -Math.PI * 0.68;
    perchGroup.add(rearClaw);
  });

  const perchBarGeo = trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 1.48, 20));
  perchBarGeo.rotateZ(Math.PI / 2);
  const perchBar = new THREE.Mesh(perchBarGeo, walnutMat);
  registerHit(perchBar, 3);
  perchGroup.add(perchBar);

  [-0.74, 0.74].forEach((ex) => {
    const cap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.064, 0.064, 0.06, 16)),
      brassMat
    );
    cap.rotation.z = Math.PI / 2;
    cap.position.x = ex;
    perchGroup.add(cap);

    const finial = new THREE.Mesh(
      trackGeo(new THREE.ConeGeometry(0.052, 0.12, 12)),
      copperMat
    );
    finial.rotation.z = ex < 0 ? Math.PI / 2 : -Math.PI / 2;
    finial.position.x = ex + (ex < 0 ? -0.085 : 0.085);
    perchGroup.add(finial);

    const post = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.032, 0.042, 0.34, 12)),
      brassMat
    );
    post.position.set(ex * 0.76, -0.17, 0);
    registerHit(post, 3);
    perchGroup.add(post);

    const postBase = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.065, 0.075, 0.04, 12)),
      steelMat
    );
    postBase.position.set(ex * 0.76, -0.3, 0);
    perchGroup.add(postBase);
  });

  // Engraved Octagonal Astrolabe Plinth + 8 Corner Bolts (1 InstancedMesh)
  const plinth = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.86, 0.94, 0.09, 8)),
    walnutMat
  );
  plinth.position.y = -0.35;
  registerHit(plinth, 3);
  perchGroup.add(plinth);

  const plinthPlateGeo = trackGeo(new THREE.CircleGeometry(0.84, 8));
  plinthPlateGeo.rotateX(-Math.PI / 2);
  plinthPlateGeo.rotateY(Math.PI / 8);
  const plinthPlate = new THREE.Mesh(plinthPlateGeo, plinthTopMat);
  plinthPlate.position.y = -0.303;
  perchGroup.add(plinthPlate);

  const plinthRimGeo = trackGeo(new THREE.TorusGeometry(0.87, 0.018, 8, 8));
  plinthRimGeo.rotateX(Math.PI / 2);
  plinthRimGeo.rotateY(Math.PI / 8);
  const plinthRim = new THREE.Mesh(plinthRimGeo, brassMat);
  plinthRim.position.y = -0.308;
  perchGroup.add(plinthRim);

  const pBoltGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.028, 6));
  const pBolts = new THREE.InstancedMesh(pBoltGeo, brassMat, 8);
  const bDummy = new THREE.Object3D();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    bDummy.position.set(Math.sin(a) * 0.77, -0.296, Math.cos(a) * 0.77);
    bDummy.updateMatrix();
    pBolts.setMatrixAt(i, bDummy.matrix);
  }
  pBolts.instanceMatrix.needsUpdate = true;
  perchGroup.add(pBolts);

  root.add(perchGroup);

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
  const stageGroups = [headGroup, wingsGroup, coreGroup, perchGroup];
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
  // Vertical Datum Pin
  // ============================================================================
  const axisMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xe5d7bc,
      transparent: true,
      opacity: 0.25,
    })
  );
  const axisPin = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.005, 0.005, 1.85, 8)),
    axisMat
  );
  root.add(axisPin);

  // ============================================================================
  // Animation, Origami Wing/Head/Blink/Clockwork Kinematics & Fade-Out
  // ============================================================================
  const update = (
    t: number,
    exploded: boolean,
    selectedIdx: number,
    hoveredIdx: number
  ) => {
    const targetHeadY =
      (exploded ? 0.86 : 0.48) +
      (selectedIdx === 0 ? 0.12 : hoveredIdx === 0 ? 0.05 : 0);
    const targetWingsY =
      (exploded ? 0.16 : 0.04) +
      (selectedIdx === 1 ? 0.08 : hoveredIdx === 1 ? 0.04 : 0);
    const targetCoreY =
      (exploded ? 0.02 : 0.0) +
      (selectedIdx === 2 ? 0.08 : hoveredIdx === 2 ? 0.04 : 0);
    const targetPerchY =
      (exploded ? -0.76 : -0.52) +
      (selectedIdx === 3 ? -0.08 : hoveredIdx === 3 ? -0.04 : 0);

    headGroup.position.y += (targetHeadY - headGroup.position.y) * 0.1;
    wingsGroup.position.y += (targetWingsY - wingsGroup.position.y) * 0.1;
    coreGroup.position.y += (targetCoreY - coreGroup.position.y) * 0.1;
    perchGroup.position.y += (targetPerchY - perchGroup.position.y) * 0.1;

    const wingSpreadX = exploded ? 0.74 : 0.34;
    leftWingPivot.position.x += (-wingSpreadX - leftWingPivot.position.x) * 0.1;
    rightWingPivot.position.x += (wingSpreadX - rightWingPivot.position.x) * 0.1;

    const flap = Math.sin(t * 2.1) * 0.09 + (exploded ? 0.18 : 0);
    leftWingPivot.rotation.z = -flap;
    rightWingPivot.rotation.z = flap;
    shoulderGears[0].rotation.z = -flap * 2.5 + t * 0.4;
    shoulderGears[1].rotation.z = flap * 2.5 - t * 0.4;

    // Isolate-on-Focus: fade out non-active assemblies to 0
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

    const targetAxisOp = exploded && !hasFocus ? 0.25 : 0.0;
    axisMat.opacity += (targetAxisOp - axisMat.opacity) * 0.14;
    axisPin.visible = axisMat.opacity > 0.015;

    // Alert Owl Head Scan + Optical Bezel Focus + Eyelid Blink
    headPivot.rotation.y = Math.sin(t * 0.85) * 0.18;
    headPivot.rotation.z = Math.cos(t * 0.65) * 0.06;
    eyeBezels.forEach((b, idx) => {
      b.rotation.z = (idx === 0 ? 1 : -1) * Math.sin(t * 1.4) * 0.35;
    });
    const blinkCycle = t % 4.5;
    const blinkAmt =
      blinkCycle < 0.22 ? Math.sin((blinkCycle / 0.22) * Math.PI) : 0;
    eyelids.forEach((lid) => {
      lid.scale.y = 0.05 + blinkAmt * 1.65;
      lid.position.y = 0.09 - blinkAmt * 0.065;
    });

    // Clockwork Heart, Gyro-Gimbal, 4 Meshed Chest Gears & Balance Wheel
    coreCrystal.rotation.y = t * 1.1;
    coreCrystal.scale.setScalar(1 + Math.sin(t * 3.2) * 0.08);
    coreLight.intensity =
      !hasFocus || selectedIdx === 2 || hoveredIdx === 2
        ? 1.8 + Math.sin(t * 3.2) * 0.4
        : 0;

    gyroOuterPivot.rotation.x = t * 0.7;
    gyroOuterPivot.rotation.y = t * 0.45;
    gyroInnerPivot.rotation.z = -t * 0.95;

    chestGear1.rotation.z = t * 0.85;
    chestGear2.rotation.z = -t * 0.85 * (16 / 12);
    chestGear3.rotation.z = t * 0.85 * (16 / 12);
    chestGear4.rotation.z = -t * 0.85 * (16 / 10);
    chestBalancePivot.rotation.z = Math.sin(t * 7.2) * 0.85;

    // Gentle Breathing Motion, Swinging Pendulum, Winding Key & Chest Shutter Doors
    const breath = 1 + Math.sin(t * 2.0) * 0.02;
    torsoShell.scale.set(breath, 1, breath);
    pendulumPivot.rotation.z = Math.sin(t * 4.4) * 0.34;
    keyGroup.rotation.z = t * 0.9;

    const doorsOpen = exploded || selectedIdx === 2 || hoveredIdx === 2;
    const targetDoorAngle = doorsOpen ? 1.24 : 0.14;
    leftDoorPivot.rotation.y += (-targetDoorAngle - leftDoorPivot.rotation.y) * 0.12;
    rightDoorPivot.rotation.y += (targetDoorAngle - rightDoorPivot.rotation.y) * 0.12;
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((tx) => tx.dispose());
  };

  return { root, hitMeshes, update, dispose };
}
