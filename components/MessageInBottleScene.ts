import * as THREE from "three";

export interface BottleSceneHandles {
  root: THREE.Group;
  hitMeshes: THREE.Mesh[];
  update: (t: number, exploded: boolean, selectedIdx: number, hoveredIdx: number) => void;
  dispose: () => void;
}

/**
 * Builds a refined "Message in a Bottle" 3D miniature maritime diorama:
 * - stageIdx 0: Blown-glass LatheGeometry bottle enclosure (upper/lower shells + brass collar + cork)
 * - stageIdx 1: Sculpted undulating ocean basin with wave crest shading
 * - stageIdx 2: Curved-hull sailing ship with billowing sails, bowsprit, rigging & rolled message scroll
 * - stageIdx 3: Striped coastal lighthouse with glowing lantern & sweeping golden beacon light
 */
export function buildMessageInBottleScene(): BottleSceneHandles {
  const root = new THREE.Group();
  const hitMeshes: THREE.Mesh[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Shared Tactile Materials
  const walnutMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x5a402e, roughness: 0.62, metalness: 0.12 })
  );
  const deckWoodMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xc8a882, roughness: 0.7, metalness: 0.04 })
  );
  const brassMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xd4ad62, roughness: 0.25, metalness: 0.78 })
  );
  const ivoryMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfaf7f0,
      roughness: 0.45,
      metalness: 0.04,
      side: THREE.DoubleSide,
    })
  );
  const rustMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc24d33,
      emissive: 0xc24d33,
      emissiveIntensity: 0.22,
      roughness: 0.36,
    })
  );
  const corkMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0xb38a60, roughness: 0.88, metalness: 0.02 })
  );
  const rockMat = trackMat(
    new THREE.MeshStandardMaterial({ color: 0x2b4d48, roughness: 0.8, metalness: 0.06 })
  );
  const glassMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xb8ebe7,
      transparent: true,
      opacity: 0.24,
      roughness: 0.06,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.9,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  const glassRimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xeaf8f7,
      transparent: true,
      opacity: 0.48,
      roughness: 0.15,
      metalness: 0.2,
    })
  );

  const registerHit = (mesh: THREE.Mesh, stageIdx: number) => {
    mesh.userData = { stageIdx };
    hitMeshes.push(mesh);
  };

  // --- Walnut & Brass Display Cradle ---
  const standGroup = new THREE.Group();
  standGroup.position.y = -0.84;
  const plinth = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(2.35, 0.09, 0.96)),
    walnutMat
  );
  standGroup.add(plinth);

  [-0.72, 0.52].forEach((xPos) => {
    const saddle = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.13, 0.22, 0.72)),
      walnutMat
    );
    saddle.position.set(xPos, 0.13, 0);
    standGroup.add(saddle);

    const brassBand = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.15, 0.035, 0.74)),
      brassMat
    );
    brassBand.position.set(xPos, 0.055, 0);
    standGroup.add(brassBand);
  });
  root.add(standGroup);

  // --- STAGE 0: Blown-Glass Bottle Enclosure (Cleanly Split Along Horizontal y=0 Seam) ---
  const bottleProfile: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -1.28),
    new THREE.Vector2(0.66, -1.28),
    new THREE.Vector2(0.78, -1.18),
    new THREE.Vector2(0.8, -0.35),
    new THREE.Vector2(0.8, 0.54),
    new THREE.Vector2(0.73, 0.76),
    new THREE.Vector2(0.48, 0.96),
    new THREE.Vector2(0.25, 1.14),
    new THREE.Vector2(0.24, 1.44),
    new THREE.Vector2(0.29, 1.49),
    new THREE.Vector2(0.23, 1.51),
  ];

  const glassTopGroup = new THREE.Group();
  const glassBottomGroup = new THREE.Group();
  const corkGroup = new THREE.Group();

  // LatheGeometry revolves around Y where phi=0 is +Z, phi=PI/2 is +X, phi=PI is -Z, phi=3*PI/2 is -X.
  // Rotating -PI/2 around Z maps +Y -> +X (neck) and +X -> -Y (downward), so y' = -r*sin(phi).
  // Therefore phi in [PI, 2*PI] has sin(phi) <= 0 -> y' >= 0 (UPPER shell)!
  // And phi in [0, PI] has sin(phi) >= 0 -> y' <= 0 (LOWER shell)!
  const topBottleGeo = trackGeo(
    new THREE.LatheGeometry(bottleProfile, 32, Math.PI, Math.PI)
  );
  topBottleGeo.rotateZ(-Math.PI / 2);
  const topBottle = new THREE.Mesh(topBottleGeo, glassMat);
  registerHit(topBottle, 0);
  glassTopGroup.add(topBottle);

  const botBottleGeo = trackGeo(
    new THREE.LatheGeometry(bottleProfile, 32, 0, Math.PI)
  );
  botBottleGeo.rotateZ(-Math.PI / 2);
  const botBottle = new THREE.Mesh(botBottleGeo, glassMat);
  registerHit(botBottle, 0);
  glassBottomGroup.add(botBottle);

  // Split Glass Lip Half-Rings + Split Brass Neck Collar Halves so top & bottom match seamlessly
  const topLipGeo = trackGeo(new THREE.TorusGeometry(0.265, 0.03, 12, 24, Math.PI));
  topLipGeo.rotateY(Math.PI / 2);
  const topLip = new THREE.Mesh(topLipGeo, glassRimMat);
  topLip.position.set(1.48, 0, 0);
  glassTopGroup.add(topLip);

  const botLipGeo = trackGeo(new THREE.TorusGeometry(0.265, 0.03, 12, 24, Math.PI));
  botLipGeo.rotateY(Math.PI / 2);
  botLipGeo.rotateX(Math.PI);
  const botLip = new THREE.Mesh(botLipGeo, glassRimMat);
  botLip.position.set(1.48, 0, 0);
  glassBottomGroup.add(botLip);

  const topCollarGeo = trackGeo(
    new THREE.CylinderGeometry(0.262, 0.262, 0.065, 20, 1, true, Math.PI, Math.PI)
  );
  topCollarGeo.rotateZ(-Math.PI / 2);
  const topCollar = new THREE.Mesh(topCollarGeo, brassMat);
  topCollar.position.set(1.2, 0, 0);
  glassTopGroup.add(topCollar);

  const botCollarGeo = trackGeo(
    new THREE.CylinderGeometry(0.262, 0.262, 0.065, 20, 1, true, 0, Math.PI)
  );
  botCollarGeo.rotateZ(-Math.PI / 2);
  const botCollar = new THREE.Mesh(botCollarGeo, brassMat);
  botCollar.position.set(1.2, 0, 0);
  glassBottomGroup.add(botCollar);

  // Natural Cork Stopper
  const corkGeo = trackGeo(new THREE.CylinderGeometry(0.19, 0.22, 0.34, 22));
  corkGeo.rotateZ(-Math.PI / 2);
  const cork = new THREE.Mesh(corkGeo, corkMat);
  cork.position.set(1.56, 0, 0);
  registerHit(cork, 0);
  corkGroup.add(cork);

  root.add(glassBottomGroup);
  root.add(glassTopGroup);
  root.add(corkGroup);

  // --- STAGE 1: Contoured Ocean Environment (Fits 100% Inside Bottle Curve) ---
  const oceanGroup = new THREE.Group();
  const oceanGeo = trackGeo(new THREE.PlaneGeometry(1.78, 1.18, 32, 18));
  oceanGeo.rotateX(-Math.PI / 2);

  // Taper Z-coordinates into a rounded capsule matching the bottle barrel interior
  const posInit = oceanGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < posInit.count; i++) {
    const px = posInit.getX(i); // [-0.89, +0.89]
    const pz = posInit.getZ(i); // [-0.59, +0.59]
    const nx = px / 0.89; // [-1, 1]
    const envelope = Math.sqrt(Math.max(0.08, 1 - Math.pow(nx, 4)));
    posInit.setZ(i, pz * envelope);
  }
  const baseOceanPositions = Float32Array.from(
    (oceanGeo.attributes.position as THREE.BufferAttribute).array
  );

  // Add vertex colors for depth shading (deep navy troughs -> sea-green wave crests)
  const colorArray = new Float32Array(oceanGeo.attributes.position.count * 3);
  oceanGeo.setAttribute("color", new THREE.BufferAttribute(colorArray, 3));

  const oceanMat = trackMat(
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.22,
      metalness: 0.16,
      transparent: true,
      opacity: 0.94,
      side: THREE.DoubleSide,
    })
  );
  const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
  oceanMesh.position.set(-0.34, -0.22, 0);
  registerHit(oceanMesh, 1);
  oceanGroup.add(oceanMesh);

  // Rounded dark water volume beneath surface (fits inside lower glass shell)
  const basinGeo = trackGeo(
    new THREE.CylinderGeometry(0.56, 0.56, 1.56, 20, 1, false, 0, Math.PI)
  );
  basinGeo.rotateZ(-Math.PI / 2);
  const basinMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0f2b48,
      transparent: true,
      opacity: 0.88,
      roughness: 0.35,
    })
  );
  const basin = new THREE.Mesh(basinGeo, basinMat);
  basin.position.set(-0.34, -0.22, 0);
  registerHit(basin, 1);
  oceanGroup.add(basin);

  // Tiny rolled parchment "Message" scroll floating near the front wave
  const scrollGroup = new THREE.Group();
  scrollGroup.position.set(0.32, -0.17, 0.24);
  scrollGroup.rotation.set(0.1, 0.45, Math.PI / 2);
  const scrollMesh = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.042, 0.042, 0.24, 14)),
    ivoryMat
  );
  registerHit(scrollMesh, 1);
  scrollGroup.add(scrollMesh);
  const ribbon = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.046, 0.046, 0.035, 14)),
    rustMat
  );
  scrollGroup.add(ribbon);
  oceanGroup.add(scrollGroup);

  root.add(oceanGroup);

  // --- STAGE 2: Sculpted Sailing Ship Assembly ---
  const shipGroup = new THREE.Group();
  shipGroup.position.set(0.16, -0.14, -0.02);

  // Sculpted Hull + Stern Cabin + Tapered Bow + Bowsprit
  const hullBody = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.64, 0.12, 0.24)),
    walnutMat
  );
  registerHit(hullBody, 2);
  shipGroup.add(hullBody);

  const keel = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.56, 0.06, 0.16)),
    walnutMat
  );
  keel.position.y = -0.07;
  shipGroup.add(keel);

  const bowConeGeo = trackGeo(new THREE.ConeGeometry(0.14, 0.26, 4));
  bowConeGeo.rotateY(Math.PI / 4);
  bowConeGeo.rotateZ(-Math.PI / 2);
  const bow = new THREE.Mesh(bowConeGeo, walnutMat);
  bow.position.set(0.44, 0.01, 0);
  registerHit(bow, 2);
  shipGroup.add(bow);

  // Bowsprit spar
  const bowspritGeo = trackGeo(new THREE.CylinderGeometry(0.01, 0.014, 0.28, 8));
  bowspritGeo.rotateZ(-1.28);
  const bowsprit = new THREE.Mesh(bowspritGeo, brassMat);
  bowsprit.position.set(0.56, 0.11, 0);
  shipGroup.add(bowsprit);

  // Raised Stern Quarterdeck & Cabin
  const deck = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.6, 0.025, 0.21)),
    deckWoodMat
  );
  deck.position.y = 0.07;
  registerHit(deck, 2);
  shipGroup.add(deck);

  const cabin = new THREE.Mesh(
    trackGeo(new THREE.BoxGeometry(0.18, 0.07, 0.18)),
    ivoryMat
  );
  cabin.position.set(-0.22, 0.11, 0);
  registerHit(cabin, 2);
  shipGroup.add(cabin);

  // Main Mast + Fore Mast + Curved Billowing Sails
  [
    { x: 0.05, h: 0.58, sailR: 0.18, sailH: 0.34, sailW: 0.28 },
    { x: -0.16, h: 0.44, sailR: 0.14, sailH: 0.25, sailW: 0.22 },
  ].forEach(({ x, h, sailR, sailH, sailW }, idx) => {
    const mast = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.013, 0.017, h, 10)),
      brassMat
    );
    mast.position.set(x, 0.07 + h / 2, 0);
    shipGroup.add(mast);

    // Curved billowing sail using partial cylinder shell
    const sailGeo = trackGeo(
      new THREE.CylinderGeometry(
        sailR,
        sailR,
        sailH,
        12,
        1,
        true,
        -Math.PI / 3,
        (2 * Math.PI) / 3
      )
    );
    sailGeo.rotateY(Math.PI / 2);
    const sail = new THREE.Mesh(sailGeo, ivoryMat);
    sail.scale.set(1, 1, sailW / (sailR * 1.6));
    sail.position.set(x - 0.08, 0.15 + h * 0.46, 0);
    registerHit(sail, 2);
    shipGroup.add(sail);

    // Yardarm spar
    const spar = new THREE.Mesh(
      trackGeo(new THREE.CylinderGeometry(0.008, 0.008, sailW * 1.05, 8)),
      brassMat
    );
    spar.rotation.x = Math.PI / 2;
    spar.position.set(x + 0.02, 0.15 + h * 0.46 + sailH / 2, 0);
    shipGroup.add(spar);

    if (idx === 0) {
      const pennant = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(0.12, 0.04, 0.012)),
        rustMat
      );
      pennant.position.set(x - 0.06, 0.07 + h - 0.02, 0);
      shipGroup.add(pennant);
    }
  });
  root.add(shipGroup);

  // --- STAGE 3: Lighthouse & Navigation System ---
  const lighthouseGroup = new THREE.Group();
  lighthouseGroup.position.set(-0.92, -0.2, -0.06);

  const rock = new THREE.Mesh(
    trackGeo(new THREE.DodecahedronGeometry(0.24, 1)),
    rockMat
  );
  rock.scale.set(1.25, 0.52, 1.05);
  rock.position.y = -0.04;
  registerHit(rock, 3);
  lighthouseGroup.add(rock);

  // Striped Tower (Ivory -> Rust -> Ivory -> Brass Gallery -> Lantern -> Dome)
  const seg1 = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.112, 0.138, 0.2, 20)),
    ivoryMat
  );
  seg1.position.y = 0.14;
  registerHit(seg1, 3);
  lighthouseGroup.add(seg1);

  const seg2 = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.094, 0.112, 0.2, 20)),
    rustMat
  );
  seg2.position.y = 0.34;
  registerHit(seg2, 3);
  lighthouseGroup.add(seg2);

  const seg3 = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.076, 0.094, 0.16, 20)),
    ivoryMat
  );
  seg3.position.y = 0.52;
  registerHit(seg3, 3);
  lighthouseGroup.add(seg3);

  const gallery = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.108, 0.108, 0.025, 20)),
    brassMat
  );
  gallery.position.y = 0.61;
  lighthouseGroup.add(gallery);

  const railing = new THREE.Mesh(
    trackGeo(new THREE.TorusGeometry(0.102, 0.008, 8, 22)),
    brassMat
  );
  railing.rotation.x = Math.PI / 2;
  railing.position.y = 0.645;
  lighthouseGroup.add(railing);

  const lanternMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffe49e,
      emissive: 0xf6c453,
      emissiveIntensity: 1.6,
      roughness: 0.18,
    })
  );
  const lantern = new THREE.Mesh(
    trackGeo(new THREE.CylinderGeometry(0.06, 0.06, 0.09, 16)),
    lanternMat
  );
  lantern.position.y = 0.67;
  registerHit(lantern, 3);
  lighthouseGroup.add(lantern);

  const dome = new THREE.Mesh(
    trackGeo(new THREE.ConeGeometry(0.086, 0.095, 18)),
    rustMat
  );
  dome.position.y = 0.75;
  lighthouseGroup.add(dome);

  // Rotating Navigation Light Beam + Real PointLight Illumination
  const beamPivot = new THREE.Group();
  beamPivot.position.y = 0.67;
  const beamMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0xf6d365,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  const beamGeo = trackGeo(new THREE.ConeGeometry(0.24, 1.25, 20, 1, true));
  beamGeo.rotateZ(Math.PI / 2);
  const beam = new THREE.Mesh(beamGeo, beamMat);
  beam.position.x = 0.64;
  beamPivot.add(beam);

  const beaconLight = new THREE.PointLight(0xf6d365, 1.4, 3.2);
  beaconLight.position.set(0.35, 0, 0);
  beamPivot.add(beaconLight);

  lighthouseGroup.add(beamPivot);
  root.add(lighthouseGroup);

  const lowColor = new THREE.Color(0x10325b);
  const highColor = new THREE.Color(0x2b8278);
  const tmpColor = new THREE.Color();

  const update = (
    t: number,
    exploded: boolean,
    selectedIdx: number,
    hoveredIdx: number
  ) => {
    const topTargetY = exploded ? 0.72 : 0;
    const botTargetY = exploded ? -0.2 : 0;
    const corkTargetX = exploded ? 0.48 : 0;

    glassTopGroup.position.y += (topTargetY - glassTopGroup.position.y) * 0.1;
    glassBottomGroup.position.y += (botTargetY - glassBottomGroup.position.y) * 0.1;
    corkGroup.position.x += (corkTargetX - corkGroup.position.x) * 0.1;

    const glassFocus = selectedIdx === 0 || hoveredIdx === 0;
    glassMat.opacity += ((glassFocus ? 0.36 : exploded ? 0.18 : 0.25) - glassMat.opacity) * 0.1;
    glassRimMat.opacity = glassFocus ? 0.85 : 0.48;

    // Undulating Ocean Waves + Crest Coloring
    const posAttr = oceanGeo.attributes.position as THREE.BufferAttribute;
    const colAttr = oceanGeo.attributes.color as THREE.BufferAttribute;
    for (let i = 0; i < posAttr.count; i++) {
      const bx = baseOceanPositions[i * 3];
      const bz = baseOceanPositions[i * 3 + 2];
      const wave =
        Math.sin(bx * 4.4 + t * 2.4) * 0.028 +
        Math.cos(bz * 5.2 - t * 1.9) * 0.018;
      posAttr.setY(i, wave);

      const mix = THREE.MathUtils.clamp((wave + 0.045) / 0.09, 0, 1);
      tmpColor.copy(lowColor).lerp(highColor, mix);
      colAttr.setXYZ(i, tmpColor.r, tmpColor.g, tmpColor.b);
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
    oceanGeo.computeVertexNormals();

    const oceanTargetY = (exploded ? 0.04 : 0) + (selectedIdx === 1 ? 0.08 : 0);
    oceanGroup.position.y += (oceanTargetY - oceanGroup.position.y) * 0.1;
    scrollGroup.position.y = -0.17 + Math.sin(t * 2.2 + 0.9) * 0.018;
    scrollGroup.rotation.z = Math.PI / 2 + Math.cos(t * 1.8) * 0.06;

    // Ship Bobbing & Rolling on Waves
    const shipTargetY =
      -0.13 +
      Math.sin(t * 2.4) * 0.026 +
      (exploded ? 0.24 : 0) +
      (selectedIdx === 2 ? 0.12 : 0);
    shipGroup.position.y += (shipTargetY - shipGroup.position.y) * 0.1;
    shipGroup.rotation.z = Math.sin(t * 1.9) * 0.06;
    shipGroup.rotation.x = Math.cos(t * 1.5) * 0.04;

    // Lighthouse Lift & Sweeping Beacon Light
    const lhTargetY =
      -0.2 + (exploded ? 0.2 : 0) + (selectedIdx === 3 ? 0.12 : 0);
    lighthouseGroup.position.y += (lhTargetY - lighthouseGroup.position.y) * 0.1;
    beamPivot.rotation.y = t * 1.1;
    beamMat.opacity = selectedIdx === 3 ? 0.36 : 0.22;
    beaconLight.intensity = selectedIdx === 3 ? 2.2 : 1.3;
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
  };

  return { root, hitMeshes, update, dispose };
}
