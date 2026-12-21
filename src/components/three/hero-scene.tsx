import { useEffect, useRef } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  ClampToEdgeWrapping,
  Color,
  DirectionalLight,
  FrontSide,
  Group,
  IcosahedronGeometry,
  LinearFilter,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Raycaster,
  Scene,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import {
  extractPathData,
  lighten,
  techLogos,
  type TechLogo,
} from "./tech-logos";

interface SceneProps {
  accent: string;
  muted: string;
  /** Name of the tech under the pointer, or `null` when nothing is hovered. */
  onTechChange?: (name: string | null) => void;
  /** Called on every pointer move so a label can follow the cursor. */
  onPointerMove?: (x: number, y: number) => void;
}

const CELL = 256;
const COLS = 4;
const ROWS = 5;

/** Triangle layout of a cell in atlas UV space (v grows upwards). */
const FACE_APEX = { x: 0.5, y: 0.95 };
const FACE_LEFT = { x: 0.04, y: 0.153 };
const FACE_RIGHT = { x: 0.96, y: 0.153 };

const SHARDS_PER_FACE = 26;
const CAMERA_DISTANCE = 4.6;
const CORE_RADIUS = 0.86;

const DRAG_SENSITIVITY = 0.006;
const FLING_DAMPING = 1.6;
const HOLD_TO_STOP_MS = 260;
const TAP_MAX_DURATION_MS = 320;
const TAP_MAX_DISTANCE = 7;

interface Face {
  mesh: Mesh;
  material: MeshBasicMaterial;
  shards: Points;
  shardMaterial: PointsMaterial;
  shardPositions: Float32Array;
  shardDirections: Float32Array;
  normal: Vector3;
  logo: TechLogo;
  dissolve: number;
  target: number;
}

/** Paints every logo into a single atlas so the orb needs only one texture. */
function drawAtlas(logos: TechLogo[]): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = CELL * COLS;
  canvas.height = CELL * ROWS;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  logos.forEach((logo, index) => {
    const originX = (index % COLS) * CELL;
    const originY = Math.floor(index / COLS) * CELL;

    // Atlas UVs grow upwards, canvas coordinates grow downwards.
    const toCanvas = (localX: number, localY: number) => ({
      x: originX + localX * CELL,
      y: originY + (1 - localY) * CELL,
    });

    // Fill the whole cell: the geometry clips it to a triangle.
    const gradient = ctx.createLinearGradient(
      originX,
      originY,
      originX + CELL,
      originY + CELL,
    );
    gradient.addColorStop(0, "rgba(30, 37, 55, 1)");
    gradient.addColorStop(1, "rgba(8, 11, 19, 1)");
    ctx.fillStyle = gradient;
    ctx.fillRect(originX, originY, CELL, CELL);

    // Panel edge, slightly inset so neighbouring faces read as separate.
    const inset = 0.05;
    const a = toCanvas(FACE_APEX.x, FACE_APEX.y - inset);
    const b = toCanvas(FACE_LEFT.x + inset, FACE_LEFT.y + inset);
    const c = toCanvas(FACE_RIGHT.x - inset, FACE_RIGHT.y + inset);
    const plate = new Path2D();
    plate.moveTo(a.x, a.y);
    plate.lineTo(b.x, b.y);
    plate.lineTo(c.x, c.y);
    plate.closePath();
    ctx.strokeStyle = `${logo.color}66`;
    ctx.lineWidth = 3;
    ctx.stroke(plate);

    // Logo, centred on the triangle centroid and sized to sit inside it.
    const centroid = toCanvas(
      (FACE_APEX.x + FACE_LEFT.x + FACE_RIGHT.x) / 3,
      (FACE_APEX.y + FACE_LEFT.y + FACE_RIGHT.y) / 3,
    );
    const size = CELL * 0.3;
    const scale = size / 24;
    const pathData = extractPathData(logo.svg);

    if (pathData) {
      ctx.save();
      ctx.translate(centroid.x - size / 2, centroid.y - size / 2);
      ctx.scale(scale, scale);
      ctx.shadowColor = `${logo.color}cc`;
      ctx.shadowBlur = 16;
      ctx.fillStyle = lighten(logo.color, 0.45);
      ctx.fill(new Path2D(pathData));
      ctx.restore();
    }
  });

  return canvas;
}

