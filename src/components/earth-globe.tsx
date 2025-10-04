'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { HazardZone } from '@/types/meteor-madness';

interface EarthGlobeProps {
  hazardZones: HazardZone[];
  onZoneClick?: (zone: HazardZone) => void;
  highlightedZoneId?: string | null;
  showFireballs?: boolean;
  fireballData?: Array<{ lat: number; lon: number; energy: number; date: string }>;
}

export function EarthGlobe({ hazardZones, onZoneClick, highlightedZoneId, showFireballs, fireballData }: EarthGlobeProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  
  const stateRef = useRef({
    renderer: null as THREE.WebGLRenderer | null,
    scene: new THREE.Scene(),
    camera: new THREE.PerspectiveCamera(50, 1, 0.1, 1000),
    controls: null as OrbitControls | null,
    earth: null as THREE.Mesh | null,
    atmosphere: null as THREE.Mesh | null,
    clouds: null as THREE.Mesh | null,
    hazardMarkers: new Map<string, THREE.Mesh>(),
    fireballMarkers: [] as THREE.Points[],
    raycaster: new THREE.Raycaster(),
    mouse: new THREE.Vector2(),
  }).current;

  useEffect(() => {
    if (!mountRef.current || stateRef.renderer) return;

    const { scene, camera } = stateRef;

    // Setup renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    mountRef.current.appendChild(renderer.domElement);
    stateRef.renderer = renderer;

    // Setup camera
    camera.position.set(0, 0, 250);
    camera.lookAt(0, 0, 0);

    // Setup controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 120;
    controls.maxDistance = 400;
    controls.enablePan = false;
    stateRef.controls = controls;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 1.0);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);

    const backLight = new THREE.DirectionalLight(0x4488ff, 0.3);
    backLight.position.set(-5, -3, -5);
    scene.add(backLight);

    // Create Earth
    const earthGeometry = new THREE.SphereGeometry(50, 64, 64);
    
    // Earth material with texture
    const earthMaterial = new THREE.MeshPhongMaterial({
      color: 0x2233ff,
      emissive: 0x112244,
      shininess: 5,
      specular: 0x333333,
    });

    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    scene.add(earth);
    stateRef.earth = earth;

    // Add atmosphere glow
    const atmosphereGeometry = new THREE.SphereGeometry(52, 64, 64);
    const atmosphereMaterial = new THREE.MeshPhongMaterial({
      color: 0x4488ff,
      transparent: true,
      opacity: 0.15,
      side: THREE.BackSide,
    });
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    scene.add(atmosphere);
    stateRef.atmosphere = atmosphere;

    // Add clouds layer
    const cloudsGeometry = new THREE.SphereGeometry(50.5, 64, 64);
    const cloudsMaterial = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.2,
    });
    const clouds = new THREE.Mesh(cloudsGeometry, cloudsMaterial);
    scene.add(clouds);
    stateRef.clouds = clouds;

    // Add stars background
    const starsGeometry = new THREE.BufferGeometry();
    const starsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 1,
      transparent: true,
    });

    const starsVertices = [];
    for (let i = 0; i < 10000; i++) {
      const x = (Math.random() - 0.5) * 2000;
      const y = (Math.random() - 0.5) * 2000;
      const z = (Math.random() - 0.5) * 2000;
      starsVertices.push(x, y, z);
    }

    starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);

    // Handle mouse move for hover
    const handleMouseMove = (event: MouseEvent) => {
      if (!mountRef.current) return;
      const rect = mountRef.current.getBoundingClientRect();
      stateRef.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      stateRef.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    // Handle click
    const handleClick = () => {
      stateRef.raycaster.setFromCamera(stateRef.mouse, camera);
      const intersects = stateRef.raycaster.intersectObjects(Array.from(stateRef.hazardMarkers.values()));
      
      if (intersects.length > 0 && onZoneClick) {
        const marker = intersects[0].object;
        const zone = hazardZones.find(z => z.id === marker.userData.zoneId);
        if (zone) onZoneClick(zone);
      }
    };

    renderer.domElement.addEventListener('mousemove', handleMouseMove);
    renderer.domElement.addEventListener('click', handleClick);

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      // Rotate Earth slowly
      if (stateRef.earth) {
        stateRef.earth.rotation.y += 0.001;
      }
      
      // Rotate clouds slightly faster
      if (stateRef.clouds) {
        stateRef.clouds.rotation.y += 0.0012;
      }

      // Check for hover
      stateRef.raycaster.setFromCamera(stateRef.mouse, camera);
      const intersects = stateRef.raycaster.intersectObjects(Array.from(stateRef.hazardMarkers.values()));
      
      if (intersects.length > 0) {
        const zoneId = intersects[0].object.userData.zoneId;
        if (hoveredZone !== zoneId) {
          setHoveredZone(zoneId);
        }
      } else if (hoveredZone !== null) {
        setHoveredZone(null);
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current || !stateRef.renderer) return;
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      stateRef.renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('mousemove', handleMouseMove);
      renderer.domElement.removeEventListener('click', handleClick);
      controls.dispose();
      if (mountRef.current && renderer.domElement.parentElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // Update hazard markers
  useEffect(() => {
    if (!stateRef.scene) return;

    // Remove old markers
    stateRef.hazardMarkers.forEach(marker => {
      stateRef.scene.remove(marker);
      marker.geometry.dispose();
      (marker.material as THREE.Material).dispose();
    });
    stateRef.hazardMarkers.clear();

    // Add new markers
    hazardZones.forEach(zone => {
      const { lat, lng } = zone.coordinates;
      
      // Convert lat/lng to 3D position
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lng + 180) * (Math.PI / 180);
      const radius = 51; // slightly above Earth surface

      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);

      // Create marker
      const markerGeometry = new THREE.SphereGeometry(zone.radius / 200, 16, 16);
      const markerMaterial = new THREE.MeshBasicMaterial({
        color: zone.riskLevel === 'high' ? 0xff0000 : zone.riskLevel === 'medium' ? 0xffa500 : 0xffff00,
        transparent: true,
        opacity: 0.7,
      });

      const marker = new THREE.Mesh(markerGeometry, markerMaterial);
      marker.position.set(x, y, z);
      marker.userData.zoneId = zone.id;
      
      stateRef.scene.add(marker);
      stateRef.hazardMarkers.set(zone.id, marker);

      // Add pulse ring for high-risk zones
      if (zone.riskLevel === 'high') {
        const ringGeometry = new THREE.RingGeometry(zone.radius / 150, zone.radius / 140, 32);
        const ringMaterial = new THREE.MeshBasicMaterial({
          color: 0xff0000,
          transparent: true,
          opacity: 0.5,
          side: THREE.DoubleSide,
        });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.position.set(x, y, z);
        ring.lookAt(0, 0, 0);
        stateRef.scene.add(ring);
      }
    });
  }, [hazardZones]);

  // Update highlighted zone
  useEffect(() => {
    stateRef.hazardMarkers.forEach((marker, id) => {
      const material = marker.material as THREE.MeshBasicMaterial;
      const isHighlighted = id === highlightedZoneId || id === hoveredZone;
      material.opacity = isHighlighted ? 1.0 : 0.7;
      const scale = isHighlighted ? 1.5 : 1.0;
      marker.scale.set(scale, scale, scale);
    });
  }, [highlightedZoneId, hoveredZone]);

  // Add fireball markers
  useEffect(() => {
    if (!stateRef.scene || !showFireballs || !fireballData) return;

    // Remove old fireball markers
    stateRef.fireballMarkers.forEach(marker => {
      stateRef.scene.remove(marker);
      marker.geometry.dispose();
      (marker.material as THREE.Material).dispose();
    });
    stateRef.fireballMarkers = [];

    // Add new fireball markers
    const positions: number[] = [];
    const colors: number[] = [];
    const sizes: number[] = [];

    fireballData.forEach(fireball => {
      const { lat, lon, energy } = fireball;
      
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      const radius = 51.5;

      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const y = radius * Math.cos(phi);
      const z = radius * Math.sin(phi) * Math.sin(theta);

      positions.push(x, y, z);
      
      // Color based on energy
      const color = new THREE.Color();
      if (energy > 1) {
        color.setHex(0xff0000); // red for high energy
      } else if (energy > 0.1) {
        color.setHex(0xff8800); // orange for medium
      } else {
        color.setHex(0xffff00); // yellow for low
      }
      colors.push(color.r, color.g, color.b);
      
      sizes.push(Math.min(5, Math.log(energy + 1) * 2));
    });

    if (positions.length > 0) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
      geometry.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1));

      const material = new THREE.PointsMaterial({
        size: 2,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        sizeAttenuation: true,
      });

      const points = new THREE.Points(geometry, material);
      stateRef.scene.add(points);
      stateRef.fireballMarkers.push(points);
    }
  }, [showFireballs, fireballData]);

  return (
    <div ref={mountRef} className="w-full h-full">
      {hoveredZone && (
        <div className="absolute top-4 left-4 bg-black/80 text-white p-3 rounded-lg pointer-events-none z-10">
          <p className="font-semibold">
            {hazardZones.find(z => z.id === hoveredZone)?.asteroidData?.name || 'Hazard Zone'}
          </p>
          <p className="text-sm">
            Risk: {hazardZones.find(z => z.id === hoveredZone)?.riskLevel.toUpperCase()}
          </p>
        </div>
      )}
    </div>
  );
}
