"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useSafeReducedMotion } from "@/lib/use-safe-reduced-motion";

const LIME = "#C6FF45";
const CYAN = "#48DFFF";
const WHITE = "#F5F7FA";

function mulberry32(seed: number) {
  let value = seed;
  return () => {
    value |= 0;
    value = (value + 0x6d2b79f5) | 0;
    let t = Math.imul(value ^ (value >>> 15), 1 | value);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeGlowTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.22, "rgba(255,255,255,0.95)");
    gradient.addColorStop(0.5, "rgba(255,255,255,0.28)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function buildGeometry() {
  const random = mulberry32(4212026);
  const nodeCount = 84;
  const radius = 1.72;

  const nodes: { position: THREE.Vector3; color: THREE.Color }[] = [];

  for (let i = 0; i < nodeCount; i += 1) {
    const y = 1 - (i / (nodeCount - 1)) * 2;
    const radial = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = i * 2.3999632297 + random() * 0.4;
    const shell = radius * (0.9 + random() * 0.16);
    const position = new THREE.Vector3(
      Math.cos(theta) * radial * shell + (random() - 0.5) * 0.18,
      y * shell * 0.94 + (random() - 0.5) * 0.18,
      Math.sin(theta) * radial * shell + (random() - 0.5) * 0.18,
    );

    let color = CYAN;
    if (i % 9 === 0) color = LIME;
    else if (i % 4 === 0) color = WHITE;

    nodes.push({ position, color: new THREE.Color(color) });
  }

  const nodePositions = new Float32Array(nodeCount * 3);
  const nodeColors = new Float32Array(nodeCount * 3);

  nodes.forEach((node, index) => {
    node.position.toArray(nodePositions, index * 3);
    node.color.toArray(nodeColors, index * 3);
  });

  const edgePositions: number[] = [];
  const edgeColors: number[] = [];
  const maxDistance = 0.92;
  const lineColor = new THREE.Color(CYAN);
  const accentColor = new THREE.Color(LIME);

  for (let i = 0; i < nodeCount; i += 1) {
    for (let j = i + 1; j < nodeCount; j += 1) {
      const distance = nodes[i].position.distanceTo(nodes[j].position);
      if (distance > maxDistance || random() < 0.2) continue;

      const useLime = (i % 9 === 0 || j % 9 === 0) && random() > 0.35;
      const color = useLime ? accentColor : lineColor;
      const strength = useLime ? 0.95 : 0.72;

      nodes[i].position.toArray(edgePositions, edgePositions.length);
      nodes[j].position.toArray(edgePositions, edgePositions.length);

      for (let k = 0; k < 2; k += 1) {
        edgeColors.push(color.r * strength, color.g * strength, color.b * strength);
      }
    }
  }

  // Ambient dust around the topology.
  const dustCount = 280;
  const dustPositions = new Float32Array(dustCount * 3);
  const dustColors = new Float32Array(dustCount * 3);
  const dustPalette = [
    new THREE.Color(CYAN),
    new THREE.Color(LIME),
    new THREE.Color(WHITE),
  ];

  for (let i = 0; i < dustCount; i += 1) {
    const r = 2.3 + random() * 3.4;
    const theta = random() * Math.PI * 2;
    const phi = Math.acos(2 * random() - 1);
    dustPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    dustPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
    dustPositions[i * 3 + 2] = r * Math.cos(phi) * 0.6;

    const color =
      i % 11 === 0
        ? dustPalette[1]
        : i % 5 === 0
          ? dustPalette[2]
          : dustPalette[0];
    const brightness = 0.35 + random() * 0.55;
    dustColors[i * 3] = color.r * brightness;
    dustColors[i * 3 + 1] = color.g * brightness;
    dustColors[i * 3 + 2] = color.b * brightness;
  }

  const nodeGeometry = new THREE.BufferGeometry();
  nodeGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(nodePositions, 3),
  );
  nodeGeometry.setAttribute("color", new THREE.BufferAttribute(nodeColors, 3));

  const edgeGeometry = new THREE.BufferGeometry();
  edgeGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(new Float32Array(edgePositions), 3),
  );
  edgeGeometry.setAttribute(
    "color",
    new THREE.BufferAttribute(new Float32Array(edgeColors), 3),
  );

  const dustGeometry = new THREE.BufferGeometry();
  dustGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(dustPositions, 3),
  );
  dustGeometry.setAttribute(
    "color",
    new THREE.BufferAttribute(dustColors, 3),
  );

  return { nodeGeometry, edgeGeometry, dustGeometry };
}

