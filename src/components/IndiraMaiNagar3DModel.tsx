"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Play,
  Pause,
  Compass,
  Box,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface CameraPreset {
  id: string;
  label: string;
  description: string;
  position: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: "overview",
    label: "Full Township",
    description:
      "30m R.P. Road, 24m & 15m approach roads, 99+ plots & amenity zones",
    position: [26, 20, 28],
    target: [0, 0, 0],
  },
  {
    id: "gate",
    label: "Welcome Gate",
    description:
      "Grand entrance arch with Indira Mai Nagar signage & avenue palms",
    position: [21, 5.5, 11],
    target: [12, 1.8, 3.5],
  },
  {
    id: "temple",
    label: "Temple & Plaza",
    description:
      "Shikhara temple, circular amphitheater, pergola walk & lotus fountain",
    position: [4, 9.5, -2],
    target: [-4, 1.2, -9.5],
  },
  {
    id: "sports",
    label: "Sports & Open Gym",
    description:
      "Mini football turf, kids play park, open-air gym & flag podium",
    position: [-14, 10, 16],
    target: [-6, 0.5, 7],
  },
  {
    id: "clubhouse",
    label: "Solar Clubhouse",
    description:
      "Solar-powered site office, shaded sit-out veranda & visitor parking",
    position: [15, 6.5, -2],
    target: [6.5, 1.0, -7.5],
  },
];

function createWelcomeSignTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#c89660";
    ctx.fillRect(0, 0, 1024, 192);

    ctx.fillStyle = "#f9f6f0";
    ctx.fillRect(300, 16, 424, 160);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 44px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("WELCOME", 150, 96);
    ctx.fillText("WELCOME", 874, 96);

    // House icon
    ctx.fillStyle = "#9b1c1c";
    ctx.beginPath();
    ctx.moveTo(355, 66);
    ctx.lineTo(395, 36);
    ctx.lineTo(435, 66);
    ctx.lineTo(435, 150);
    ctx.lineTo(355, 150);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#f9f6f0";
    ctx.fillRect(374, 86, 17, 22);
    ctx.fillRect(399, 86, 17, 22);
    ctx.fillRect(374, 114, 17, 22);
    ctx.fillRect(399, 114, 17, 22);

    ctx.fillStyle = "#9b1c1c";
    ctx.font = "bold 44px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("इंदिरा माई नगर", 450, 74);
    ctx.font = "bold 24px Poppins, sans-serif";
    ctx.fillText("INDIRA MAI NAGAR", 454, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPlotGridTexture(
  cols: number,
  rows: number,
  startNum: number
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#4d9139";
    ctx.fillRect(0, 0, 512, 512);

    ctx.strokeStyle = "#eef6ea";
    ctx.lineWidth = 5;
    ctx.strokeRect(3, 3, 506, 506);

    const cw = 512 / cols;
    const rh = 512 / rows;
    ctx.font = "bold 28px Poppins, sans-serif";
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    let num = startNum;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cw;
        const y = r * rh;
        ctx.strokeRect(x, y, cw, rh);
        ctx.fillText(String(num++), x + cw / 2, y + rh / 2);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function IndiraMaiNagar3DModel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const [activePreset, setActivePreset] = useState<string>("overview");
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [webglError, setWebglError] = useState<boolean>(false);

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const targetAnimRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
  }>({
    pos: new THREE.Vector3(...CAMERA_PRESETS[0].position),
    target: new THREE.Vector3(...CAMERA_PRESETS[0].target),
    active: false,
  });
  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  const sceneRefs = useRef<{
    scene?: THREE.Scene;
    hemi?: THREE.HemisphereLight;
    sun?: THREE.DirectionalLight;
    lampMats: THREE.MeshStandardMaterial[];
    warmGlowMats: THREE.MeshStandardMaterial[];
    lampLights: THREE.PointLight[];
  }>({
    lampMats: [],
    warmGlowMats: [],
    lampLights: [],
  });

  // Update 3D atmosphere whenever Day/Night theme changes
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs.scene || !refs.hemi || !refs.sun) return;
    const isNight = theme === "night";

    refs.scene.background = new THREE.Color(isNight ? "#090f1d" : "#cfe6fa");
    refs.scene.fog = new THREE.Fog(
      isNight ? "#090f1d" : "#cfe6fa",
      46,
      105
    );

    refs.hemi.intensity = isNight ? 0.55 : 1.05;
    refs.hemi.color.set(isNight ? "#6d8ec4" : "#ffffff");
    refs.hemi.groundColor.set(isNight ? "#121824" : "#446238");

    refs.sun.intensity = isNight ? 0.75 : 2.1;
    refs.sun.color.set(isNight ? "#9ab8f5" : "#fff7e6");

    refs.lampMats.forEach((m) => {
      m.emissiveIntensity = isNight ? 2.6 : 0.2;
    });
    refs.warmGlowMats.forEach((m) => {
      m.emissiveIntensity = isNight ? 1.8 : 0.15;
    });
    refs.lampLights.forEach((l) => {
      l.intensity = isNight ? 2.6 : 0.0;
    });
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 480;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const isInitialNight = themeRef.current === "night";
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isInitialNight ? "#090f1d" : "#cfe6fa");
    scene.fog = new THREE.Fog(
      isInitialNight ? "#090f1d" : "#cfe6fa",
      46,
      105
    );

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.2, 200);
    camera.position.set(...CAMERA_PRESETS[0].position);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.minDistance = 8;
    controls.maxDistance = 58;
    controls.autoRotate = autoRotateRef.current;
    controls.autoRotateSpeed = 0.65;
    controls.target.set(...CAMERA_PRESETS[0].target);
    controlsRef.current = controls;

    // Lighting
    const hemi = new THREE.HemisphereLight(
      isInitialNight ? "#6d8ec4" : "#ffffff",
      isInitialNight ? "#121824" : "#446238",
      isInitialNight ? 0.55 : 1.05
    );
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(
      isInitialNight ? "#9ab8f5" : "#fff7e6",
      isInitialNight ? 0.75 : 2.1
    );
    sun.position.set(24, 34, 22);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    sun.shadow.camera.near = 5;
    sun.shadow.camera.far = 95;
    sun.shadow.camera.left = -30;
    sun.shadow.camera.right = 30;
    sun.shadow.camera.top = 24;
    sun.shadow.camera.bottom = -24;
    scene.add(sun);

    const lampMats: THREE.MeshStandardMaterial[] = [];
    const warmGlowMats: THREE.MeshStandardMaterial[] = [];
    const lampLights: THREE.PointLight[] = [];

    sceneRefs.current = {
      scene,
      hemi,
      sun,
      lampMats,
      warmGlowMats,
      lampLights,
    };

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // 1. Museum Architectural Plinth + Ground
    const plinth = new THREE.Mesh(
      track(new THREE.BoxGeometry(48, 1.4, 36)),
      track(
        new THREE.MeshStandardMaterial({
          color: "#1a202c",
          roughness: 0.75,
        })
      )
    );
    plinth.position.y = -0.72;
    plinth.receiveShadow = true;
    scene.add(plinth);

    const goldRim = new THREE.Mesh(
      track(new THREE.BoxGeometry(48.3, 0.16, 36.3)),
      track(
        new THREE.MeshStandardMaterial({
          color: "#b19777",
          metalness: 0.5,
          roughness: 0.35,
        })
      )
    );
    goldRim.position.y = -0.1;
    scene.add(goldRim);

    const ground = new THREE.Mesh(
      track(new THREE.BoxGeometry(46.6, 0.12, 34.6)),
      track(
        new THREE.MeshStandardMaterial({
          color: "#365f2e",
          roughness: 0.9,
        })
      )
    );
    ground.position.y = 0.02;
    ground.receiveShadow = true;
    scene.add(ground);

    // 2. Road Network (24m East, 15m South Shiv Road, 30m Central RP Road, 9m internal)
    const roadMat = track(
      new THREE.MeshStandardMaterial({ color: "#2d323b", roughness: 0.85 })
    );
    const curbMat = track(
      new THREE.MeshStandardMaterial({ color: "#5f4331", roughness: 0.9 })
    );
    const lineMat = track(
      new THREE.MeshStandardMaterial({ color: "#e8ecf2", roughness: 0.6 })
    );

    const addRoad = (
      x: number,
      z: number,
      w: number,
      d: number,
      rotY = 0,
      dashed = true
    ) => {
      const grp = new THREE.Group();
      grp.position.set(x, 0.09, z);
      grp.rotation.y = rotY;

      const curb = new THREE.Mesh(
        track(new THREE.BoxGeometry(w + 0.4, 0.04, d + 0.4)),
        curbMat
      );
      curb.receiveShadow = true;
      grp.add(curb);

      const asphalt = new THREE.Mesh(
        track(new THREE.BoxGeometry(w, 0.06, d)),
        roadMat
      );
      asphalt.position.y = 0.01;
      asphalt.receiveShadow = true;
      grp.add(asphalt);

      if (dashed) {
        const alongX = w > d;
        const length = alongX ? w : d;
        const count = Math.floor(length / 1.8);
        for (let i = 0; i < count; i++) {
          const offset = -length / 2 + 0.9 + i * 1.8;
          const dash = new THREE.Mesh(
            track(
              new THREE.BoxGeometry(
                alongX ? 0.9 : 0.1,
                0.07,
                alongX ? 0.1 : 0.9
              )
            ),
            lineMat
          );
          dash.position.set(alongX ? offset : 0, 0.02, alongX ? 0 : offset);
          grp.add(dash);
        }
      }
      scene.add(grp);
    };

    // 24m Main Road (East edge)
    addRoad(20.6, 0, 4.2, 34);
    // 15m Shiv Road (South edge)
    addRoad(-1, 15.1, 42, 3.2);
    // 30m R.P. Road (Central spine East-West)
    addRoad(-0.8, 2.2, 39, 3.2);
    // Internal 9m North-South avenues
    addRoad(-11.5, -5.5, 1.8, 17);
    addRoad(-1.2, -5.5, 1.8, 17);
    addRoad(11.0, -5.5, 1.8, 17);
    addRoad(-12.5, 8.6, 1.6, 11.5);
    addRoad(0.2, 8.6, 1.6, 11.5);
    addRoad(10.8, 8.6, 1.6, 11.5);
    // Upper East-West connector
    addRoad(-1, -12.6, 38, 1.5);

    // 3. Plot Blocks (Green Lawns + Crisp White Plot Numbers)
    const addPlotBlock = (
      x: number,
      z: number,
      w: number,
      d: number,
      cols: number,
      rows: number,
      startNum: number
    ) => {
      const tex = track(createPlotGridTexture(cols, rows, startNum));
      const mesh = new THREE.Mesh(
        track(new THREE.BoxGeometry(w, 0.14, d)),
        track(
          new THREE.MeshStandardMaterial({
            map: tex,
            roughness: 0.8,
          })
        )
      );
      mesh.position.set(x, 0.1, z);
      mesh.receiveShadow = true;
      scene.add(mesh);
    };

    // North-West & North-Central Plots
    addPlotBlock(-17.4, -6.2, 7.2, 10.6, 2, 5, 1);
    addPlotBlock(4.8, -6.2, 6.2, 10.6, 2, 5, 45);
    addPlotBlock(15.2, -6.2, 5.4, 10.6, 1, 8, 75);
    // South-West & South-East Plots
    addPlotBlock(-18.2, 8.8, 6.4, 8.6, 2, 4, 5);
    addPlotBlock(5.5, 8.8, 6.6, 8.6, 2, 5, 24);
    addPlotBlock(14.8, 8.8, 5.6, 8.6, 2, 3, 32);

    // 4. Grand Entrance Welcome Arch (connecting 24m road into 30m central boulevard)
    const gateGroup = new THREE.Group();
    gateGroup.position.set(17.2, 0, 2.2);
    gateGroup.rotation.y = Math.PI / 2;

    const pillarGeo = track(new THREE.BoxGeometry(0.45, 2.7, 0.45));
    const whiteMat = track(
      new THREE.MeshStandardMaterial({ color: "#f5f5f5", roughness: 0.4 })
    );
    const leftPillar = new THREE.Mesh(pillarGeo, whiteMat);
    leftPillar.position.set(-2.3, 1.35, 0);
    leftPillar.castShadow = true;
    gateGroup.add(leftPillar);

    const rightPillar = new THREE.Mesh(pillarGeo, whiteMat);
    rightPillar.position.set(2.3, 1.35, 0);
    rightPillar.castShadow = true;
    gateGroup.add(rightPillar);

    const signTex = track(createWelcomeSignTexture());
    const signBoard = new THREE.Mesh(
      track(new THREE.BoxGeometry(5.2, 1.05, 0.28)),
      track(
        new THREE.MeshStandardMaterial({
          map: signTex,
          roughness: 0.45,
        })
      )
    );
    signBoard.position.set(0, 2.45, 0);
    signBoard.castShadow = true;
    gateGroup.add(signBoard);

    // Zebra crossing stripes under gate
    for (let i = -2; i <= 2; i++) {
      const stripe = new THREE.Mesh(
        track(new THREE.BoxGeometry(0.45, 0.03, 1.3)),
        lineMat
      );
      stripe.position.set(i * 0.85, 0.14, 0.6);
      gateGroup.add(stripe);
    }
    scene.add(gateGroup);

    // 5. Temple, Pergola & Circular Amphitheater + Lotus Fountain (North-Center)
    const plazaGroup = new THREE.Group();
    plazaGroup.position.set(-6.3, 0.12, -6.5);

    const plazaBase = new THREE.Mesh(
      track(new THREE.BoxGeometry(7.2, 0.1, 11.4)),
      track(new THREE.MeshStandardMaterial({ color: "#528a41", roughness: 0.9 }))
    );
    plazaBase.receiveShadow = true;
    plazaGroup.add(plazaBase);

    const stoneMat = track(
      new THREE.MeshStandardMaterial({ color: "#ded6c8", roughness: 0.7 })
    );
    const terracottaMat = track(
      new THREE.MeshStandardMaterial({ color: "#cf8f57", roughness: 0.65 })
    );
    const goldMat = track(
      new THREE.MeshStandardMaterial({
        color: "#e6b85c",
        metalness: 0.7,
        roughness: 0.25,
      })
    );

    // Shikhara Temple (at North end of plaza)
    const templeBase = new THREE.Mesh(
      track(new THREE.BoxGeometry(3.4, 0.28, 3.0)),
      terracottaMat
    );
    templeBase.position.set(0, 0.16, -3.9);
    templeBase.castShadow = true;
    plazaGroup.add(templeBase);

    const templeDeck = new THREE.Mesh(
      track(new THREE.BoxGeometry(3.1, 1.0, 2.7)),
      terracottaMat
    );
    templeDeck.position.set(0, 0.8, -3.9);
    templeDeck.castShadow = true;
    plazaGroup.add(templeDeck);

    const templeGlowMat = track(
      new THREE.MeshStandardMaterial({
        color: "#ffdd99",
        emissive: "#ffb347",
        emissiveIntensity: isInitialNight ? 1.8 : 0.15,
      })
    );
    warmGlowMats.push(templeGlowMat);

    const templeSanctum = new THREE.Mesh(
      track(new THREE.BoxGeometry(1.4, 0.8, 1.4)),
      templeGlowMat
    );
    templeSanctum.position.set(0, 0.7, -3.9);
    plazaGroup.add(templeSanctum);

    const shikhara = new THREE.Mesh(
      track(new THREE.ConeGeometry(1.15, 2.3, 4)),
      terracottaMat
    );
    shikhara.position.set(0, 2.45, -3.9);
    shikhara.rotation.y = Math.PI / 4;
    shikhara.castShadow = true;
    plazaGroup.add(shikhara);

    const kalash = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.16, 12, 12)),
      goldMat
    );
    kalash.position.set(0, 3.65, -3.9);
    plazaGroup.add(kalash);

    // Circular Stepped Amphitheater
    [2.1, 1.7, 1.3].forEach((r, idx) => {
      const tier = new THREE.Mesh(
        track(new THREE.CylinderGeometry(r, r + 0.1, 0.16, 28)),
        idx === 2 ? stoneMat : terracottaMat
      );
      tier.position.set(0, 0.12 + idx * 0.1, 0.3);
      tier.receiveShadow = true;
      tier.castShadow = true;
      plazaGroup.add(tier);
    });

    // Lotus Fountain Plaza (South end of plaza)
    const lotusPad = new THREE.Mesh(
      track(new THREE.CylinderGeometry(1.9, 1.9, 0.1, 24)),
      stoneMat
    );
    lotusPad.position.set(0, 0.1, 3.8);
    plazaGroup.add(lotusPad);

    const waterMat = track(
      new THREE.MeshStandardMaterial({
        color: "#38bdf8",
        emissive: "#0ea5e9",
        emissiveIntensity: isInitialNight ? 1.4 : 0.25,
        roughness: 0.2,
        metalness: 0.3,
      })
    );
    warmGlowMats.push(waterMat);

    const lotusWater = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.85, 0.95, 0.18, 16)),
      waterMat
    );
    lotusWater.position.set(0, 0.2, 3.8);
    plazaGroup.add(lotusWater);

    scene.add(plazaGroup);

    // 6. Solar-Powered Clubhouse / Site Office (East Amenity Plot)
    const clubGroup = new THREE.Group();
    clubGroup.position.set(8.6, 0.12, -8.5);

    const clubLawn = new THREE.Mesh(
      track(new THREE.BoxGeometry(5.6, 0.1, 4.6)),
      track(new THREE.MeshStandardMaterial({ color: "#4d9139", roughness: 0.9 }))
    );
    clubGroup.add(clubLawn);

    const officeBody = new THREE.Mesh(
      track(new THREE.BoxGeometry(2.8, 1.35, 2.0)),
      terracottaMat
    );
    officeBody.position.set(0.7, 0.72, -0.5);
    officeBody.castShadow = true;
    clubGroup.add(officeBody);

    // Glowing Windows
    const winMesh = new THREE.Mesh(
      track(new THREE.BoxGeometry(2.86, 0.55, 1.2)),
      templeGlowMat
    );
    winMesh.position.set(0.7, 0.78, -0.5);
    clubGroup.add(winMesh);

    // Pitched Roof + Metallic Blue Solar Panels
    const roof = new THREE.Mesh(
      track(new THREE.BoxGeometry(3.2, 0.14, 2.4)),
      stoneMat
    );
    roof.position.set(0.7, 1.5, -0.5);
    roof.rotation.x = 0.18;
    roof.castShadow = true;
    clubGroup.add(roof);

    const solarMat = track(
      new THREE.MeshStandardMaterial({
        color: "#1e3a8a",
        metalness: 0.75,
        roughness: 0.2,
      })
    );
    const solarArray = new THREE.Mesh(
      track(new THREE.BoxGeometry(2.5, 0.08, 1.4)),
      solarMat
    );
    solarArray.position.set(0.7, 1.62, -0.52);
    solarArray.rotation.x = 0.18;
    clubGroup.add(solarArray);

    // Shaded Veranda
    const veranda = new THREE.Mesh(
      track(new THREE.BoxGeometry(2.1, 0.08, 2.2)),
      whiteMat
    );
    veranda.position.set(-1.3, 1.2, -0.5);
    clubGroup.add(veranda);

    // Parking Bays with Miniature Cars
    const parkingBay = new THREE.Mesh(
      track(new THREE.BoxGeometry(2.4, 0.08, 1.3)),
      stoneMat
    );
    parkingBay.position.set(-1.1, 0.08, 1.4);
    clubGroup.add(parkingBay);

    ["#3b82f6", "#ef4444", "#64748b"].forEach((col, i) => {
      const car = new THREE.Mesh(
        track(new THREE.BoxGeometry(0.45, 0.26, 0.8)),
        track(new THREE.MeshStandardMaterial({ color: col, roughness: 0.4 }))
      );
      car.position.set(-1.7 + i * 0.65, 0.22, 1.4);
      car.castShadow = true;
      clubGroup.add(car);
    });

    scene.add(clubGroup);

    // 7. Sports Park, Mini Football Turf & Kids Zone (South-Center)
    const sportsGroup = new THREE.Group();
    sportsGroup.position.set(-5.8, 0.12, 8.8);

    const parkLawn = new THREE.Mesh(
      track(new THREE.BoxGeometry(9.6, 0.1, 8.2)),
      track(new THREE.MeshStandardMaterial({ color: "#4e963a", roughness: 0.85 }))
    );
    parkLawn.receiveShadow = true;
    sportsGroup.add(parkLawn);

    // Mini Football Turf
    const turf = new THREE.Mesh(
      track(new THREE.BoxGeometry(4.4, 0.05, 5.8)),
      track(new THREE.MeshStandardMaterial({ color: "#3d8c31", roughness: 0.7 }))
    );
    turf.position.set(2.1, 0.07, 0);
    sportsGroup.add(turf);

    const pitchBorder = new THREE.Mesh(
      track(new THREE.BoxGeometry(4.0, 0.06, 5.4)),
      track(
        new THREE.MeshStandardMaterial({
          color: "#ffffff",
          wireframe: true,
        })
      )
    );
    pitchBorder.position.set(2.1, 0.08, 0);
    sportsGroup.add(pitchBorder);

    // Goalposts
    [-2.5, 2.5].forEach((gz) => {
      const goal = new THREE.Mesh(
        track(new THREE.BoxGeometry(1.3, 0.5, 0.3)),
        whiteMat
      );
      goal.position.set(2.1, 0.3, gz);
      sportsGroup.add(goal);
    });

    // Kids Play Area + Orange Open Gym Pad
    const gymPad = new THREE.Mesh(
      track(new THREE.BoxGeometry(3.4, 0.08, 3.4)),
      track(new THREE.MeshStandardMaterial({ color: "#e07a3f", roughness: 0.75 }))
    );
    gymPad.position.set(-2.4, 0.08, 1.4);
    sportsGroup.add(gymPad);

    // Flag Hoisting Podium & Waving Flag (97 Open Space)
    const podium = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.9, 1.15, 0.25, 20)),
      track(new THREE.MeshStandardMaterial({ color: "#c94c38", roughness: 0.7 }))
    );
    podium.position.set(-2.4, 0.16, -2.2);
    sportsGroup.add(podium);

    const flagpole = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.04, 0.05, 2.8, 8)),
      whiteMat
    );
    flagpole.position.set(-2.4, 1.5, -2.2);
    sportsGroup.add(flagpole);

    const flagCanvas = document.createElement("canvas");
    flagCanvas.width = 96;
    flagCanvas.height = 64;
    const fctx = flagCanvas.getContext("2d");
    if (fctx) {
      fctx.fillStyle = "#ff9933";
      fctx.fillRect(0, 0, 96, 21);
      fctx.fillStyle = "#ffffff";
      fctx.fillRect(0, 21, 96, 22);
      fctx.fillStyle = "#138808";
      fctx.fillRect(0, 43, 96, 21);
      fctx.strokeStyle = "#000080";
      fctx.lineWidth = 2;
      fctx.beginPath();
      fctx.arc(48, 32, 7, 0, Math.PI * 2);
      fctx.stroke();
    }
    const flagTex = track(new THREE.CanvasTexture(flagCanvas));
    flagTex.colorSpace = THREE.SRGBColorSpace;
    const flagMesh = new THREE.Mesh(
      track(new THREE.PlaneGeometry(0.9, 0.6, 8, 4)),
      track(
        new THREE.MeshStandardMaterial({
          map: flagTex,
          side: THREE.DoubleSide,
        })
      )
    );
    flagMesh.position.set(-1.95, 2.55, -2.2);
    sportsGroup.add(flagMesh);

    scene.add(sportsGroup);

    // 8. Avenue Trees & Glowing Night Streetlamps
    const trunkMat = track(
      new THREE.MeshStandardMaterial({ color: "#5c4033", roughness: 0.9 })
    );
    const leafMat1 = track(
      new THREE.MeshStandardMaterial({ color: "#2d6a2e", roughness: 0.85 })
    );
    const leafMat2 = track(
      new THREE.MeshStandardMaterial({ color: "#3d8338", roughness: 0.85 })
    );
    const trunkGeo = track(new THREE.CylinderGeometry(0.08, 0.12, 0.85, 6));
    const crownGeo = track(new THREE.DodecahedronGeometry(0.55, 1));

    const addTree = (x: number, z: number, scale = 1) => {
      const t = new THREE.Group();
      t.position.set(x, 0.1, z);
      t.scale.setScalar(scale);

      const trunk = new THREE.Mesh(trunkGeo, trunkMat);
      trunk.position.y = 0.42;
      trunk.castShadow = true;
      t.add(trunk);

      const crown = new THREE.Mesh(
        crownGeo,
        Math.random() > 0.5 ? leafMat1 : leafMat2
      );
      crown.position.y = 1.05;
      crown.castShadow = true;
      t.add(crown);
      scene.add(t);
    };

    // Place trees neatly along central boulevard, outer roads & gardens
    for (let x = -18; x <= 16; x += 4.2) {
      addTree(x, 4.2, 0.95);
      addTree(x, 0.2, 0.95);
    }
    for (let z = -14; z <= 12; z += 5.2) {
      addTree(18.0, z, 1.05);
      addTree(-21.5, z, 1.0);
    }

    // Streetlamps with Night Emissive Bulbs + PointLights on key landmarks
    const poleGeo = track(new THREE.CylinderGeometry(0.04, 0.05, 1.7, 6));
    const bulbGeo = track(new THREE.SphereGeometry(0.11, 8, 8));
    const poleMat = track(
      new THREE.MeshStandardMaterial({ color: "#334155", metalness: 0.5 })
    );

    const addLamp = (x: number, z: number, withRealLight = false) => {
      const bulbMat = track(
        new THREE.MeshStandardMaterial({
          color: "#fffbeb",
          emissive: "#fbbf24",
          emissiveIntensity: isInitialNight ? 2.6 : 0.2,
        })
      );
      lampMats.push(bulbMat);

      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.set(x, 0.95, z);
      scene.add(pole);

      const bulb = new THREE.Mesh(bulbGeo, bulbMat);
      bulb.position.set(x, 1.82, z);
      scene.add(bulb);

      if (withRealLight) {
        const pt = new THREE.PointLight(
          "#ffd27d",
          isInitialNight ? 2.6 : 0,
          12,
          1.8
        );
        pt.position.set(x, 2.2, z);
        scene.add(pt);
        lampLights.push(pt);
      }
    };

    [
      [17.2, 2.2, true],
      [9.5, 2.2, true],
      [0, 2.2, true],
      [-10.5, 2.2, true],
      [-6.3, -9.8, true],
      [8.6, -8.5, true],
      [-5.8, 8.8, true],
      [18.2, -7.5, false],
      [18.2, 10.5, false],
      [-15.5, 13.4, false],
      [6.0, 13.4, false],
    ].forEach(([lx, lz, real]) =>
      addLamp(lx as number, lz as number, real as boolean)
    );

    // ResizeObserver for crisp responsive sizing
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const cw = entry.contentRect.width;
        const ch = entry.contentRect.height;
        if (cw > 0 && ch > 0) {
          camera.aspect = cw / ch;
          camera.updateProjectionMatrix();
          renderer.setSize(cw, ch);
          renderer.render(scene, camera);
        }
      }
    });
    ro.observe(container);

    // Animation loop
    let animId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle flag wave animation
      const posAttr = flagMesh.geometry.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const waveZ = Math.sin(t * 4.2 + vx * 5.0) * 0.05 * (vx + 0.45);
        posAttr.setZ(i, waveZ);
      }
      posAttr.needsUpdate = true;

      // Smooth camera transition to selected landmark preset
      if (targetAnimRef.current.active) {
        camera.position.lerp(targetAnimRef.current.pos, 0.08);
        controls.target.lerp(targetAnimRef.current.target, 0.08);
        if (
          camera.position.distanceTo(targetAnimRef.current.pos) < 0.08 &&
          controls.target.distanceTo(targetAnimRef.current.target) < 0.08
        ) {
          targetAnimRef.current.active = false;
        }
      }

      controls.autoRotate = autoRotateRef.current && !targetAnimRef.current.active;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      controls.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const selectPreset = (preset: CameraPreset) => {
    setActivePreset(preset.id);
    targetAnimRef.current.pos.set(...preset.position);
    targetAnimRef.current.target.set(...preset.target);
    targetAnimRef.current.active = true;
  };

  const adjustZoom = (factor: number) => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    targetAnimRef.current.active = false;
    const dir = cam.position.clone().sub(ctrl.target);
    const nextLen = THREE.MathUtils.clamp(dir.length() * factor, 9, 54);
    dir.setLength(nextLen);
    cam.position.copy(ctrl.target).add(dir);
    ctrl.update();
  };

  const currentPresetObj =
    CAMERA_PRESETS.find((p) => p.id === activePreset) || CAMERA_PRESETS[0];

  return (
    <div className="mt-10 bg-white dark:bg-[#131a27] p-4 sm:p-6 shadow-[rgba(50,50,93,0.25)_0px_2px_5px_-1px,rgba(0,0,0,0.3)_0px_1px_3px_-1px] border border-black/5 dark:border-white/10">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <Box size={18} className="text-[#4db7ac]" />
            <h4 className="text-[18px] sm:text-[22px] font-semibold uppercase text-[#191514] dark:text-white">
              INTERACTIVE 3D TOWNSHIP MODEL
            </h4>
          </div>
          <p className="text-[13px] text-[#555] dark:text-[#a8b3c5] mt-0.5">
            {currentPresetObj.description}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            aria-label={autoRotate ? "Pause rotation" : "Auto rotate"}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-[12px] font-medium border border-black/10 dark:border-white/15 bg-[#fafafa] dark:bg-[#1a2233] text-[#191514] dark:text-white hover:border-[#b19777] transition-colors cursor-pointer"
          >
            {autoRotate ? <Pause size={13} /> : <Play size={13} />}
            <span>{autoRotate ? "Pause" : "Orbit"}</span>
          </button>

          <button
            type="button"
            onClick={() => adjustZoom(0.82)}
            aria-label="Zoom in 3D model"
            className="p-1.5 rounded-sm border border-black/10 dark:border-white/15 bg-[#fafafa] dark:bg-[#1a2233] text-[#191514] dark:text-white hover:border-[#b19777] transition-colors cursor-pointer"
          >
            <ZoomIn size={15} />
          </button>

          <button
            type="button"
            onClick={() => adjustZoom(1.22)}
            aria-label="Zoom out 3D model"
            className="p-1.5 rounded-sm border border-black/10 dark:border-white/15 bg-[#fafafa] dark:bg-[#1a2233] text-[#191514] dark:text-white hover:border-[#b19777] transition-colors cursor-pointer"
          >
            <ZoomOut size={15} />
          </button>

          <button
            type="button"
            onClick={() => {
              setAutoRotate(true);
              selectPreset(CAMERA_PRESETS[0]);
            }}
            aria-label="Reset 3D view"
            className="p-1.5 rounded-sm border border-black/10 dark:border-white/15 bg-[#fafafa] dark:bg-[#1a2233] text-[#191514] dark:text-white hover:border-[#b19777] transition-colors cursor-pointer"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      {/* 3D Canvas Viewport */}
      {webglError ? (
        <div className="w-full h-[320px] sm:h-[440px] flex flex-col items-center justify-center bg-[#090f1d] text-white/80 text-center p-6 rounded-sm">
          <Compass size={32} className="text-[#b19777] mb-3" />
          <p className="text-[14px]">
            Interactive 3D view requires WebGL support in your browser.
          </p>
        </div>
      ) : (
        <div className="relative w-full h-[320px] sm:h-[440px] md:h-[500px] rounded-sm overflow-hidden border border-black/10 dark:border-white/10">
          <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
          <div className="pointer-events-none absolute bottom-3 left-3 bg-black/55 backdrop-blur-sm text-white text-[11px] px-2.5 py-1 rounded-sm">
            Drag to rotate 360° · Scroll to zoom · Right-drag to pan
          </div>
        </div>
      )}

      {/* Camera Landmark Presets */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {CAMERA_PRESETS.map((preset) => {
          const active = activePreset === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => selectPreset(preset)}
              className={`px-3 py-1.5 rounded-[4px] text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.7px] transition-colors cursor-pointer border ${
                active
                  ? "bg-[#b19777] text-white border-[#b19777]"
                  : "bg-[#fafafa] dark:bg-[#1a2233] text-[#191514] dark:text-[#e5e7eb] border-black/10 dark:border-white/10 hover:border-[#4db7ac]"
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
