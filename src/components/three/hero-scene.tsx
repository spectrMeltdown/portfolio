import { useEffect, useRef } from "react";
import {
  AdditiveBlending,
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  IcosahedronGeometry,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  TorusGeometry,
  WebGLRenderer,
} from "three";

interface SceneProps {
  accent: string;
  muted: string;
}

const DUST_COUNT = 260;

/**
 * Lightweight Three.js hero scene.
 *
 * Deliberately avoids React Three Fiber: the scene is static after mount, so a
 * plain render loop keeps the bundle small and the frame budget predictable.
 */
export default function HeroScene({ accent, muted }: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new Scene();
    const camera = new PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 4.6);

    const renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    const accentColor = new Color(accent);
    const mutedColor = new Color(muted);

    scene.add(new AmbientLight(0xffffff, 1.35));
    const keyLight = new DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);
    const fillLight = new DirectionalLight(mutedColor, 0.75);
    fillLight.position.set(-4, -2, -3);
    scene.add(fillLight);

    // --- core polyhedron -------------------------------------------------
    const coreGeometry = new IcosahedronGeometry(1.05, 0);
    const coreMaterial = new MeshStandardMaterial({
      color: accentColor,
      flatShading: true,
      roughness: 0.55,
      metalness: 0.05,
      emissive: accentColor,
      emissiveIntensity: 0.12,
    });
    const core = new Mesh(coreGeometry, coreMaterial);
    scene.add(core);

    // --- orbital rings ---------------------------------------------------
    const ringGeometryA = new TorusGeometry(1.85, 0.01, 8, 160);
    const ringMaterialA = new MeshStandardMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.65,
    });
    const ringA = new Mesh(ringGeometryA, ringMaterialA);
    ringA.rotation.set(Math.PI / 2.4, 0.3, 0);
    scene.add(ringA);

    const ringGeometryB = new TorusGeometry(2.18, 0.008, 8, 160);
    const ringMaterialB = new MeshStandardMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.35,
    });
    const ringB = new Mesh(ringGeometryB, ringMaterialB);
    ringB.rotation.set(Math.PI / 1.7, 0.9, 0.4);
    scene.add(ringB);

    // --- dust field ------------------------------------------------------
    const dustPositions = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i++) {
      const radius = 2.6 + Math.random() * 2.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      dustPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      dustPositions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const dustGeometry = new BufferGeometry();
    dustGeometry.setAttribute(
      "position",
      new BufferAttribute(dustPositions, 3),
    );
    const dustMaterial = new PointsMaterial({
      color: accentColor,
      size: 0.022,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const dust = new Points(dustGeometry, dustMaterial);
    scene.add(dust);

    // --- interaction -----------------------------------------------------
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // --- resize ----------------------------------------------------------
    const resize = () => {
      const { clientWidth, clientHeight } = container;
      if (clientWidth === 0 || clientHeight === 0) return;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    // --- render loop -----------------------------------------------------
    let frame = 0;
    let running = true;
    const clock = { last: performance.now(), elapsed: 0 };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!running) return;

      const delta = Math.min((now - clock.last) / 1000, 0.05);
      clock.last = now;
      clock.elapsed += delta;

      core.rotation.x += delta * 0.18;
      core.rotation.y += delta * 0.24;
      ringA.rotation.x += delta * 0.22;
      ringA.rotation.z -= delta * 0.12;
      ringB.rotation.y += delta * 0.16;
      ringB.rotation.z += delta * 0.1;
      dust.rotation.y += delta * 0.02;

      core.position.y = Math.sin(clock.elapsed * 0.6) * 0.06;
      core.rotation.x = MathUtils.lerp(core.rotation.x, pointer.y * 0.18, 0.04);
      core.rotation.z = MathUtils.lerp(
        core.rotation.z,
        -pointer.x * 0.18,
        0.04,
      );

      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(tick);

    const onVisibilityChange = () => {
      running = !document.hidden;
      clock.last = performance.now();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);

      coreGeometry.dispose();
      coreMaterial.dispose();
      ringGeometryA.dispose();
      ringMaterialA.dispose();
      ringGeometryB.dispose();
      ringMaterialB.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [accent, muted]);

  return <div ref={containerRef} className="size-full" aria-hidden="true" />;
}
