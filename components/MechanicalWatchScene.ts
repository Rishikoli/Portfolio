import * as THREE from "three";

export interface WatchSceneHandles {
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
 * Generates an extruded toothed gear geometry lying flat in the XZ plane
 * (spinning around the Y axis) with optional skeletonized spoke cutouts.
 */
function createGearGeometry(
  teeth: number,
  outerR: number,
  toothDepth: number,
  thickness: number,
  spokeCount = 5,
  hubR = 0.09
): THREE.ExtrudeGeometry {
  const rootR = outerR - toothDepth;
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.18;
    const a2 = a0 + step * 0.44;
    const a3 = a0 + step * 0.62;

    const p0x = Math.cos(a0) * rootR;
    const p0y = Math.sin(a0) * rootR;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    shape.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    shape.lineTo(Math.cos(a3) * rootR, Math.sin(a3) * rootR);
  }
  shape.closePath();

  const arborHole = new THREE.Path();
  arborHole.absarc(0, 0, 0.03, 0, Math.PI * 2, true);
  shape.holes.push(arborHole);

  const rimInnerR = rootR * 0.78;
  if (spokeCount > 0 && rimInnerR - hubR > 0.08) {
    const spokeStep = (Math.PI * 2) / spokeCount;
    const padAngle = 0.16;
    for (let s = 0; s < spokeCount; s++) {
      const startA = s * spokeStep + padAngle;
      const endA = (s + 1) * spokeStep - padAngle;
      if (endA <= startA) continue;
      const cutout = new THREE.Path();
      cutout.absarc(0, 0, rimInnerR, startA, endA, false);
      cutout.absarc(0, 0, hubR, endA, startA, true);
      cutout.closePath();
      shape.holes.push(cutout);
    }
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.005,
    bevelSegments: 1,
    curveSegments: 16,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -thickness / 2, 0);
  return geo;
}

/**
 * Generates a tapered dauphine watch hand extending along +X in the XZ plane.
 */
function createDauphineHandGeometry(
  length: number,
  tail: number,
  width: number,
  thickness: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(-tail, 0);
  shape.lineTo(0, width);
  shape.lineTo(length, 0);
  shape.lineTo(0, -width);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 1,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -thickness / 2, 0);
  return geo;
}

/**
 * Generates an Archimedes spiral hairspring tube in the XZ plane.
 */
function createHairspringGeometry(
  innerR: number,
  outerR: number,
  turns: number,
  tubeR: number
): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const steps = 44;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const angle = u * Math.PI * 2 * turns;
    const r = innerR + (outerR - innerR) * u;
    pts.push(new THREE.Vector3(Math.cos(angle) * r, 0, Math.sin(angle) * r));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 44, tubeR, 5, false);
}

/**
 * Generates an oscillating skeletonized automatic winding rotor (half-moon arc).
 */
function createRotorGeometry(
  innerR: number,
  outerR: number,
  thickness: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI, false);
  shape.absarc(0, 0, innerR, Math.PI, 0, true);
  shape.closePath();

  [
    [0.24, 1.32],
    [1.82, 2.9],
  ].forEach(([a0, a1]) => {
    const hole = new THREE.Path();
    hole.absarc(0, 0, outerR * 0.78, a0, a1, false);
    hole.absarc(0, 0, innerR * 1.45, a1, a0, true);
    hole.closePath();
    shape.holes.push(hole);
  });

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 1,
    curveSegments: 28,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -thickness / 2, 0);
  return geo;
}

/**
 * Procedural radial sunburst & guilloché chapter ring texture with crisp 12 / 6 typography.
 */
function createSunburstDialTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const cx = 256;
  const cy = 256;

  const grad = ctx.createRadialGradient(cx, cy, 120, cx, cy, 256);
  grad.addColorStop(0, "#122c52");
  grad.addColorStop(0.55, "#0b203d");
  grad.addColorStop(1, "#061428");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Fine radial sunburst rays
  ctx.save();
  ctx.translate(cx, cy);
  for (let i = 0; i < 180; i++) {
    ctx.rotate((Math.PI * 2) / 180);
    ctx.strokeStyle =
      i % 2 === 0 ? "rgba(147, 197, 253, 0.055)" : "rgba(4, 12, 24, 0.14)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(155, 0);
    ctx.lineTo(256, 0);
    ctx.stroke();
  }
  ctx.restore();

  // Concentric guilloché micro-rings
  for (let r = 178; r <= 246; r += 6) {
    ctx.strokeStyle = "rgba(229, 215, 188, 0.08)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Printed 12 & 6 numerals + horological micro-text
  ctx.fillStyle = "#faf7f0";
  ctx.font = "600 26px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("12", cx, 62);
  ctx.fillText("6", cx, 452);

  ctx.fillStyle = "#e0b96b";
  ctx.font = "600 10px monospace";
  ctx.fillText("CHRONOMÈTRE", cx, 88);
  ctx.fillText("TOURBILLON", cx, 424);

  const tx = new THREE.CanvasTexture(canvas);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

/**
 * Procedural Côtes de Genève (Geneva stripes) texture for mainplate & bridges.
 */
function createCotesDeGeneveTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#c8d2de";
  ctx.fillRect(0, 0, 256, 256);

  const stripeW = 24;
  for (let x = 0; x < 256; x += stripeW) {
    const g = ctx.createLinearGradient(x, 0, x + stripeW, 0);
    g.addColorStop(0, "#94a3b8");
    g.addColorStop(0.5, "#e2e8f0");
    g.addColorStop(1, "#94a3b8");
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, stripeW, 256);
  }

  const tx = new THREE.CanvasTexture(canvas);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

