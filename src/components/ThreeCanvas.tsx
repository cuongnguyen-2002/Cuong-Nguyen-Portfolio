import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    
    // 1. Initialize Scene, Camera, and Renderer
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Subtle foggy background matches our monochrome universe theme
    scene.background = new THREE.Color(0x030303); // Deep dark space black
    scene.fog = new THREE.FogExp2(0x030303, 0.01);

    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 200);
    camera.position.z = 50;
    camera.position.y = 10;
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 2. Add Background Deep Universe Starfield (Distant small white stars)
    const starCount = 600;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 180;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 180;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 180;
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));

    // Create a beautiful glowing white star particle texture
    const starCanvas = document.createElement('canvas');
    starCanvas.width = 16;
    starCanvas.height = 16;
    const starCtx = starCanvas.getContext('2d');
    if (starCtx) {
      const gradient = starCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.3, 'rgba(255, 255, 255, 0.8)');
      gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.2)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      starCtx.fillStyle = gradient;
      starCtx.fillRect(0, 0, 16, 16);
    }
    const starTexture = new THREE.CanvasTexture(starCanvas);
    const starMaterial = new THREE.PointsMaterial({
      size: 0.5,
      map: starTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const backgroundStars = new THREE.Points(starGeometry, starMaterial);
    scene.add(backgroundStars);

    // 3. Add Ambient Glowing Constellation (Foreground floating white nodes)
    const particleCount = 120;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities: number[] = [];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 100;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60 + 5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 100;

      // Random slow drift speeds
      velocities.push(
        (Math.random() - 0.5) * 0.015,
        (Math.random() - 0.5) * 0.01,
        (Math.random() - 0.5) * 0.015
      );
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Foreground bold glowing circle texture programmatically
    const nodeCanvas = document.createElement('canvas');
    nodeCanvas.width = 16;
    nodeCanvas.height = 16;
    const nodeCtx = nodeCanvas.getContext('2d');
    if (nodeCtx) {
      const gradient = nodeCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.9)'); 
      gradient.addColorStop(0.5, 'rgba(250, 250, 250, 0.3)'); 
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      nodeCtx.fillStyle = gradient;
      nodeCtx.fillRect(0, 0, 16, 16);
    }

    const nodeTexture = new THREE.CanvasTexture(nodeCanvas);
    const nodeMaterial = new THREE.PointsMaterial({
      size: 1.2,
      map: nodeTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particleSystem = new THREE.Points(particleGeometry, nodeMaterial);
    scene.add(particleSystem);

    // 4. Dynamic Lines Connecting Node Elements (Silver Starlinks)
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xffffff, // Pure White
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    });

    let lineGeometry = new THREE.BufferGeometry();
    let lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lineSegments);

    // 5. Subtle Orbital Rings instead of cybergrid
    const ringsGroup = new THREE.Group();
    for (let r = 1; r <= 3; r++) {
      const ringGeom = new THREE.RingGeometry(r * 25, r * 25 + 0.15, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.02,
      });
      const ringMesh = new THREE.Mesh(ringGeom, ringMat);
      ringMesh.rotation.x = Math.PI / 2;
      ringsGroup.add(ringMesh);
    }
    ringsGroup.position.y = -15;
    scene.add(ringsGroup);

    // 6. Faint coordinate axes or center glowing orb for cosmic scale
    const centerGeom = new THREE.SphereGeometry(1, 16, 16);
    const centerMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.1,
    });
    const centerOrb = new THREE.Mesh(centerGeom, centerMat);
    scene.add(centerOrb);

    // 7. Light source
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(0, 40, 20);
    scene.add(directionalLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.25);
    scene.add(ambientLight);

    // Mouse interactive tracker
    const handleMouseMove = (event: MouseEvent) => {
      // Standardized normalized mouse positions (-1 to +1)
      mouseRef.current.targetX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.targetY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 8. Responsive Resize Observer to handle viewport scaling
    let resizeTimeout: ReturnType<typeof setTimeout> | undefined;
    
    const resizeObserver = new ResizeObserver((entries) => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      
      resizeTimeout = setTimeout(() => {
        for (let entry of entries) {
          const width = Math.floor(entry.contentRect.width);
          const height = Math.floor(entry.contentRect.height);
          
          if (rendererRef.current && cameraRef.current) {
            cameraRef.current.aspect = width / height;
            cameraRef.current.updateProjectionMatrix();
            rendererRef.current.setSize(width, height);
          }
        }
      }, 50);
    });

    resizeObserver.observe(container);

    // 9. Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const time = clock.getElapsedTime();

      // Ease mouse updates (inertial damping)
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 3 * delta;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 3 * delta;

      // Rotate universe background starfields slowly
      backgroundStars.rotation.y = time * 0.003;
      backgroundStars.rotation.x = time * 0.001;

      // Rotate orbital rings
      ringsGroup.rotation.y = -time * 0.005;

      // Animate and update connection node geometries
      const geomPositions = particleGeometry.attributes.position.array as Float32Array;

      // Store pairs that are close enough
      const linePositions: number[] = [];

      for (let i = 0; i < particleCount; i++) {
        // Apply individual drifting movement
        geomPositions[i * 3] += velocities[i * 3] * 60 * delta;
        geomPositions[i * 3 + 1] += velocities[i * 3 + 1] * 60 * delta;
        geomPositions[i * 3 + 2] += velocities[i * 3 + 2] * 60 * delta;

        // Bounce inside boundaries gracefully
        if (Math.abs(geomPositions[i * 3]) > 50) velocities[i * 3] *= -1;
        if (Math.abs(geomPositions[i * 3 + 1]) > 30) velocities[i * 3 + 1] *= -1;
        if (Math.abs(geomPositions[i * 3 + 2]) > 50) velocities[i * 3 + 2] *= -1;

        // Dynamic links connection checking
        const xi = geomPositions[i * 3];
        const yi = geomPositions[i * 3 + 1];
        const zi = geomPositions[i * 3 + 2];

        // Compare against subsequent particles
        for (let j = i + 1; j < particleCount; j++) {
          const xj = geomPositions[j * 3];
          const yj = geomPositions[j * 3 + 1];
          const zj = geomPositions[j * 3 + 2];

          const dx = xi - xj;
          const dy = yi - yj;
          const dz = zi - zj;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          // Connect nodes within specific distance range
          if (dist < 14) {
            linePositions.push(xi, yi, zi, xj, yj, zj);
          }
        }
      }

      particleGeometry.attributes.position.needsUpdate = true;

      // Update line segments object safely
      scene.remove(lineSegments);
      lineSegments.geometry.dispose();

      const newLineGeom = new THREE.BufferGeometry();
      newLineGeom.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      lineSegments = new THREE.LineSegments(newLineGeom, lineMaterial);
      scene.add(lineSegments);

      // Camera responds elegantly to mouse movement (gravitational perspective skew)
      camera.position.x = mouseRef.current.x * 15;
      camera.position.y = 10 + mouseRef.current.y * 5;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // 10. Proper Resource Garbage Collection on Unmount
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      resizeObserver.disconnect();
      if (resizeTimeout) clearTimeout(resizeTimeout);
      cancelAnimationFrame(animationFrameId);

      // Dispose geometries & materials
      starGeometry.dispose();
      starMaterial.dispose();
      particleGeometry.dispose();
      nodeMaterial.dispose();
      lineMaterial.dispose();
      lineSegments.geometry.dispose();
      centerGeom.dispose();
      centerMat.dispose();
      starTexture.dispose();
      nodeTexture.dispose();
      
      ringsGroup.children.forEach(c => {
        if (c instanceof THREE.Mesh) {
          c.geometry.dispose();
          c.material.dispose();
        }
      });

      directionalLight.dispose();

      // Remove canvas
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      id="three-canvas-container" 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full -z-10 bg-zinc-950 pointer-events-none select-none overflow-hidden"
    />
  );
}