function cellUv(index: number, local: { x: number; y: number }) {
  const col = index % COLS;
  const row = Math.floor(index / COLS);
  const u0 = col / COLS;
  const u1 = (col + 1) / COLS;
  const v1 = 1 - row / ROWS;
  const v0 = 1 - (row + 1) / ROWS;
  return { u: u0 + local.x * (u1 - u0), v: v0 + local.y * (v1 - v0) };
}

/**
 * Icosahedron faces as vertex triplets.
 *
 * Three.js stores an icosahedron as a subdivided vertex buffer, which makes
 * the individual triangles awkward to recover. Defining the 20 faces directly
 * keeps every plate — and its logo — under our control.
 */
const PHI = (1 + Math.sqrt(5)) / 2;

const ICOSAHEDRON_VERTICES = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
].map(([x, y, z]) => new Vector3(x, y, z).normalize());

const ICOSAHEDRON_FACES = [
  [0, 11, 5],
  [0, 5, 1],
  [0, 1, 7],
  [0, 7, 10],
  [0, 10, 11],
  [1, 5, 9],
  [5, 11, 4],
  [11, 10, 2],
  [10, 7, 6],
  [7, 1, 8],
  [3, 9, 4],
  [3, 4, 2],
  [3, 2, 6],
  [3, 6, 8],
  [3, 8, 9],
  [4, 9, 5],
  [2, 4, 11],
  [6, 2, 10],
  [8, 6, 7],
  [9, 8, 1],
];