function Network({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const dust = useRef<THREE.Points>(null);
  const innerRing = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const targetPointer = useRef({ x: 0, y: 0 });
  const { size } = useThree();

  const geometries = useMemo(() => buildGeometry(), []);
  const glowTexture = useMemo(() => makeGlowTexture(), []);

  useEffect(() => {
    return () => {
      geometries.nodeGeometry.dispose();
      geometries.edgeGeometry.dispose();
      geometries.dustGeometry.dispose();
      glowTexture.dispose();
    };
  }, [geometries, glowTexture]);

  useEffect(() => {
    if (reduced) return;
    const onPointerMove = (event: PointerEvent) => {
      targetPointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      targetPointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [reduced]);

  const aspect = size.width / Math.max(size.height, 1);
  const isWide = aspect > 1.15;
  const baseX = isWide ? 2.15 : 0;
  const baseY = isWide ? 0.18 : 0.62;
  const baseScale = isWide ? 1.15 : size.width > 640 ? 0.82 : 0.86;

  useFrame((state, delta) => {
    if (!group.current || reduced) return;
    const elapsed = state.clock.elapsedTime;
    const step = Math.min(delta, 0.05) * 4;

    pointer.current.x += (targetPointer.current.x - pointer.current.x) * Math.min(1, step * 0.7);
    pointer.current.y += (targetPointer.current.y - pointer.current.y) * Math.min(1, step * 0.7);

    group.current.rotation.y = elapsed * 0.035 + pointer.current.x * 0.32;
    group.current.rotation.x = -0.2 + pointer.current.y * 0.14;
    group.current.position.x = baseX + pointer.current.x * 0.22;
    group.current.position.y = baseY - pointer.current.y * 0.12;

    if (dust.current) {
      dust.current.rotation.y = -elapsed * 0.012;
      dust.current.rotation.x = elapsed * 0.006;
    }

    if (innerRing.current) {
      innerRing.current.rotation.z = elapsed * 0.06;
    }
  });

  return (
    <>
      <group
        ref={group}
        position={[baseX, baseY, 0]}
        rotation={[-0.2, 0.5, 0.14]}
        scale={baseScale}
      >
        <lineSegments geometry={geometries.edgeGeometry} frustumCulled={false}>
          <lineBasicMaterial
            vertexColors
            transparent
            opacity={0.5}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </lineSegments>

        <points geometry={geometries.nodeGeometry} frustumCulled={false}>
          <pointsMaterial
            vertexColors
            map={glowTexture}
            size={0.105}
            sizeAttenuation
            transparent
            opacity={0.95}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </points>

        <mesh rotation={[Math.PI / 2.25, 0.25, 0]}>
          <torusGeometry args={[2.14, 0.0035, 6, 180]} />
          <meshBasicMaterial color={CYAN} transparent opacity={0.35} />
        </mesh>

        <mesh ref={innerRing} rotation={[0.35, 0.2, 0.3]}>
          <torusGeometry args={[2.42, 0.0025, 6, 180]} />
          <meshBasicMaterial color={LIME} transparent opacity={0.22} />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[0.62, 1]} />
          <meshBasicMaterial
            color={CYAN}
            wireframe
            transparent
            opacity={0.12}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshBasicMaterial color={LIME} />
        </mesh>
      </group>

      <points
        ref={dust}
        geometry={geometries.dustGeometry}
        position={[baseX * 0.4, baseY * 0.5, -1]}
        frustumCulled={false}
      >
        <pointsMaterial
          vertexColors
          map={glowTexture}
          size={0.085}
          sizeAttenuation
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </>
  );
}

export default function HeroNetworkScene({ active }: { active: boolean }) {
  const reduced = useSafeReducedMotion();
  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      dpr={[1, 1.6]}
      frameloop={reduced ? "demand" : active ? "always" : "never"}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      style={{ pointerEvents: "none" }}
    >
      <Network reduced={reduced} />
    </Canvas>
  );
}
