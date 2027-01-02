import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Lightweight interactive network globe for the hero.
 * Tracks pointer movement through the hero without intercepting clicks,
 * and suspends its render loop while the hero is off-screen.
 */
export default function HeroNetwork() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 10;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'low-power'
      });
    } catch (error) {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5));
    renderer.setClearColor(0x000000, 0);

    const globe = new THREE.Group();
    scene.add(globe);

    const radius = isMobile ? 2.05 : 2.35;
    const count = isMobile ? 46 : 82;
    const positions = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i += 1) {
      const y = 1 - (i / (count - 1)) * 2;
      const ringRadius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      positions.push(
        Math.cos(theta) * ringRadius * radius,
        y * radius,
        Math.sin(theta) * ringRadius * radius
      );
    }

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    const nodeMaterial = new THREE.PointsMaterial({
      color: 0x8bd9e8,
      size: isMobile ? 0.055 : 0.065,
      transparent: true,
      opacity: 0.88,
      sizeAttenuation: true,
      depthWrite: false
    });
    globe.add(new THREE.Points(nodeGeometry, nodeMaterial));

    // Connect nearby points to create a geodesic data-network mesh.
    const edges = [];
    for (let i = 0; i < count; i += 1) {
      const a = new THREE.Vector3(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
      const neighbours = [];
      for (let j = i + 1; j < count; j += 1) {
        const b = new THREE.Vector3(positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]);
        const distance = a.distanceTo(b);
        if (distance < radius * 0.62) neighbours.push({ index: j, distance });
      }
      neighbours.sort((left, right) => left.distance - right.distance);
      neighbours.slice(0, 3).forEach(({ index }) => {
        edges.push(...positions.slice(i * 3, i * 3 + 3), ...positions.slice(index * 3, index * 3 + 3));
      });
    }

    const edgeGeometry = new THREE.BufferGeometry();
    edgeGeometry.setAttribute('position', new THREE.Float32BufferAttribute(edges, 3));
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x55bfd4,
      transparent: true,
      opacity: 0.24,
      depthWrite: false
    });
    globe.add(new THREE.LineSegments(edgeGeometry, edgeMaterial));

    // Three orbital paths give the globe a layered, connected-tech feel.
    const orbitMaterial = new THREE.LineBasicMaterial({
      color: 0xc58a55,
      transparent: true,
      opacity: 0.62,
      depthWrite: false
    });
    const orbitSpecs = [
      { x: 0, y: 0, z: 0.18, start: 0, end: Math.PI * 2 },
      { x: Math.PI / 2.7, y: 0.2, z: 0, start: 0, end: Math.PI * 2 },
      { x: 0.25, y: Math.PI / 2.5, z: 0.35, start: 0, end: Math.PI * 2 }
    ];
    orbitSpecs.forEach((spec, index) => {
      const curve = new THREE.EllipseCurve(0, 0, radius * (1.04 + index * 0.025), radius * (0.48 + index * 0.06), spec.start, spec.end);
      const points = curve.getPoints(120).map((point) => new THREE.Vector3(point.x, point.y, 0));
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const orbit = new THREE.LineLoop(geometry, orbitMaterial);
      orbit.rotation.set(spec.x, spec.y, spec.z);
      globe.add(orbit);
    });

    // A few brighter data beacons punctuate the network.
    const beaconGeometry = new THREE.SphereGeometry(0.045, 8, 8);
    const beaconMaterial = new THREE.MeshBasicMaterial({ color: 0xe8b17d });
    [4, 17, 31, 48, 63, 76].filter((index) => index < count).forEach((index) => {
      const beacon = new THREE.Mesh(beaconGeometry, beaconMaterial);
      beacon.position.set(positions[index * 3], positions[index * 3 + 1], positions[index * 3 + 2]);
      globe.add(beacon);
    });

    let width = 0;
    let height = 0;
    const resize = () => {
      width = host.clientWidth;
      height = host.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.position.z = 10;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      // Keep the globe around the person/video, away from the headline.
      const visibleWorldWidth = 2 * 10 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect;
      globe.position.set(visibleWorldWidth * (isMobile ? 0.02 : 0.225), isMobile ? -0.15 : 0.05, 0);
      globe.scale.setScalar(isMobile ? 0.76 : 1);
      renderer.render(scene, camera);
    };

    let targetX = -0.12;
    let targetY = 0.18;
    let frame = 0;
    let lastFrame = 0;
    let visible = true;
    const onPointerMove = (event) => {
      const bounds = host.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / Math.max(bounds.width, 1);
      const y = (event.clientY - bounds.top) / Math.max(bounds.height, 1);
      targetY = (x - 0.5) * 0.72;
      targetX = (y - 0.5) * 0.42;
    };
    const onPointerLeave = () => {
      targetX = -0.12;
      targetY = 0.18;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reducedMotion && !frame) frame = requestAnimationFrame(animate);
    }, { threshold: 0.02 });
    observer.observe(host);

    const animate = (time) => {
      frame = 0;
      if (!visible) return;
      if (time - lastFrame < (isMobile ? 40 : 28)) {
        frame = requestAnimationFrame(animate);
        return;
      }
      lastFrame = time;
      globe.rotation.y += reducedMotion ? 0 : 0.0018;
      globe.rotation.x += (targetX - globe.rotation.x) * 0.025;
      globe.rotation.y += (targetY - globe.rotation.y) * 0.025;
      renderer.render(scene, camera);
      if (!reducedMotion) frame = requestAnimationFrame(animate);
    };

    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave, { passive: true });
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    if (!reducedMotion) frame = requestAnimationFrame(animate);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      edgeGeometry.dispose();
      edgeMaterial.dispose();
      orbitMaterial.dispose();
      beaconGeometry.dispose();
      beaconMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-network-canvas" aria-hidden="true" />;
}
