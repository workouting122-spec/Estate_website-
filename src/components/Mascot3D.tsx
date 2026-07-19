import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export default function Mascot3D({ mode = 'home' }: { mode?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [hovered, setHovered] = useState<boolean>(false);
  const hoveredRef = useRef<boolean>(false);

  const activeModeRef = useRef<string>(mode);
  const cursorPosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    activeModeRef.current = mode;
  }, [mode]);

  // Keep references to animate objects in the frame loop
  const mascotGroupRef = useRef<THREE.Group | null>(null);
  const targetRotation = useRef({ x: 0, y: 0 });
  const currentRotation = useRef({ x: 0, y: 0 });
  const scrollOffset = useRef<number>(0);
  const lastScrollTop = useRef<number>(0);
  const scalePulse = useRef<number>(1);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // 1. Create Scene
    const scene = new THREE.Scene();

    // 2. Create Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 6;

    // 3. Create Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    containerRef.current.appendChild(renderer.domElement);

    // 4. Create Group for Mascot
    const mascotGroup = new THREE.Group();
    scene.add(mascotGroup);
    mascotGroupRef.current = mascotGroup;

    // 5. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // Cyan key light
    const cyanLight = new THREE.DirectionalLight(0x4fd8e0, 1.8);
    cyanLight.position.set(-4, 3, 4);
    scene.add(cyanLight);

    // Gold accent light
    const goldLight = new THREE.DirectionalLight(0xc9a227, 2.2);
    goldLight.position.set(4, -2, 3);
    scene.add(goldLight);

    // Subtle front fill light
    const fillLight = new THREE.PointLight(0xffffff, 0.8, 10);
    fillLight.position.set(0, 0, 5);
    scene.add(fillLight);

    // 6. Loaded Model Reference / Path Config
    // Load the real custom 3D character model.
    const MODEL_URL = '/assets/mycharacter.gltf';

    // Workaround for createImageBitmap bug in sandboxed/iframe environments:
    // Temporarily disable window.createImageBitmap so GLTFLoader falls back to standard TextureLoader/ImageLoader.
    const originalCreateImageBitmap = window.createImageBitmap;
    if (originalCreateImageBitmap) {
      try {
        // @ts-ignore
        window.createImageBitmap = undefined;
      } catch (e) {
        console.warn('Could not temporarily disable window.createImageBitmap:', e);
      }
    }

    const restoreCreateImageBitmap = () => {
      if (originalCreateImageBitmap && window.createImageBitmap === undefined) {
        try {
          window.createImageBitmap = originalCreateImageBitmap;
        } catch (e) {
          console.warn('Could not restore window.createImageBitmap:', e);
        }
      }
    };

    const loader = new GLTFLoader();
    
    loader.load(
      MODEL_URL,
      (gltf) => {
        restoreCreateImageBitmap();
        setLoading(false);
        setLoadError(false);
        gltf.scene.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        // Center and scale the imported GLTF model based on bounding box
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const center = box.getCenter(new THREE.Vector3());
        const size = box.getSize(new THREE.Vector3());

        console.log('Mascot 3D model loaded successfully! Bounding box size:', size);

        // Auto-scale
        const maxDim = Math.max(size.x, size.y, size.z);
        const targetScale = maxDim > 0 ? 2.4 / maxDim : 1;
        gltf.scene.scale.set(targetScale, targetScale, targetScale);

        // Recompute center after scaling to ensure perfect alignment
        box.setFromObject(gltf.scene);
        box.getCenter(center);
        gltf.scene.position.sub(center); // Center the scene

        mascotGroup.add(gltf.scene);
      },
      (xhr) => {
        // Optional progress monitoring
      },
      (error) => {
        restoreCreateImageBitmap();
        console.error('CRITICAL: Failed to load the 3D model from ' + MODEL_URL + ':', error);
        setLoading(false);
        setLoadError(true);
      }
    );

    // 7. Event Listeners for Cursor Interactivity
    const handleMouseMove = (e: MouseEvent) => {
      // Standardize coordinates from -1 to 1 and store in ref
      cursorPosition.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      cursorPosition.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const st = window.pageYOffset || document.documentElement.scrollTop;
      const speed = st - lastScrollTop.current;
      
      // Accelerate spin on scroll (modulated by active scrollTorque param)
      scrollOffset.current += speed * 0.005 * params.scrollTorque;
      
      // Responsive tilt based on scroll speed
      targetRotation.current.x += Math.min(Math.max(speed * 0.003 * params.scrollTorque, -0.4), 0.4);
      
      lastScrollTop.current = st <= 0 ? 0 : st;
    };

    // Track button hover reactions globally with ref for performance
    const handleHoverStart = () => {
      setHovered(true);
      hoveredRef.current = true;
    };
    const handleHoverEnd = () => {
      setHovered(false);
      hoveredRef.current = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Find and attach event listeners to interactive elements for scale-pulse
    const attachHoverListeners = () => {
      const elements = document.querySelectorAll('a, button, [data-hover-mascot="true"]');
      elements.forEach((el) => {
        el.addEventListener('mouseenter', handleHoverStart);
        el.addEventListener('mouseleave', handleHoverEnd);
      });
    };

    // Periodically search for new elements as routes change
    const hoverInterval = setInterval(attachHoverListeners, 1500);
    attachHoverListeners();

    // 8. Frame Loop Animation
    let animationFrameId: number;
    const clock = new THREE.Clock();

    // Cumulative parameters for continuous rotation and swaying (prevents backwards-spinning on mode change)
    let accumulatedSpin = 0;
    let accumulatedFloat = 0;
    let accumulatedYPan = 0;
    let accumulatedSway = 0;

    // Smooth active parameter states (initialised with baseline Home mode values)
    const params = {
      spinSpeed: 0.15,
      baseLean: 0.0,
      cursorSensX: 0.45,
      cursorSensY: 0.3,
      scrollTorque: 1.0,
      floatAmp: 0.15,
      floatSpeed: 1.5,
      yPanAmp: 0.0,
      yPanSpeed: 0.0,
      swayAmp: 0.0,
      swaySpeed: 0.0,
      fixedYOffset: 0.0
    };

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();
      const delta = Math.min(clock.getDelta(), 0.1); // Cap delta to prevent huge jumps on lag

      // Mode configuration mapper driven by activeTab
      const currentMode = activeModeRef.current;
      const target = {
        spinSpeed: 0.15,
        baseLean: 0.0,
        cursorSensX: 0.45,
        cursorSensY: 0.3,
        scrollTorque: 1.0,
        floatAmp: 0.15,
        floatSpeed: 1.5,
        yPanAmp: 0.0,
        yPanSpeed: 0.0,
        swayAmp: 0.0,
        swaySpeed: 0.0,
        fixedYOffset: 0.0
      };

      /*
        Animation Mode Configuration (Per-Page Movement Personality):
        - home (Home Page): baseline, slow idle rotation + float, cursor tilt, scroll torque.
        - properties (Listings Page): "scanning listings" side-to-side Y pan, faster idle spin, reduced scroll torque to prevent wild spinning.
        - property-detail (Details Page): calmer "presenting" pose, slight forward lean, stronger cursor follow.
        - about (About Us): confident symmetric rocking sway, no full rotation.
        - services (Services): idle rotation + brief emissive & scale pulse bursts every 3s.
        - contact (Contact Page): slightly rotated left (towards contact form), normal cursor tilt on top.
      */
      if (currentMode === 'properties') {
        target.spinSpeed = 0.25;
        target.scrollTorque = 0.15;
        target.yPanAmp = 0.35;
        target.yPanSpeed = 0.8;
      } else if (currentMode === 'property-detail') {
        target.spinSpeed = 0.04;
        target.baseLean = 0.22;
        target.cursorSensX = 0.72;
        target.cursorSensY = 0.48;
        target.floatAmp = 0.08;
        target.floatSpeed = 1.0;
      } else if (currentMode === 'about') {
        target.spinSpeed = 0.0;
        target.cursorSensX = 0.25;
        target.cursorSensY = 0.15;
        target.floatAmp = 0.08;
        target.floatSpeed = 0.8;
        target.swayAmp = 0.3;
        target.swaySpeed = 0.5;
      } else if (currentMode === 'services') {
        target.spinSpeed = 0.12;
      } else if (currentMode === 'contact') {
        target.spinSpeed = 0.12;
        target.floatAmp = 0.12;
        target.floatSpeed = 1.2;
        target.fixedYOffset = -0.5; // subtle tilt left towards form
      }

      // Smoothly interpolate current parameter states towards target values over ~1 second
      const lerpFactor = 0.05;
      params.spinSpeed += (target.spinSpeed - params.spinSpeed) * lerpFactor;
      params.baseLean += (target.baseLean - params.baseLean) * lerpFactor;
      params.cursorSensX += (target.cursorSensX - params.cursorSensX) * lerpFactor;
      params.cursorSensY += (target.cursorSensY - params.cursorSensY) * lerpFactor;
      params.scrollTorque += (target.scrollTorque - params.scrollTorque) * lerpFactor;
      params.floatAmp += (target.floatAmp - params.floatAmp) * lerpFactor;
      params.floatSpeed += (target.floatSpeed - params.floatSpeed) * lerpFactor;
      params.yPanAmp += (target.yPanAmp - params.yPanAmp) * lerpFactor;
      params.yPanSpeed += (target.yPanSpeed - params.yPanSpeed) * lerpFactor;
      params.swayAmp += (target.swayAmp - params.swayAmp) * lerpFactor;
      params.swaySpeed += (target.swaySpeed - params.swaySpeed) * lerpFactor;
      params.fixedYOffset += (target.fixedYOffset - params.fixedYOffset) * lerpFactor;

      // Accumulate phases based on dynamic speeds
      accumulatedSpin += delta * params.spinSpeed;
      accumulatedFloat += delta * params.floatSpeed;
      accumulatedYPan += delta * params.yPanSpeed;
      accumulatedSway += delta * params.swaySpeed;

      // Update cursor follow head rotations
      targetRotation.current.y = cursorPosition.current.x * params.cursorSensX;
      targetRotation.current.x = -cursorPosition.current.y * params.cursorSensY;

      // Smooth inertia rotation interpolation
      currentRotation.current.x += (targetRotation.current.x - currentRotation.current.x) * 0.08;
      currentRotation.current.y += (targetRotation.current.y - currentRotation.current.y) * 0.08;

      // Reset scroll accumulated tilt slowly back to normal
      targetRotation.current.x *= 0.95;

      // Periodic brief scale/glow pulse every 3 seconds for Services tab
      let servicesPulse = 0;
      if (currentMode === 'services') {
        const pulseCycle = (elapsedTime % 3.0) / 3.0;
        // Bell-curve pulse at 0.5 cycle
        servicesPulse = Math.pow(Math.max(0, Math.sin(pulseCycle * Math.PI * 2 - Math.PI / 2)), 6) * 0.15;
      }

      // Modulate lights dynamically to enhance the pulse effect
      if (cyanLight && goldLight) {
        cyanLight.intensity = 1.8 + servicesPulse * 4.0;
        goldLight.intensity = 2.2 + servicesPulse * 4.0;
      }

      if (mascotGroup) {
        // Base lean forward + cursor tilt
        mascotGroup.rotation.x = params.baseLean + currentRotation.current.x;

        // Cumulative spin + rocking sway + pan sweep + fixed Y offset + mouse Y follow + scroll speed boost (modulated by torque)
        mascotGroup.rotation.y = 
          accumulatedSpin + 
          Math.sin(accumulatedSway) * params.swayAmp + 
          Math.sin(accumulatedYPan) * params.yPanAmp + 
          params.fixedYOffset + 
          currentRotation.current.y + 
          scrollOffset.current * params.scrollTorque;

        // Float height animation
        mascotGroup.position.y = Math.sin(accumulatedFloat) * params.floatAmp;

        // Pulse scale on interactive element hovers combined with periodic services pulse
        const targetScale = hoveredRef.current ? 1.18 : 1.0;
        scalePulse.current += (targetScale - scalePulse.current) * 0.12;
        const finalScale = scalePulse.current + servicesPulse;
        mascotGroup.scale.set(finalScale, finalScale, finalScale);
      }

      renderer.render(scene, camera);
    };

    animate();

    // 9. Resize Handling
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Clean up
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      clearInterval(hoverInterval);
      
      const elements = document.querySelectorAll('a, button, [data-hover-mascot="true"]');
      elements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverStart);
        el.removeEventListener('mouseleave', handleHoverEnd);
      });

      cancelAnimationFrame(animationFrameId);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* 3D Canvas Container */}
      <div 
        ref={containerRef} 
        className="w-full h-full pointer-events-none z-10"
      />

      {/* Embedded Ambient Glow effect under mascot */}
      <div className="absolute w-44 h-44 rounded-full bg-cyan-500/10 blur-[80px] pointer-events-none bottom-1/4 left-1/2 -translate-x-1/2" />
      <div className="absolute w-36 h-36 rounded-full bg-amber-500/5 blur-[80px] pointer-events-none top-1/4 left-1/2 -translate-x-1/2" />

      {/* Interactive Label indicator */}
      {loading && (
        <div className="absolute flex flex-col items-center justify-center text-center gap-2 pointer-events-none">
          <div className="w-8 h-8 rounded-full border-2 border-amber-500/30 border-t-amber-500 animate-spin" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-amber-500/60">
            Calibrating Mascot Engine...
          </span>
        </div>
      )}

      {!loading && !loadError && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-amber-500/10 pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          <span className="font-mono text-[8px] uppercase tracking-wider text-amber-500/80">
            Mascot Active: Guardian
          </span>
        </div>
      )}

      {!loading && loadError && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-red-500/20 pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="font-mono text-[8px] uppercase tracking-wider text-red-500">
            Mascot Failed to Load
          </span>
        </div>
      )}
    </div>
  );
}