function buildFaces(logos: TechLogo[], atlas: CanvasTexture): Face[] {
  const faces: Face[] = [];
  const up = new Vector3(0, 1, 0);

  for (let index = 0; index < logos.length; index++) {
    const [i0, i1, i2] = ICOSAHEDRON_FACES[index];
    const vertices = [
      ICOSAHEDRON_VERTICES[i0],
      ICOSAHEDRON_VERTICES[i1],
      ICOSAHEDRON_VERTICES[i2],
    ];

    const centroid = new Vector3()
      .add(vertices[0])
      .add(vertices[1])
      .add(vertices[2])
      .multiplyScalar(1 / 3);
    // Outward normal, used to push shards away from the orb.
    const normal = new Vector3()
      .crossVectors(
        vertices[1].clone().sub(vertices[0]),
        vertices[2].clone().sub(vertices[0]),
      )
      .normalize();
    if (normal.dot(centroid) < 0) normal.negate();

    // Pick the vertex that reads as the top of the face so logos stay upright.
    const projectedUp = up
      .clone()
      .sub(normal.clone().multiplyScalar(up.dot(normal)))
      .normalize();
    let apex = 0;
    let best = -Infinity;
    for (let i = 0; i < 3; i++) {
      const others = vertices.filter((_, other) => other !== i);
      const mid = others[0].clone().add(others[1]).multiplyScalar(0.5);
      const score = vertices[i].clone().sub(mid).dot(projectedUp);
      if (score > best) {
        best = score;
        apex = i;
      }
    }

    const remaining = [0, 1, 2].filter((i) => i !== apex);
    // Orient the two base vertices so apex -> left -> right runs the same way
    // round as the atlas triangle, otherwise logos come out mirrored.
    const baseA = vertices[remaining[0]];
    const baseB = vertices[remaining[1]];
    const orientation = new Vector3()
      .crossVectors(
        baseA.clone().sub(vertices[apex]),
        baseB.clone().sub(vertices[apex]),
      )
      .dot(normal);
    const [leftIndex, rightIndex] =
      orientation > 0
        ? [remaining[0], remaining[1]]
        : [remaining[1], remaining[0]];

    const slots = [apex, leftIndex, rightIndex];
    const uvOrder = [FACE_APEX, FACE_LEFT, FACE_RIGHT];

    const geometry = new BufferGeometry();
    const facePositions = new Float32Array(9);
    const faceUvs = new Float32Array(6);

    slots.forEach((vertexIndex, slot) => {
      const vertex = vertices[vertexIndex]
        .clone()
        .lerp(centroid, 0.015)
        .addScaledVector(normal, 0.012);
      facePositions[slot * 3] = vertex.x;
      facePositions[slot * 3 + 1] = vertex.y;
      facePositions[slot * 3 + 2] = vertex.z;

      const uv = cellUv(index, uvOrder[slot]);
      faceUvs[slot * 2] = uv.u;
      faceUvs[slot * 2 + 1] = uv.v;
    });
    geometry.setAttribute("position", new BufferAttribute(facePositions, 3));
    geometry.setAttribute("uv", new BufferAttribute(faceUvs, 2));

    const material = new MeshBasicMaterial({
      map: atlas,
      transparent: true,
      side: FrontSide,
      depthWrite: false,
    });
    const mesh = new Mesh(geometry, material);
    mesh.renderOrder = 1;

    // Shards sampled inside the face, used for the dissolve animation.
    const shardPositions = new Float32Array(SHARDS_PER_FACE * 3);
    const shardDirections = new Float32Array(SHARDS_PER_FACE * 3);
    for (let i = 0; i < SHARDS_PER_FACE; i++) {
      const r1 = Math.random();
      const r2 = Math.random();
      const w0 = 1 - Math.sqrt(r1);
      const w1 = Math.sqrt(r1) * (1 - r2);
      const w2 = Math.sqrt(r1) * r2;
      const point = vertices[0]
        .clone()
        .multiplyScalar(w0)
        .add(vertices[1].clone().multiplyScalar(w1))
        .add(vertices[2].clone().multiplyScalar(w2))
        .lerp(centroid, 0.015)
        .addScaledVector(normal, 0.014);

      shardPositions[i * 3] = point.x;
      shardPositions[i * 3 + 1] = point.y;
      shardPositions[i * 3 + 2] = point.z;

      const direction = new Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5,
      )
        .normalize()
        .addScaledVector(normal, 0.55)
        .normalize();
      shardDirections[i * 3] = direction.x;
      shardDirections[i * 3 + 1] = direction.y;
      shardDirections[i * 3 + 2] = direction.z;
    }

    const shardGeometry = new BufferGeometry();
    shardGeometry.setAttribute(
      "position",
      new BufferAttribute(shardPositions.slice(), 3),
    );
    const shardMaterial = new PointsMaterial({
      color: new Color(logos[index].color),
      size: 0.03,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const shards = new Points(shardGeometry, shardMaterial);
    shards.renderOrder = 2;

    faces.push({
      mesh,
      material,
      shards,
      shardMaterial,
      shardPositions,
      shardDirections,
      normal,
      logo: logos[index],
      dissolve: 0,
      target: 0,
    });
  }

  return faces;
}

/**
 * Interactive hero orb: a faceted polyhedron whose faces carry tech logos.
 *
 * Plain Three.js on purpose — the scene is static after mount, so a manual
 * render loop keeps the bundle small and the frame budget predictable.
 */
export default function HeroScene({
  accent,
  muted,
  onTechChange,
  onPointerMove,
}: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const techChangeRef = useRef(onTechChange);
  const pointerMoveRef = useRef(onPointerMove);

  techChangeRef.current = onTechChange;
  pointerMoveRef.current = onPointerMove;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new Scene();
    const camera = new PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, CAMERA_DISTANCE);

    const renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.domElement.style.display = "block";
    renderer.domElement.style.touchAction = "pan-y";
    container.appendChild(renderer.domElement);

    const accentColor = new Color(accent);
    const mutedColor = new Color(muted);

    scene.add(new DirectionalLight(0xffffff, 1.1));
    const fill = new DirectionalLight(mutedColor, 0.7);
    fill.position.set(-4, -2, -3);
    scene.add(fill);

    // --- atlas + faces ---------------------------------------------------
    const atlasCanvas = drawAtlas(techLogos);
    const atlas = new CanvasTexture(atlasCanvas);
    atlas.colorSpace = SRGBColorSpace;
    atlas.minFilter = LinearFilter;
    atlas.magFilter = LinearFilter;
    atlas.generateMipmaps = false;
    atlas.wrapS = ClampToEdgeWrapping;
    atlas.wrapT = ClampToEdgeWrapping;

    const orb = new Group();
    scene.add(orb);

    // The core sits just inside the logo plates so the seams read as dark
    // lines rather than gaps.
    const coreGeometry = new IcosahedronGeometry(CORE_RADIUS, 0);
    const coreMaterial = new MeshStandardMaterial({
      color: new Color("#05070d"),
      flatShading: true,
      roughness: 1,
      metalness: 0,
      emissive: accentColor,
      emissiveIntensity: 0.03,
    });
    const core = new Mesh(coreGeometry, coreMaterial);
    orb.add(core);

    const faces = buildFaces(techLogos, atlas);
    faces.forEach((face) => {
      orb.add(face.mesh);
      orb.add(face.shards);
    });
    const faceByMesh = new Map<Mesh, Face>();
    faces.forEach((face) => faceByMesh.set(face.mesh, face));

    // --- orbital rings ---------------------------------------------------
    const ringGeometryA = new TorusGeometry(1.32, 0.008, 8, 160);
    const ringMaterialA = new MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const ringA = new Mesh(ringGeometryA, ringMaterialA);
    ringA.rotation.set(Math.PI / 2.4, 0.3, 0);

    const ringGeometryB = new TorusGeometry(1.56, 0.006, 8, 160);
    const ringMaterialB = new MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    const ringB = new Mesh(ringGeometryB, ringMaterialB);
    ringB.rotation.set(Math.PI / 1.7, 0.9, 0.4);
    orb.add(ringA, ringB);

    // --- shockwave for the click pulse -----------------------------------
    const waveGeometry = new TorusGeometry(1, 0.02, 8, 120);
    const waveMaterial = new MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const wave = new Mesh(waveGeometry, waveMaterial);
    wave.visible = false;
    orb.add(wave);

    // --- pointer state ---------------------------------------------------
    const raycaster = new Raycaster();
    const pointer = new Vector2(-2, -2);
    let hovered: Face | null = null;
    let hoveredName: string | null = null;

    const spin = { x: 0, y: 0 };
    // Angular velocity in radians per second.
    const velocity = { x: 0, y: 0 };
    const drag = {
      active: false,
      pointerId: -1,
      lastX: 0,
      lastY: 0,
      lastTime: 0,
      distance: 0,
      startedAt: 0,
    };
    let pulse = 0;
    /** Set when the user holds the orb still, so it stops drifting. */
    let stopped = false;

    const setHovered = (face: Face | null) => {
      if (hovered === face) return;
      if (hovered) hovered.target = 0;
      hovered = face;
      if (hovered) hovered.target = 1;
      const name = hovered ? hovered.logo.name : null;
      if (name !== hoveredName) {
        hoveredName = name;
        techChangeRef.current?.(name);
      }
    };

    const updatePointer = (event: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      pointerMoveRef.current?.(event.clientX, event.clientY);
    };

    const pickFace = (): Face | null => {
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(
        faces.map((face) => face.mesh),
        false,
      )[0];
      return hit ? (faceByMesh.get(hit.object as Mesh) ?? null) : null;
    };

    const onPointerDown = (event: PointerEvent) => {
      updatePointer(event);
      const face = pickFace();
      if (!face) return;

      drag.active = true;
      drag.pointerId = event.pointerId;
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      drag.lastTime = performance.now();
      drag.distance = 0;
      drag.startedAt = drag.lastTime;
      // Grabbing the orb stops it dead.
      velocity.x = 0;
      velocity.y = 0;
      renderer.domElement.setPointerCapture?.(event.pointerId);
      document.body.style.userSelect = "none";
      event.preventDefault();
    };

    const onPointerMoveEvent = (event: PointerEvent) => {
      updatePointer(event);
      if (!drag.active || event.pointerId !== drag.pointerId) return;

      const now = performance.now();
      const dt = Math.max((now - drag.lastTime) / 1000, 0.001);
      const dx = event.clientX - drag.lastX;
      const dy = event.clientY - drag.lastY;

      drag.distance += Math.hypot(dx, dy);
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      drag.lastTime = now;

      if (drag.distance > TAP_MAX_DISTANCE) {
        const deltaY = dx * DRAG_SENSITIVITY;
        const deltaX = dy * DRAG_SENSITIVITY;
        spin.y += deltaY;
        spin.x += deltaX;
        velocity.y = deltaY / dt;
        velocity.x = deltaX / dt;
        stopped = false;
      }
    };

    const endDrag = (event: PointerEvent) => {
      if (!drag.active || event.pointerId !== drag.pointerId) return;
      const duration = performance.now() - drag.startedAt;

      if (drag.distance <= TAP_MAX_DISTANCE) {
        if (duration <= TAP_MAX_DURATION_MS) {
          // Tap: pulse.
          pulse = 1;
        } else {
          // Held still: leave the orb where it is.
          stopped = true;
          velocity.x = 0;
          velocity.y = 0;
        }
      }

      drag.active = false;
      renderer.domElement.releasePointerCapture?.(event.pointerId);
      document.body.style.userSelect = "";
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMoveEvent);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    // Holding still on the orb keeps it still.
    const brakeTimer = window.setInterval(() => {
      if (!drag.active) return;
      const held = performance.now() - drag.startedAt;
      if (held > HOLD_TO_STOP_MS && drag.distance <= TAP_MAX_DISTANCE) {
        velocity.x = 0;
        velocity.y = 0;
      }
    }, 80);

    // --- resize ----------------------------------------------------------
    const layout = { x: 0, y: 0, scale: 1 };
    const resize = () => {
      const { clientWidth, clientHeight } = container;
      if (clientWidth === 0 || clientHeight === 0) return;
      renderer.setSize(clientWidth, clientHeight, false);
      camera.aspect = clientWidth / clientHeight;
      camera.updateProjectionMatrix();

      const halfHeight =
        Math.tan(MathUtils.degToRad(camera.fov / 2)) * CAMERA_DISTANCE;
      const halfWidth = halfHeight * camera.aspect;
      const wide = clientWidth >= 1024;

      if (wide) {
        // Sit the orb to the right of the copy on desktop.
        layout.x = halfWidth * 0.46;
        layout.y = 0;
        layout.scale = 0.78;
      } else {
        // On narrow screens the copy fills the width, so the orb sits behind
        // the content as a backdrop (a scrim keeps the text readable).
        layout.x = halfWidth * 0.1;
        layout.y = halfHeight * 0.08;
        layout.scale = 0.62;
      }
      orb.position.set(layout.x, layout.y, 0);
      orb.scale.setScalar(layout.scale);
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    // --- render loop -----------------------------------------------------
    let frame = 0;
    let running = true;
    const clock = { last: performance.now(), elapsed: 0 };
    const finePointer = window.matchMedia("(pointer: fine)");

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!running) return;

      const delta = Math.min((now - clock.last) / 1000, 0.05);
      clock.last = now;
      clock.elapsed += delta;

      // Rotation: drag, then fling with friction, then a gentle idle spin.
      if (!drag.active) {
        const moving =
          Math.abs(velocity.x) > 0.01 || Math.abs(velocity.y) > 0.01;
        if (moving) {
          spin.x += velocity.x * delta;
          spin.y += velocity.y * delta;
          const decay = Math.exp(-FLING_DAMPING * delta);
          velocity.x *= decay;
          velocity.y *= decay;
        } else {
          velocity.x = 0;
          velocity.y = 0;
          if (!stopped) spin.y += delta * 0.16;
        }
      }
      orb.rotation.x = spin.x;
      orb.rotation.y = spin.y;
      orb.position.y = layout.y + Math.sin(clock.elapsed * 0.5) * 0.05;

      // Hover raycast — only pointers that can hover.
      if (!drag.active && finePointer.matches) {
        setHovered(pickFace());
      }

      // Dissolve animation.
      faces.forEach((face) => {
        face.dissolve = MathUtils.lerp(
          face.dissolve,
          face.target,
          Math.min(1, delta * 7),
        );
        const amount = face.dissolve;
        face.material.opacity = 1 - amount * 0.92;

        const attribute = face.shards.geometry.getAttribute(
          "position",
        ) as BufferAttribute;
        const array = attribute.array as Float32Array;
        for (let i = 0; i < SHARDS_PER_FACE; i++) {
          const spread = amount * 0.55;
          const drift = Math.sin(clock.elapsed * 2 + i) * amount * 0.05;
          array[i * 3] =
            face.shardPositions[i * 3] +
            face.shardDirections[i * 3] * spread +
            drift;
          array[i * 3 + 1] =
            face.shardPositions[i * 3 + 1] +
            face.shardDirections[i * 3 + 1] * spread;
          array[i * 3 + 2] =
            face.shardPositions[i * 3 + 2] +
            face.shardDirections[i * 3 + 2] * spread;
        }
        attribute.needsUpdate = true;
        face.shardMaterial.opacity =
          Math.sin(Math.min(1, amount) * Math.PI) * 0.85;

        // Click pulse pushes the faces outward along their normals.
        const push = pulse > 0 ? Math.sin(pulse * Math.PI) * 0.22 : 0;
        face.mesh.position.copy(face.normal).multiplyScalar(push);
        face.shards.position.copy(face.mesh.position);
      });

      // Pulse decay.
      if (pulse > 0) {
        pulse = Math.max(0, pulse - delta * 1.6);
        const waveProgress = 1 - pulse;
        wave.visible = true;
        wave.scale.setScalar(1 + waveProgress * 1.6);
        waveMaterial.opacity = Math.sin(pulse * Math.PI) * 0.7;
        wave.rotation.z += delta * 0.6;
        core.scale.setScalar(1 + Math.sin(pulse * Math.PI) * 0.05);
      } else {
        wave.visible = false;
        waveMaterial.opacity = 0;
        core.scale.setScalar(1);
      }

      ringA.rotation.x += delta * 0.22;
      ringA.rotation.z -= delta * 0.12;
      ringB.rotation.y += delta * 0.16;
      ringB.rotation.z += delta * 0.1;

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
      window.clearInterval(brakeTimer);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMoveEvent);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.body.style.userSelect = "";

      faces.forEach((face) => {
        face.mesh.geometry.dispose();
        face.material.dispose();
        face.shards.geometry.dispose();
        face.shardMaterial.dispose();
      });
      coreGeometry.dispose();
      coreMaterial.dispose();
      ringGeometryA.dispose();
      ringMaterialA.dispose();
      ringGeometryB.dispose();
      ringMaterialB.dispose();
      waveGeometry.dispose();
      waveMaterial.dispose();
      atlas.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [accent, muted]);

  return <div ref={containerRef} className="size-full" aria-hidden="true" />;
}