/**
 * Crisp ivory "09" date disc texture.
 */
function createDateTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#faf7f0";
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = "#0b1f3a";
  ctx.font = "700 62px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("09", 64, 66);

  const tx = new THREE.CanvasTexture(canvas);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

/**
 * Engraved exhibition caseback perimeter ring texture.
 */
function createCasebackRingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  const cx = 256;
  const cy = 256;

  ctx.fillStyle = "#cbd5e1";
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = "rgba(15, 33, 53, 0.35)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 224, 0, Math.PI * 2);
  ctx.stroke();

  const label = "CALIBRE EXP-01  •  32 JEWELS  •  SWISS TOURBILLON  •  ";
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = "#1e293b";
  ctx.font = "700 15px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (let i = 0; i < label.length; i++) {
    const a = (i / label.length) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    ctx.fillText(label[i], 0, -206);
    ctx.restore();
  }
  ctx.restore();

  const tx = new THREE.CanvasTexture(canvas);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

/**
 * Builds an exploded 3D Luxury Mechanical Tourbillon Chronograph Watch:
 * - stageIdx 0: Domed Sapphire Crystal, Bezel Screws & 24-Tick Tachymeter Bezel
 * - stageIdx 1: Sunburst Guilloché Dial, Sub-Dial, "09" Date Window & 4Hz Local-Time Hands
 * - stageIdx 2: Meshed Gear Train, Rotating Tourbillon Carriage, Spiral Hairspring & Gold Rotor
 * - stageIdx 3: CNC Titanium Case, Crown Guards, Pushers, Lugs, Strap End-Links & Exhibition Caseback
 */
