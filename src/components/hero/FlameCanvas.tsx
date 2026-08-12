'use client';

import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '@/providers/ReducedMotionProvider';

export function FlameCanvas({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !mountRef.current) return;
    const container = mountRef.current;
    const width = container.clientWidth || 300;
    const height = container.clientHeight || 500;

    // Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Candle body (simple cylinder)
    const waxGeometry = new THREE.CylinderGeometry(0.6, 0.65, 2.8, 32);
    const waxMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfaf9f6,
      roughness: 0.9,
      metalness: 0.0,
      clearcoat: 0.3,
      clearcoatRoughness: 0.2,
      transmission: 0.1,
      thickness: 0.2,
    });
    const wax = new THREE.Mesh(waxGeometry, waxMaterial);
    wax.position.y = -0.2;
    scene.add(wax);

    // Glass container
    const glassGeometry = new THREE.CylinderGeometry(0.75, 0.8, 3.2, 32, 1, true);
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0,
      roughness: 0,
      transmission: 0.95,
      thickness: 0.1,
      ior: 1.5,
      envMapIntensity: 1,
    });
    const glass = new THREE.Mesh(glassGeometry, glassMaterial);
    glass.position.y = -0.2;
    scene.add(glass);

    // Flame – particle system
    const particleCount = 120;
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const lifetimes = new Float32Array(particleCount);
    const baseY = 1.3;

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 0.3;
      positions[i * 3 + 1] = baseY + Math.random() * 0.8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
      sizes[i] = Math.random() * 0.15 + 0.05;
      lifetimes[i] = Math.random();
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
    particlesGeometry.setAttribute('lifetime', new THREE.BufferAttribute(lifetimes, 1));

    const particleMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color(0xffd700) },
      },
      vertexShader: `
        attribute float size;
        attribute float lifetime;
        uniform float uTime;
        varying float vLife;
        void main() {
          vLife = lifetime;
          vec3 pos = position;
          // flicker
          float flicker = sin(uTime * 10.0 + lifetime * 100.0) * 0.02;
          pos.x += flicker;
          pos.z += flicker;
          // rise
          pos.y += mod(uTime * 0.5 + lifetime, 1.0) * 0.8;
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying float vLife;
        void main() {
          float dist = length(gl_PointCoord - 0.5);
          float alpha = smoothstep(0.5, 0.0, dist) * (1.0 - vLife * 0.5);
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });

    const particles = new THREE.Points(particlesGeometry, particleMaterial);
    scene.add(particles);

    // Light from flame
    const flameLight = new THREE.PointLight(0xffcc66, 1.5, 5, 2);
    flameLight.position.set(0, 1.6, 0);
    scene.add(flameLight);

    // Ambient
    scene.add(new THREE.AmbientLight(0xffffff, 0.3));

    // Animation loop
    let frame = 0;
    let animId: number;
    function animate() {
      animId = requestAnimationFrame(animate);
      frame++;
      particleMaterial.uniforms.uTime.value = frame * 0.016;
      flameLight.intensity = 1.2 + Math.sin(frame * 0.05) * 0.3;
      renderer.render(scene, camera);
    }
    animate();

    // Resize
    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reduced]);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}