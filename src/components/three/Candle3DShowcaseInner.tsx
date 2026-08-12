'use client';

import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { useReducedMotion } from '@/providers/ReducedMotionProvider';

export function Candle3DShowcaseInner() {
  const reduced = useReducedMotion();
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !mountRef.current) return;
    const container = mountRef.current;

    // Get dimensions synchronously — do NOT store in state (causes infinite loop)
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    // Scene
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 4);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap; // PCFSoftShadowMap is deprecated in Three.js 0.185+
    container.appendChild(renderer.domElement);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 2.5;
    controls.maxDistance = 6;
    controls.maxPolarAngle = Math.PI / 1.8;
    controls.minPolarAngle = Math.PI / 4;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.3;

    // Materials
    const waxMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfaf9f6,
      roughness: 0.85,
      metalness: 0.0,
      clearcoat: 0.4,
      clearcoatRoughness: 0.15,
      transmission: 0.12,
      thickness: 0.3,
      sheen: 0.3,
      sheenRoughness: 0.5,
    });

    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0,
      roughness: 0,
      transmission: 0.96,
      thickness: 0.12,
      ior: 1.5,
      envMapIntensity: 1.2,
    });

    const wickMaterial = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 });

    // Candle body
    const waxGeometry = new THREE.CylinderGeometry(0.6, 0.65, 2.8, 64);
    const wax = new THREE.Mesh(waxGeometry, waxMaterial);
    wax.position.y = -0.2;
    wax.castShadow = true;
    wax.receiveShadow = true;
    scene.add(wax);

    // Glass container
    const glassGeometry = new THREE.CylinderGeometry(0.78, 0.83, 3.2, 64, 1, true);
    const glass = new THREE.Mesh(glassGeometry, glassMaterial);
    glass.position.y = -0.2;
    glass.castShadow = true;
    scene.add(glass);

    // Wick
    const wickGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.4, 8);
    const wick = new THREE.Mesh(wickGeometry, wickMaterial);
    wick.position.set(0, 1.3, 0);
    scene.add(wick);

    // Flame – particle system
    const particleCount = 150;
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const lifetimes = new Float32Array(particleCount);
    const baseY = 1.5;

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 0.25;
      positions[i * 3 + 1] = baseY + Math.random() * 0.7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.25;
      sizes[i] = Math.random() * 0.12 + 0.04;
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
        uColor: { value: new THREE.Color(0xffcc33) },
      },
      vertexShader: `
        attribute float size;
        attribute float lifetime;
        uniform float uTime;
        varying float vLife;
        void main() {
          vLife = lifetime;
          vec3 pos = position;
          float flicker = sin(uTime * 12.0 + lifetime * 80.0) * 0.015;
          pos.x += flicker;
          pos.z += flicker;
          pos.y += mod(uTime * 0.6 + lifetime, 1.0) * 0.7;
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
          float alpha = smoothstep(0.5, 0.0, dist) * (1.0 - vLife * 0.4);
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
    });

    const particles = new THREE.Points(particlesGeometry, particleMaterial);
    scene.add(particles);

    // Light from flame
    const flameLight = new THREE.PointLight(0xffcc66, 2, 6, 2);
    flameLight.position.set(0, 1.7, 0);
    flameLight.castShadow = true;
    scene.add(flameLight);

    // Ambient + env
    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    const hemi = new THREE.HemisphereLight(0xffffee, 0x887766, 0.6);
    scene.add(hemi);

    // Subtle smoke particles
    const smokeCount = 40;
    const smokePositions = new Float32Array(smokeCount * 3);
    const smokeSizes = new Float32Array(smokeCount);
    const smokeLife = new Float32Array(smokeCount);
    for (let i = 0; i < smokeCount; i++) {
      smokePositions[i * 3] = (Math.random() - 0.5) * 0.3;
      smokePositions[i * 3 + 1] = baseY + 0.5 + Math.random() * 1.5;
      smokePositions[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
      smokeSizes[i] = Math.random() * 0.2 + 0.1;
      smokeLife[i] = Math.random();
    }
    const smokeGeo = new THREE.BufferGeometry();
    smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePositions, 3));
    smokeGeo.setAttribute('size', new THREE.BufferAttribute(smokeSizes, 1));
    smokeGeo.setAttribute('lifetime', new THREE.BufferAttribute(smokeLife, 1));
    const smokeMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(0x333333) } },
      vertexShader: `
        attribute float size; attribute float lifetime; uniform float uTime; varying float vLife; varying float vAlpha;
        void main(){ vLife=lifetime; vec3 pos=position; pos.y+=mod(uTime*0.3+lifetime,2.0)*1.5; pos.x+=sin(uTime*2.0+lifetime*10.0)*0.02; vec4 mv=modelViewMatrix*vec4(pos,1.0); gl_PointSize=size*(200.0/-mv.z); vAlpha=smoothstep(2.0,0.0,pos.y-1.5); gl_Position=projectionMatrix*mv; }
      `,
      fragmentShader: `uniform vec3 uColor; varying float vAlpha; void main(){ float d=length(gl_PointCoord-0.5); float a=smoothstep(0.5,0.0,d)*vAlpha*0.15; gl_FragColor=vec4(uColor,a); }`,
    });
    const smoke = new THREE.Points(smokeGeo, smokeMat);
    scene.add(smoke);

    // Animation loop — use RAF directly, not GSAP ticker (avoids coupling)
    let animId: number;
    let frame = 0;
    function animate() {
      animId = requestAnimationFrame(animate);
      frame++;
      controls.update();
      particleMaterial.uniforms.uTime.value = frame * 0.016;
      smokeMat.uniforms.uTime.value = frame * 0.016;
      flameLight.intensity = 1.5 + Math.sin(frame * 0.04) * 0.5;
      renderer.render(scene, camera);
    }
    animate();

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
      controls.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reduced]); // ← Only depend on `reduced`, not `size` — prevents infinite loop

  return <div ref={mountRef} className="w-full h-full rounded-2xl" aria-hidden="true" />;
}