export function buildMechanicalWatchScene(): WatchSceneHandles {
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

  // --- Studio Horology Specular Accent Lights ---
  const warmKeySpot = new THREE.PointLight(0xfff1d6, 2.2, 9);
  warmKeySpot.position.set(1.8, 2.6, 1.9);
  root.add(warmKeySpot);

  const coolRimSpot = new THREE.PointLight(0x93c5fd, 1.6, 9);
  coolRimSpot.position.set(-2.2, 1.4, -1.8);
  root.add(coolRimSpot);

  const underFillSpot = new THREE.PointLight(0xe5d7bc, 1.1, 7);
  underFillSpot.position.set(0.4, -2.0, 1.4);
  root.add(underFillSpot);

  // --- Procedural Horological Textures ---
  const sunburstTex = trackTex(createSunburstDialTexture());
  const geneveTex = trackTex(createCotesDeGeneveTexture());
  const dateTex = trackTex(createDateTexture());
  const casebackTex = trackTex(createCasebackRingTexture());

  // --- Shared Base Materials (cloned per stage below for independent focus-dimming) ---
  const steelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xdbe4ee,
      metalness: 0.86,
      roughness: 0.18,
    })
  );
  const geneveMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: geneveTex,
      metalness: 0.78,
      roughness: 0.24,
    })
  );
  const darkSteelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.82,
      roughness: 0.26,
    })
  );
  const bluedSteelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      metalness: 0.88,
      roughness: 0.16,
    })
  );
  const brassMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe0b96b,
      metalness: 0.88,
      roughness: 0.18,
    })
  );
  const roseGoldMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xd98a6c,
      metalness: 0.86,
      roughness: 0.2,
    })
  );
  const dialEnamelMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x091c36,
      metalness: 0.25,
      roughness: 0.38,
    })
  );
  const dialFaceMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: sunburstTex,
      metalness: 0.22,
      roughness: 0.34,
    })
  );
  const dateMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: dateTex,
      metalness: 0.08,
      roughness: 0.4,
    })
  );
  const casebackRingMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: casebackTex,
      metalness: 0.78,
      roughness: 0.24,
    })
  );
  const strapMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x16243b,
      metalness: 0.12,
      roughness: 0.72,
    })
  );
  const ivoryMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfaf7f0,
      emissive: 0xfaf7f0,
      emissiveIntensity: 0.08,
      metalness: 0.12,
      roughness: 0.32,
    })
  );
  const rubyMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe11d48,
      emissive: 0x9f1239,
      emissiveIntensity: 0.55,
      metalness: 0.2,
      roughness: 0.12,
    })
  );
  const crystalMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.2,
      roughness: 0.04,
      metalness: 0.08,
      reflectivity: 0.95,
      depthWrite: false,
      side: THREE.DoubleSide,
    })
  );
  const crystalRimMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.58,
    })
  );

  // ============================================================================
  // STAGE 0: Domed Sapphire Crystal & Precision Bezel Assembly (Top Layer)
  // ============================================================================
  const bezelGroup = new THREE.Group();

  const bezelOuterGeo = trackGeo(new THREE.TorusGeometry(0.99, 0.068, 16, 56));
  bezelOuterGeo.rotateX(Math.PI / 2);
  const bezelOuter = new THREE.Mesh(bezelOuterGeo, steelMat);
  registerHit(bezelOuter, 0);
  bezelGroup.add(bezelOuter);

  const bezelInnerGeo = trackGeo(new THREE.TorusGeometry(0.9, 0.024, 12, 56));
  bezelInnerGeo.rotateX(Math.PI / 2);
  const bezelInner = new THREE.Mesh(bezelInnerGeo, roseGoldMat);
  bezelInner.position.y = 0.026;
  registerHit(bezelInner, 0);
  bezelGroup.add(bezelInner);

  const screwGeo = trackGeo(new THREE.CylinderGeometry(0.026, 0.026, 0.028, 6));
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8 + Math.PI / 8;
    const screw = new THREE.Mesh(screwGeo, brassMat);
    screw.position.set(Math.sin(a) * 0.99, 0.064, Math.cos(a) * 0.99);
    registerHit(screw, 0);
    bezelGroup.add(screw);
  }

  const bezelTickGeo = trackGeo(new THREE.BoxGeometry(0.016, 0.014, 0.055));
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI * 2) / 24;
    const tick = new THREE.Mesh(
      bezelTickGeo,
      i % 2 === 0 ? ivoryMat : darkSteelMat
    );
    tick.position.set(Math.sin(a) * 0.94, 0.062, Math.cos(a) * 0.94);
    tick.rotation.y = a;
    bezelGroup.add(tick);
  }

  const domeProfile = [
    new THREE.Vector2(0.0, 0.088),
    new THREE.Vector2(0.32, 0.082),
    new THREE.Vector2(0.62, 0.068),
    new THREE.Vector2(0.84, 0.046),
    new THREE.Vector2(0.9, 0.032),
  ];
  const crystal = new THREE.Mesh(
    trackGeo(new THREE.LatheGeometry(domeProfile, 48)),
    crystalMat
  );
  registerHit(crystal, 0);
  bezelGroup.add(crystal);

  const crystalGlintGeo = trackGeo(new THREE.TorusGeometry(0.89, 0.008, 8, 56));
  crystalGlintGeo.rotateX(Math.PI / 2);
  const crystalGlint = new THREE.Mesh(crystalGlintGeo, crystalRimMat);
  crystalGlint.position.y = 0.038;
  bezelGroup.add(crystalGlint);

  root.add(bezelGroup);

  // ============================================================================
  // STAGE 1: Sunburst Guilloché Dial, Sub-Dial, Date Window & 4Hz Hands
  // ============================================================================
  const dialGroup = new THREE.Group();

  const chapterShape = new THREE.Shape();
  chapterShape.absarc(0, 0, 0.9, 0, Math.PI * 2, false);
  const chapterHole = new THREE.Path();
  chapterHole.absarc(0, 0, 0.63, 0, Math.PI * 2, true);
  chapterShape.holes.push(chapterHole);

  const chapterGeo = trackGeo(
    new THREE.ExtrudeGeometry(chapterShape, {
      depth: 0.036,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 1,
      curveSegments: 52,
    })
  );
  chapterGeo.rotateX(-Math.PI / 2);
  chapterGeo.translate(0, -0.018, 0);
  const chapterRing = new THREE.Mesh(chapterGeo, dialEnamelMat);
  registerHit(chapterRing, 1);
  dialGroup.add(chapterRing);

  // Sunburst Guilloché Top Chapter Face with crisp 12 / 6 typography
  const dialFaceGeo = trackGeo(new THREE.RingGeometry(0.632, 0.895, 64));
  const uvAttr = dialFaceGeo.attributes.uv as THREE.BufferAttribute;
  const posAttr = dialFaceGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < posAttr.count; i++) {
    const px = posAttr.getX(i);
    const py = posAttr.getY(i);
    uvAttr.setXY(i, px / 1.8 + 0.5, py / 1.8 + 0.5);
  }
  dialFaceGeo.rotateX(-Math.PI / 2);
  const dialFace = new THREE.Mesh(dialFaceGeo, dialFaceMat);
  dialFace.position.y = 0.024;
  registerHit(dialFace, 1);
  dialGroup.add(dialFace);

  const apertureRimGeo = trackGeo(new THREE.TorusGeometry(0.63, 0.014, 10, 52));
  apertureRimGeo.rotateX(Math.PI / 2);
  const apertureRim = new THREE.Mesh(apertureRimGeo, brassMat);
  apertureRim.position.y = 0.022;
  dialGroup.add(apertureRim);

  // Skeleton Y-Bridge supporting the central hand pinion
  [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].forEach((a) => {
    const strut = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.038, 0.016, 0.64)),
      darkSteelMat
    );
    strut.position.set(Math.sin(a) * 0.32, -0.005, Math.cos(a) * 0.32);
    strut.rotation.y = a;
    registerHit(strut, 1);
    dialGroup.add(strut);
  });

  // Applied Baton Hour Indices (skip 12 & 6 so printed numerals stay crisp) + 60-tick track
  const indexGeo = trackGeo(new THREE.BoxGeometry(0.028, 0.02, 0.1));
  const majorIndexGeo = trackGeo(new THREE.BoxGeometry(0.044, 0.022, 0.11));
  for (let i = 0; i < 12; i++) {
    if (i === 0 || i === 6) continue;
    const angle = (i * Math.PI * 2) / 12;
    const isCardinal = i % 3 === 0;
    const marker = new THREE.Mesh(
      isCardinal ? majorIndexGeo : indexGeo,
      isCardinal ? roseGoldMat : ivoryMat
    );
    marker.position.set(Math.sin(angle) * 0.77, 0.03, Math.cos(angle) * 0.77);
    marker.rotation.y = angle;
    registerHit(marker, 1);
    dialGroup.add(marker);
  }

  const minTickGeo = trackGeo(new THREE.BoxGeometry(0.009, 0.01, 0.042));
  for (let i = 0; i < 60; i++) {
    if (i % 5 === 0) continue;
    const angle = (i * Math.PI * 2) / 60;
    const tick = new THREE.Mesh(minTickGeo, ivoryMat);
    tick.position.set(Math.sin(angle) * 0.86, 0.028, Math.cos(angle) * 0.86);
    tick.rotation.y = angle;
    dialGroup.add(tick);
  }

  // Sub-Dial at 9 o'clock (-X)
  const subDialGroup = new THREE.Group();
  subDialGroup.position.set(-0.38, 0.018, 0);
  const subRingGeo = trackGeo(new THREE.TorusGeometry(0.18, 0.013, 10, 32));
  subRingGeo.rotateX(Math.PI / 2);
  subDialGroup.add(new THREE.Mesh(subRingGeo, brassMat));
  const subBack = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.17, 0.17, 0.012, 28)),
    dialEnamelMat
  );
  subBack.position.y = -0.004;
  registerHit(subBack, 1);
  subDialGroup.add(subBack);

  const subHandPivot = new THREE.Group();
  subHandPivot.position.y = 0.014;
  subHandPivot.add(
    new THREE.Mesh(
      trackGeo(createDauphineHandGeometry(0.14, 0.04, 0.014, 0.008)),
      roseGoldMat
    )
  );
  subDialGroup.add(subHandPivot);
  dialGroup.add(subDialGroup);

  // Framed "09" Date Aperture at 3 o'clock (+X)
  const dateFrame = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.15, 0.02, 0.12)),
    brassMat
  );
  dateFrame.position.set(0.48, 0.018, 0);
  registerHit(dateFrame, 1);
  dialGroup.add(dateFrame);

  const datePlate = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.115, 0.022, 0.09)),
    dateMat
  );
  datePlate.position.set(0.48, 0.02, 0);
  dialGroup.add(datePlate);

  // Central Hand Arbor & Local-Time 4Hz Sweeping Hands
  const centerCap = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.055, 0.065, 0.058, 20)),
    brassMat
  );
  centerCap.position.y = 0.044;
  registerHit(centerCap, 1);
  dialGroup.add(centerCap);

  const hourPivot = new THREE.Group();
  hourPivot.position.y = 0.04;
  const hourHand = new THREE.Mesh(
    trackGeo(createDauphineHandGeometry(0.46, 0.1, 0.038, 0.014)),
    ivoryMat
  );
  registerHit(hourHand, 1);
  hourPivot.add(hourHand);
  dialGroup.add(hourPivot);

  const minutePivot = new THREE.Group();
  minutePivot.position.y = 0.056;
  const minuteHand = new THREE.Mesh(
    trackGeo(createDauphineHandGeometry(0.68, 0.12, 0.03, 0.012)),
    brassMat
  );
  registerHit(minuteHand, 1);
  minutePivot.add(minuteHand);
  dialGroup.add(minutePivot);

  const secondPivot = new THREE.Group();
  secondPivot.position.y = 0.072;
  const secondHand = new THREE.Mesh(
    trackGeo(createDauphineHandGeometry(0.76, 0.18, 0.013, 0.008)),
    rubyMat
  );
  registerHit(secondHand, 1);
  secondPivot.add(secondHand);
  dialGroup.add(secondPivot);

  root.add(dialGroup);

  // ============================================================================
  // STAGE 2: Gear Train, Tourbillon Carriage, Spiral Hairspring & Rotor
  // ============================================================================
  const movementGroup = new THREE.Group();

  const barrelPivot = new THREE.Group();
  barrelPivot.position.set(-0.34, 0.01, -0.26);
  const barrelDrum = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.27, 0.27, 0.075, 28)),
    darkSteelMat
  );
  registerHit(barrelDrum, 2);
  barrelPivot.add(barrelDrum);

  const ratchetWheel = new THREE.Mesh(
    trackGeo(createGearGeometry(24, 0.3, 0.034, 0.024, 6, 0.08)),
    brassMat
  );
  ratchetWheel.position.y = 0.044;
  registerHit(ratchetWheel, 2);
  barrelPivot.add(ratchetWheel);
  movementGroup.add(barrelPivot);

  const centerWheelPivot = new THREE.Group();
  const centerWheel = new THREE.Mesh(
    trackGeo(createGearGeometry(28, 0.33, 0.034, 0.026, 5, 0.08)),
    roseGoldMat
  );
  registerHit(centerWheel, 2);
  centerWheelPivot.add(centerWheel);
  centerWheelPivot.add(
    new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.036, 0.036, 0.04, 16)),
      rubyMat
    )
  );
  movementGroup.add(centerWheelPivot);

  const thirdWheelPivot = new THREE.Group();
  thirdWheelPivot.position.set(0.45, 0.01, -0.18);
  const thirdWheel = new THREE.Mesh(
    trackGeo(createGearGeometry(18, 0.22, 0.03, 0.024, 4, 0.06)),
    brassMat
  );
  registerHit(thirdWheel, 2);
  thirdWheelPivot.add(thirdWheel);
  thirdWheelPivot.add(
    new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.036, 14)),
      rubyMat
    )
  );
  movementGroup.add(thirdWheelPivot);

  const fourthWheelPivot = new THREE.Group();
  fourthWheelPivot.position.set(0.42, 0.018, 0.26);
  const fourthWheel = new THREE.Mesh(
    trackGeo(createGearGeometry(16, 0.19, 0.03, 0.022, 4, 0.05)),
    steelMat
  );
  registerHit(fourthWheel, 2);
  fourthWheelPivot.add(fourthWheel);
  fourthWheelPivot.add(
    new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.028, 0.028, 0.034, 14)),
      rubyMat
    )
  );
  movementGroup.add(fourthWheelPivot);

  const escapeWheelPivot = new THREE.Group();
  escapeWheelPivot.position.set(0.16, 0.022, 0.44);
  const escapeWheel = new THREE.Mesh(
    trackGeo(createGearGeometry(14, 0.15, 0.032, 0.02, 3, 0.045)),
    brassMat
  );
  registerHit(escapeWheel, 2);
  escapeWheelPivot.add(escapeWheel);
  movementGroup.add(escapeWheelPivot);

  // Côtes de Genève Movement Bridge + Blued Screws
  const mainBridge = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.95, 0.02, 0.12)),
    geneveMat
  );
  mainBridge.position.set(0.04, 0.048, -0.2);
  mainBridge.rotation.y = 0.24;
  registerHit(mainBridge, 2);
  movementGroup.add(mainBridge);

  [
    [-0.36, 0.062, -0.1],
    [0.44, 0.062, -0.29],
    [0.42, 0.044, 0.26],
  ].forEach(([sx, sy, sz]) => {
    const bScrew = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.016, 12)),
      bluedSteelMat
    );
    bScrew.position.set(sx, sy, sz);
    movementGroup.add(bScrew);
  });

  // Rotating Tourbillon Carriage + Oscillating Balance Wheel + Spiral Hairspring
  const tourbillonBridge = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.54, 0.022, 0.072)),
    geneveMat
  );
  tourbillonBridge.position.set(-0.18, 0.072, 0.42);
  tourbillonBridge.rotation.y = -0.35;
  registerHit(tourbillonBridge, 2);
  movementGroup.add(tourbillonBridge);

  const tourbillonCagePivot = new THREE.Group();
  tourbillonCagePivot.position.set(-0.18, 0.014, 0.42);
  const cageRingGeo = trackGeo(new THREE.TorusGeometry(0.245, 0.012, 8, 32));
  cageRingGeo.rotateX(Math.PI / 2);
  const cageRing = new THREE.Mesh(cageRingGeo, steelMat);
  registerHit(cageRing, 2);
  tourbillonCagePivot.add(cageRing);

  for (let i = 0; i < 3; i++) {
    const arm = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.48, 0.009, 0.018)),
      steelMat
    );
    arm.rotation.y = (i * Math.PI) / 3;
    tourbillonCagePivot.add(arm);
  }

  const balancePivot = new THREE.Group();
  const balanceRimGeo = trackGeo(new THREE.TorusGeometry(0.19, 0.02, 10, 32));
  balanceRimGeo.rotateX(Math.PI / 2);
  const balanceRim = new THREE.Mesh(balanceRimGeo, brassMat);
  registerHit(balanceRim, 2);
  balancePivot.add(balanceRim);

  for (let i = 0; i < 3; i++) {
    const spoke = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.36, 0.008, 0.014)),
      brassMat
    );
    spoke.rotation.y = (i * Math.PI) / 3;
    balancePivot.add(spoke);
  }

  const hairspring = new THREE.Mesh(
    trackGeo(createHairspringGeometry(0.022, 0.12, 3.5, 0.005)),
    bluedSteelMat
  );
  hairspring.position.y = 0.022;
  balancePivot.add(hairspring);

  balancePivot.add(
    new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.044, 16)),
      rubyMat
    )
  );
  tourbillonCagePivot.add(balancePivot);
  movementGroup.add(tourbillonCagePivot);

  // Oscillating Rose-Gold Automatic Winding Rotor
  const rotorPivot = new THREE.Group();
  rotorPivot.position.set(0, -0.055, 0);
  const rotorWeb = new THREE.Mesh(
    trackGeo(createRotorGeometry(0.12, 0.72, 0.018)),
    roseGoldMat
  );
  registerHit(rotorWeb, 2);
  rotorPivot.add(rotorWeb);
  const rotorRimGeo = trackGeo(
    new THREE.TorusGeometry(0.72, 0.022, 8, 28, Math.PI)
  );
  rotorRimGeo.rotateX(Math.PI / 2);
  rotorPivot.add(new THREE.Mesh(rotorRimGeo, brassMat));
  movementGroup.add(rotorPivot);

  root.add(movementGroup);

  // ============================================================================
  // STAGE 3: CNC Case, Crown Guards, Pushers, Lugs & Exhibition Caseback
  // ============================================================================
  const caseGroup = new THREE.Group();

  const caseWall = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(1.03, 1.01, 0.25, 56, 1, true)),
    darkSteelMat
  );
  registerHit(caseWall, 3);
  caseGroup.add(caseWall);

  // Côtes de Genève Mainplate Ring
  const mainplate = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.95, 0.95, 0.045, 56)),
    geneveMat
  );
  mainplate.position.y = -0.02;
  registerHit(mainplate, 3);
  caseGroup.add(mainplate);

  const perlageRingGeo = trackGeo(new THREE.TorusGeometry(0.76, 0.016, 10, 56));
  perlageRingGeo.rotateX(Math.PI / 2);
  const perlageRing = new THREE.Mesh(perlageRingGeo, brassMat);
  perlageRing.position.y = 0.01;
  caseGroup.add(perlageRing);

  // Exhibition Caseback: Outer Bezel + Engraved Perimeter Ring + Rear Sapphire + 6 Screws
  const casebackGeo = trackGeo(new THREE.TorusGeometry(0.99, 0.04, 12, 56));
  casebackGeo.rotateX(Math.PI / 2);
  const caseback = new THREE.Mesh(casebackGeo, steelMat);
  caseback.position.y = -0.115;
  registerHit(caseback, 3);
  caseGroup.add(caseback);

  const backRingGeo = trackGeo(new THREE.RingGeometry(0.74, 0.97, 56));
  backRingGeo.rotateX(Math.PI / 2);
  const backRing = new THREE.Mesh(backRingGeo, casebackRingMat);
  backRing.position.y = -0.125;
  registerHit(backRing, 3);
  caseGroup.add(backRing);

  const backCrystalGeo = trackGeo(new THREE.CircleGeometry(0.74, 48));
  backCrystalGeo.rotateX(Math.PI / 2);
  const backCrystal = new THREE.Mesh(backCrystalGeo, crystalMat);
  backCrystal.position.y = -0.12;
  caseGroup.add(backCrystal);

  const backScrewGeo = trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.018, 6));
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI * 2) / 6;
    const bs = new THREE.Mesh(backScrewGeo, brassMat);
    bs.position.set(Math.sin(a) * 0.88, -0.128, Math.cos(a) * 0.88);
    caseGroup.add(bs);
  }

  // 4 Sculpted Watch Lugs
  const lugGeo = trackGeo(new THREE.BoxGeometry(0.16, 0.14, 0.36));
  [
    [-0.52, -0.02, -1.08, 0.16],
    [0.52, -0.02, -1.08, -0.16],
    [-0.52, -0.02, 1.08, -0.16],
    [0.52, -0.02, 1.08, 0.16],
  ].forEach(([lx, ly, lz, rotY]) => {
    const lug = new THREE.Mesh(lugGeo, steelMat);
    lug.position.set(lx, ly, lz);
    lug.rotation.y = rotY;
    lug.rotation.x = lz < 0 ? 0.14 : -0.14;
    registerHit(lug, 3);
    caseGroup.add(lug);
  });

  // Spring bars + Stitched Navy Leather Strap End-Links with Steel Center Links
  const springBarGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.92, 12));
  springBarGeo.rotateZ(Math.PI / 2);
  const strapGeo = trackGeo(new THREE.BoxGeometry(0.84, 0.085, 0.48));
  const endLinkGeo = trackGeo(new THREE.BoxGeometry(0.32, 0.1, 0.24));

  [-1, 1].forEach((dir) => {
    const bar = new THREE.Mesh(springBarGeo, brassMat);
    bar.position.set(0, -0.04, dir * 1.18);
    caseGroup.add(bar);

    const endLink = new THREE.Mesh(endLinkGeo, steelMat);
    endLink.position.set(0, -0.05, dir * 1.16);
    endLink.rotation.x = dir * -0.18;
    registerHit(endLink, 3);
    caseGroup.add(endLink);

    const strap = new THREE.Mesh(strapGeo, strapMat);
    strap.position.set(0, -0.12, dir * 1.42);
    strap.rotation.x = dir * -0.32;
    registerHit(strap, 3);
    caseGroup.add(strap);
  });

  // Sculpted Crown Guards flanking the 3 o'clock Crown
  const guardGeo = trackGeo(new THREE.BoxGeometry(0.14, 0.15, 0.055));
  [-0.145, 0.145].forEach((gz) => {
    const guard = new THREE.Mesh(guardGeo, steelMat);
    guard.position.set(1.04, 0, gz);
    guard.rotation.y = gz < 0 ? 0.24 : -0.24;
    registerHit(guard, 3);
    caseGroup.add(guard);
  });

  // Winding Crown & Stem at 3 o'clock (+X)
  const crownGroup = new THREE.Group();
  crownGroup.position.set(1.13, 0, 0);
  const stem = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 0.18, 14)),
    steelMat
  );
  stem.rotation.z = Math.PI / 2;
  stem.position.x = -0.06;
  crownGroup.add(stem);

  const crownBody = new THREE.Mesh(
    trackGeo(createGearGeometry(16, 0.11, 0.018, 0.12, 0, 0)),
    roseGoldMat
  );
  crownBody.rotation.z = Math.PI / 2;
  crownBody.position.x = 0.05;
  registerHit(crownBody, 3);
  crownGroup.add(crownBody);
  caseGroup.add(crownGroup);

  // Chronograph Pushers at 2 o'clock and 4 o'clock
  [-Math.PI / 6, Math.PI / 6].forEach((ang) => {
    const pusherGroup = new THREE.Group();
    pusherGroup.position.set(Math.cos(ang) * 1.09, 0, Math.sin(ang) * 1.09);
    pusherGroup.rotation.y = -ang;

    const pNeck = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 0.1, 14)),
      steelMat
    );
    pNeck.rotation.z = Math.PI / 2;
    pusherGroup.add(pNeck);

    const pCap = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.048, 0.048, 0.055, 16)),
      brassMat
    );
    pCap.rotation.z = Math.PI / 2;
    pCap.position.x = 0.055;
    registerHit(pCap, 3);
    pusherGroup.add(pCap);
    caseGroup.add(pusherGroup);
  });

  root.add(caseGroup);

  // ============================================================================
  // Per-Stage Cloned Material Registry for Independent Focus-Dimming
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
  const stageGroups = [bezelGroup, dialGroup, movementGroup, caseGroup];
  const stageMatEntries: StageMatEntry[][] = stageGroups.map((grp) => {
    const cloneMap = new Map<THREE.Material, THREE.Material>();
    const entries: StageMatEntry[] = [];
    grp.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      const origMat = obj.material as THREE.Material;
      if (origMat === crystalMat || origMat === crystalRimMat) return;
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
  // Subtle Exploded Vertical Alignment Guide Pins
  // ============================================================================
  const guidePinMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xe5d7bc,
      transparent: true,
      opacity: 0.28,
    })
  );
  const guidePins: THREE.Mesh[] = [];
  const guidePinGeo = trackGeo(new THREE.CylinderGeometry(0.005, 0.005, 1.56, 8));
  [
    [-0.99, -0.99],
    [0.99, -0.99],
    [-0.99, 0.99],
    [0.99, 0.99],
  ].forEach(([gx, gz]) => {
    const pin = new THREE.Mesh(guidePinGeo, guidePinMat);
    pin.position.set(gx * 0.72, 0.08, gz * 0.72);
    root.add(pin);
    guidePins.push(pin);
  });

  // ============================================================================
  // Animation, Real-Time 4Hz Kinematics & Focus-Dimming Loop
  // ============================================================================
  const update = (
    t: number,
    exploded: boolean,
    selectedIdx: number,
    hoveredIdx: number
  ) => {
    const targetBezelY =
      (exploded ? 0.88 : 0.14) +
      (selectedIdx === 0 ? 0.14 : hoveredIdx === 0 ? 0.06 : 0);
    const targetDialY =
      (exploded ? 0.34 : 0.05) +
      (selectedIdx === 1 ? 0.12 : hoveredIdx === 1 ? 0.05 : 0);
    const targetMoveY =
      (exploded ? -0.2 : -0.03) +
      (selectedIdx === 2 ? 0.1 : hoveredIdx === 2 ? 0.04 : 0);
    const targetCaseY =
      (exploded ? -0.76 : -0.1) +
      (selectedIdx === 3 ? -0.08 : hoveredIdx === 3 ? -0.04 : 0);

    bezelGroup.position.y += (targetBezelY - bezelGroup.position.y) * 0.1;
    dialGroup.position.y += (targetDialY - dialGroup.position.y) * 0.1;
    movementGroup.position.y += (targetMoveY - movementGroup.position.y) * 0.1;
    caseGroup.position.y += (targetCaseY - caseGroup.position.y) * 0.1;

    // Isolate-on-Focus: smoothly fade out all non-active layers to 0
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

    // Guide pins fade out when a single layer is isolated
    const targetPinOp = exploded && !hasFocus ? 0.28 : 0.0;
    guidePinMat.opacity += (targetPinOp - guidePinMat.opacity) * 0.14;
    guidePins.forEach((pin) => {
      pin.visible = guidePinMat.opacity > 0.015;
    });

    // Crystal fades out completely when another layer is focused
    const crystalFocus = selectedIdx === 0 || hoveredIdx === 0;
    const targetCrystalOp = crystalFocus
      ? 0.34
      : hasFocus
        ? 0.0
        : exploded
          ? 0.18
          : 0.2;
    crystalMat.opacity += (targetCrystalOp - crystalMat.opacity) * 0.16;
    crystalRimMat.opacity = crystalFocus ? 0.95 : hasFocus ? 0.0 : 0.48;

    // Real Local Time + Mechanical 4Hz (8 beats/sec) Stepper Sweep
    const now = new Date();
    const sec = now.getSeconds() + Math.floor((now.getMilliseconds() / 1000) * 8) / 8;
    const min = now.getMinutes() + sec / 60;
    const hr = (now.getHours() % 12) + min / 60;

    secondPivot.rotation.y = Math.PI / 2 - (sec / 60) * Math.PI * 2;
    minutePivot.rotation.y = Math.PI / 2 - (min / 60) * Math.PI * 2;
    hourPivot.rotation.y = Math.PI / 2 - (hr / 12) * Math.PI * 2;
    subHandPivot.rotation.y = Math.PI / 2 - (((sec * 2) % 60) / 60) * Math.PI * 2;

    // Meshed Gear Train Kinematics
    const omega = t * 0.55;
    centerWheelPivot.rotation.y = omega;
    barrelPivot.rotation.y = -omega * (28 / 24);
    thirdWheelPivot.rotation.y = -omega * (28 / 18);
    fourthWheelPivot.rotation.y = omega * (28 / 16);
    escapeWheelPivot.rotation.y = -omega * (28 / 14) * 1.4;

    // Rotating Tourbillon Carriage + Oscillating Balance Wheel
    tourbillonCagePivot.rotation.y = t * 0.38;
    balancePivot.rotation.y = Math.sin(t * 7.8) * 0.72;

    // Automatic Winding Rotor gentle swing
    rotorPivot.rotation.y = Math.sin(t * 0.65) * 0.75 + t * 0.12;

    // Subtle Crown rotation when Case stage is active
    crownGroup.rotation.x = selectedIdx === 3 ? t * 1.8 : t * 0.25;
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((tx) => tx.dispose());
  };

  return { root, hitMeshes, update, dispose };
}
