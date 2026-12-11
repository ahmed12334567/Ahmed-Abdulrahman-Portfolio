import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
/** A small, self-contained scene. The page imports this module only when needed. */
export function mountScene(container: HTMLElement): () => void {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 70);
    camera.position.set(8.8, 7.1, 11.8);
    camera.lookAt(0, 0.1, 0);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.6;
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;pointer-events:none;';
    container.appendChild(renderer.domElement);
    const root = new THREE.Group();
    scene.add(root);
    const engine = new THREE.Group();
    root.add(engine);
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x182334, metalness: 0.72, roughness: 0.34 });
    const edgeMetal = new THREE.MeshStandardMaterial({ color: 0x28384b, metalness: 0.85, roughness: 0.3 });
    const blackMetal = new THREE.MeshStandardMaterial({ color: 0x080e19, metalness: 0.65, roughness: 0.38 });
    const cyan = new THREE.MeshBasicMaterial({ color: 0x52d9ff });
    const blue = new THREE.MeshBasicMaterial({ color: 0x2978ff });
    const violet = new THREE.MeshBasicMaterial({ color: 0x9c8aff });
    const etched = new THREE.LineBasicMaterial({ color: 0x477598, transparent: true, opacity: 0.44 });
    scene.add(new THREE.AmbientLight(0x6b8bbb, 2.1));
    const key = new THREE.DirectionalLight(0x8abaff, 5.5);
    key.position.set(-3, 7, 6);
    scene.add(key);
    const fill = new THREE.PointLight(0x1479ff, 48, 16, 2);
    fill.position.set(0, 2, 3);
    scene.add(fill);
    const rim = new THREE.PointLight(0x9b75ff, 35, 14, 2);
    rim.position.set(2, 4, -3);
    scene.add(rim);
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = glowCanvas.height = 64;
    const glowContext = glowCanvas.getContext('2d');
    if (glowContext) {
        const gradient = glowContext.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, 'rgba(160,220,255,1)');
        gradient.addColorStop(0.14, 'rgba(60,160,255,.7)');
        gradient.addColorStop(0.45, 'rgba(20,90,255,.15)');
        gradient.addColorStop(1, 'rgba(0,40,255,0)');
        glowContext.fillStyle = gradient;
        glowContext.fillRect(0, 0, 64, 64);
    }
    const glowTexture = new THREE.CanvasTexture(glowCanvas);
    const makeGlow = (parent: THREE.Object3D, x: number, y: number, z: number, size: number, opacity = 0.5) => {
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture, color: 0x6ab8ff, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
        glow.position.set(x, y, z);
        glow.scale.setScalar(size);
        parent.add(glow);
        return glow;
    };
    function roundedBox(parent: THREE.Object3D, w: number, h: number, d: number, y: number, material: THREE.Material) {
        const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(h * 0.23, 0.1)), material);
        mesh.position.y = y;
        parent.add(mesh);
        return mesh;
    }
    function rectangleLoop(parent: THREE.Object3D, w: number, d: number, y: number, material: THREE.Material) {
        const points = [
            new THREE.Vector3(-w / 2, y, -d / 2), new THREE.Vector3(w / 2, y, -d / 2),
            new THREE.Vector3(w / 2, y, d / 2), new THREE.Vector3(-w / 2, y, d / 2),
        ];
        parent.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(points), material));
    }
    // The floating compute stack: broad machined layers, luminous interconnects, status LEDs.
    for (let i = 0; i < 4; i++) {
        const y = -1.05 + i * 0.45;
        roundedBox(engine, 3.05, 0.31, 2.55, y, i === 3 ? edgeMetal : darkMetal);
        roundedBox(engine, 2.91, 0.035, 2.4, y - 0.185, i === 3 ? cyan : blue);
        rectangleLoop(engine, 2.82, 2.32, y + 0.159, etched);
        for (let port = 0; port < 5; port++) {
            const slot = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.055, 0.012), blackMetal);
            slot.position.set(-0.97 + port * 0.25, y - 0.02, 1.28);
            engine.add(slot);
        }
        for (let led = 0; led < 3; led++) {
            const light = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 6), led === 2 ? violet : cyan);
            light.position.set(0.87 + led * 0.14, y, 1.283);
            engine.add(light);
        }
    }
    // The processor is deliberately more sculptural than literal server hardware.
    const processor = new THREE.Group();
    processor.position.y = 1.08;
    engine.add(processor);
    roundedBox(processor, 1.25, 0.11, 1.25, -0.38, blackMetal);
    rectangleLoop(processor, 1.26, 1.26, -0.315, new THREE.LineBasicMaterial({ color: 0x3f99ff }));
    const core = new THREE.Mesh(new RoundedBoxGeometry(0.86, 0.86, 0.86, 3, 0.04), new THREE.MeshPhysicalMaterial({ color: 0x399dff, emissive: 0x1249cf, emissiveIntensity: 0.6, metalness: 0.3, roughness: 0.15, transparent: true, opacity: 0.82 }));
    core.rotation.y = Math.PI / 4;
    processor.add(core);
    const coreEdges = new THREE.LineSegments(new THREE.EdgesGeometry(core.geometry), new THREE.LineBasicMaterial({ color: 0x8ceaff, transparent: true, opacity: 0.95 }));
    core.add(coreEdges);
    const innerCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 0), cyan);
    core.add(innerCore);
    makeGlow(processor, 0, 0, 0, 3.7, 0.38);
    makeGlow(engine, 0, -1.2, 0, 4, 0.22);
    // Fine grooves lead out from the central socket across the top face.
    for (let direction = 0; direction < 4; direction++) {
        const circuits = new THREE.Group();
        circuits.rotation.y = direction * Math.PI / 2;
        for (let i = 0; i < 3; i++) {
            const z = -0.24 + i * 0.24;
            const path = new THREE.BufferGeometry().setFromPoints([
                new THREE.Vector3(0.66, 0.46, z), new THREE.Vector3(0.9, 0.46, z),
                new THREE.Vector3(1.08, 0.46, z + 0.15), new THREE.Vector3(1.34, 0.46, z + 0.15),
            ]);
            circuits.add(new THREE.Line(path, etched));
        }
        engine.add(circuits);
    }
    const nodes: THREE.Group[] = [];
    const api = new THREE.Group();
    api.position.set(-3.08, -0.23, 0.42);
    root.add(api);
    nodes.push(api);
    roundedBox(api, 1.12, 0.18, 1.02, 0, darkMetal);
    roundedBox(api, 1.02, 0.025, 0.92, -0.105, cyan);
    const apiRing = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.025, 6, 36), cyan);
    apiRing.rotation.x = -Math.PI / 2;
    apiRing.position.y = 0.13;
    api.add(apiRing);
    const slash = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.28), cyan);
    slash.rotation.y = 0.4;
    slash.position.y = 0.13;
    api.add(slash);
    makeGlow(api, 0, 0.1, 0, 1.8, 0.28);
    const database = new THREE.Group();
    database.position.set(2.7, -0.66, 1.46);
    root.add(database);
    nodes.push(database);
    for (let i = 0; i < 3; i++) {
        const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.23, 40), edgeMetal);
        cylinder.position.y = i * 0.27;
        database.add(cylinder);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.497, 0.015, 6, 40), cyan);
        ring.rotation.x = Math.PI / 2;
        ring.position.y = i * 0.27 - 0.105;
        database.add(ring);
    }
    makeGlow(database, 0, 0.2, 0, 1.9, 0.28);
    const auth = new THREE.Group();
    auth.position.set(2.08, 0.31, -2.25);
    root.add(auth);
    nodes.push(auth);
    roundedBox(auth, 1.06, 0.16, 1.02, 0, darkMetal);
    roundedBox(auth, 0.98, 0.025, 0.94, -0.095, violet);
    const shieldShape = new THREE.Shape();
    shieldShape.moveTo(0, 0.3);
    shieldShape.lineTo(0.25, 0.2);
    shieldShape.lineTo(0.21, -0.1);
    shieldShape.quadraticCurveTo(0.14, -0.25, 0, -0.32);
    shieldShape.quadraticCurveTo(-0.14, -0.25, -0.21, -0.1);
    shieldShape.lineTo(-0.25, 0.2);
    shieldShape.closePath();
    const shield = new THREE.Mesh(new THREE.ExtrudeGeometry(shieldShape, { depth: 0.04, bevelEnabled: true, bevelSegments: 1, steps: 1, bevelSize: 0.015, bevelThickness: 0.015 }), new THREE.MeshStandardMaterial({ color: 0x8d86ff, emissive: 0x7468ff, emissiveIntensity: 0.6, metalness: 0.5, roughness: 0.3 }));
    shield.rotation.x = -Math.PI / 2;
    shield.position.y = 0.13;
    auth.add(shield);
    makeGlow(auth, 0, 0.1, 0, 1.8, 0.2);
    const routes: THREE.CatmullRomCurve3[] = [];
    const paths: THREE.Vector3[][] = [
        [new THREE.Vector3(-2.52, -0.28, 0.42), new THREE.Vector3(-2.1, -0.28, 0.42), new THREE.Vector3(-2.1, -0.28, 0), new THREE.Vector3(-1.54, -0.28, 0)],
        [new THREE.Vector3(1.53, -0.63, 0.75), new THREE.Vector3(2.1, -0.63, 0.75), new THREE.Vector3(2.1, -0.63, 1.46), new THREE.Vector3(2.7, -0.63, 1.46)],
        [new THREE.Vector3(0.7, 0.24, -1.28), new THREE.Vector3(0.7, 0.24, -1.85), new THREE.Vector3(2.08, 0.24, -1.85), new THREE.Vector3(2.08, 0.24, -2.25)],
    ];
    paths.forEach((points, index) => {
        const route = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.12);
        routes.push(route);
        root.add(new THREE.Mesh(new THREE.TubeGeometry(route, 32, 0.012, 4, false), new THREE.MeshBasicMaterial({ color: index === 2 ? 0x8c78f2 : 0x2586d4, transparent: true, opacity: 0.66 })));
        root.add(new THREE.Mesh(new THREE.TubeGeometry(route, 32, 0.04, 4, false), new THREE.MeshBasicMaterial({ color: 0x2477ff, transparent: true, opacity: 0.06, depthWrite: false })));
    });
    const packets = routes.map(() => {
        const packet = new THREE.Mesh(new THREE.SphereGeometry(0.043, 8, 6), cyan);
        root.add(packet);
        return packet;
    });
    const grid = new THREE.GridHelper(14, 28, 0x285b83, 0x19314a);
    grid.position.y = -1.58;
    const gridMaterial = grid.material as THREE.Material;
    gridMaterial.transparent = true;
    gridMaterial.opacity = 0.22;
    root.add(grid);
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.007, 3, 140), new THREE.MeshBasicMaterial({ color: 0x245888, transparent: true, opacity: 0.5 }));
    orbit.rotation.x = Math.PI / 2;
    orbit.position.y = -1.53;
    root.add(orbit);
    const positions = new Float32Array(45 * 3);
    for (let i = 0; i < 45; i++) {
        const angle = i * 2.39996;
        const radius = 2.5 + (i % 7) * 0.29;
        positions[i * 3] = Math.cos(angle) * radius;
        positions[i * 3 + 1] = -0.8 + ((i * 17) % 37) * 0.085;
        positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0x77bfff, size: 0.025, transparent: true, opacity: 0.65, sizeAttenuation: true }));
    root.add(particles);
    let disposed = false;
    let failed = false;
    let visible = true;
    let manualPaused = false;
    let frame = 0;
    let lastFrame: number | null = null;
    let elapsed = 0;
    const pointer = new THREE.Vector2();
    const baseNodeY = nodes.map(node => node.position.y);
    function render() {
        if (!disposed && !failed)
            renderer.render(scene, camera);
    }
    function animate(now: number) {
        frame = 0;
        if (disposed || failed || !visible || manualPaused || document.hidden || reducedMotion.matches)
            return;
        // RAF timestamps can precede performance.now() sampled in the same frame.
        // Use only RAF's clock, and make the first frame after a resume stationary.
        const delta = lastFrame === null ? 0 : Math.min(Math.max((now - lastFrame) / 1000, 0), 0.05);
        lastFrame = now;
        elapsed += delta;
        engine.position.y = Math.sin(elapsed * 0.65) * 0.055;
        processor.rotation.y = Math.sin(elapsed * 0.2) * 0.12;
        innerCore.rotation.y = elapsed * 0.35;
        innerCore.rotation.z = elapsed * 0.16;
        nodes.forEach((node, index) => { node.position.y = baseNodeY[index] + Math.sin(elapsed * 0.7 + index * 1.8) * 0.055; });
        packets.forEach((packet, index) => {
            const progress = THREE.MathUtils.euclideanModulo(elapsed * 0.21 + index * 0.3, 1);
            routes[index].getPoint(progress, packet.position);
        });
        particles.rotation.y = elapsed * 0.012;
        root.rotation.y += (pointer.x * 0.08 - root.rotation.y) * 0.035;
        root.rotation.x += (pointer.y * 0.025 - root.rotation.x) * 0.035;
        render();
        frame = requestAnimationFrame(animate);
    }
    function syncAnimation() {
        cancelAnimationFrame(frame);
        frame = 0;
        if (disposed || failed)
            return;
        if (reducedMotion.matches) {
            root.rotation.set(0, 0, 0);
            render();
        }
        else if (manualPaused) {
            render();
        }
        else if (visible && !document.hidden) {
            lastFrame = null;
            frame = requestAnimationFrame(animate);
        }
    }
    function resize() {
        if (disposed || failed)
            return;
        const width = Math.max(container.clientWidth, 1);
        const height = Math.max(container.clientHeight, 1);
        camera.aspect = width / height;
        // Keep the outer nodes in frame on both the desktop panel and the mobile scene.
        camera.position.set(8.8, 7.1, 11.8).multiplyScalar(camera.aspect < 0.95 ? 1.08 : 1);
        camera.lookAt(0, 0.1, 0);
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
        render();
    }
    function movePointer(event: PointerEvent) {
        if (reducedMotion.matches || manualPaused || event.pointerType === 'touch')
            return;
        const rect = container.getBoundingClientRect();
        pointer.set(((event.clientX - rect.left) / rect.width - 0.5) * 2, ((event.clientY - rect.top) / rect.height - 0.5) * 2);
    }
    function resetPointer() { pointer.set(0, 0); }
    function pauseScene(event: Event) {
        manualPaused = (event as CustomEvent<boolean>).detail === true;
        syncAnimation();
    }
    function contextLost(event: Event) {
        event.preventDefault();
        failed = true;
        cancelAnimationFrame(frame);
        container.classList.add('scene-failed');
    }
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver(entries => {
        visible = entries[0]?.isIntersecting ?? true;
        syncAnimation();
    }, { rootMargin: '80px' });
    intersectionObserver.observe(container);
    container.addEventListener('pointermove', movePointer);
    container.addEventListener('pointerleave', resetPointer);
    container.addEventListener('scene-pause', pauseScene);
    renderer.domElement.addEventListener('webglcontextlost', contextLost);
    document.addEventListener('visibilitychange', syncAnimation);
    reducedMotion.addEventListener('change', syncAnimation);
    packets.forEach((packet, index) => packet.position.copy(routes[index].getPoint(index * 0.3)));
    resize();
    syncAnimation();
    container.classList.add('scene-ready');
    return () => {
        if (disposed)
            return;
        disposed = true;
        cancelAnimationFrame(frame);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        container.removeEventListener('pointermove', movePointer);
        container.removeEventListener('pointerleave', resetPointer);
        container.removeEventListener('scene-pause', pauseScene);
        document.removeEventListener('visibilitychange', syncAnimation);
        reducedMotion.removeEventListener('change', syncAnimation);
        renderer.domElement.removeEventListener('webglcontextlost', contextLost);
        const geometries = new Set<THREE.BufferGeometry>();
        const materials = new Set<THREE.Material>();
        scene.traverse(object => {
            if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points || object instanceof THREE.Sprite) {
                if ('geometry' in object)
                    geometries.add(object.geometry);
                const objectMaterials = Array.isArray(object.material) ? object.material : [object.material];
                objectMaterials.forEach(material => materials.add(material));
            }
        });
        geometries.forEach(geometry => geometry.dispose());
        materials.forEach(material => material.dispose());
        glowTexture.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        container.classList.remove('scene-ready');
    };
}
