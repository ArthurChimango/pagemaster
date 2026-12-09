'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useSmoothScroll } from './SmoothScrollProvider';

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/**
 * Architectural cobalt-and-obsidian optical refraction field.
 * Designed as a restrained spatial light bed beneath the hero monoliths,
 * responding subtly to pointer velocity without distracting from copy.
 */
const FRAGMENT_SHADER = `
  precision mediump float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uPointer;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 st = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
    vec2 ptr = vec2((uPointer.x - 0.5) * aspect, (1.0 - uPointer.y) - 0.5);

    // Architectural oblique light ribbon + subtle glass refraction waves
    float waveA = sin(st.x * 2.6 + st.y * 1.4 - uTime * 0.28) * 0.5 + 0.5;
    float waveB = noise(st * 2.1 + vec2(uTime * 0.08, -uTime * 0.06));
    float caustic = smoothstep(0.28, 0.92, waveA * 0.65 + waveB * 0.45);

    // Focal cobalt field anchored near the right monolith stage + gentle pointer pull
    vec2 anchor = mix(vec2(0.32 * aspect, 0.08), ptr, 0.24);
    float distAnchor = length(st - anchor);
    float cobaltField = exp(-distAnchor * distAnchor * 2.25);

    // Secondary cool specular edge glow
    float distEdge = length(st - vec2(-0.28 * aspect, -0.32));
    float iceField = exp(-distEdge * distEdge * 3.1) * 0.35;

    // Fine architectural drafting line sheen
    float diagLine = smoothstep(0.985, 1.0, abs(sin((st.x * 0.85 - st.y * 0.55) * 9.0 + uTime * 0.12)));

    vec3 obsidian = vec3(0.027, 0.043, 0.071);
    vec3 deepCobalt = vec3(0.098, 0.245, 0.68);
    vec3 electricCobalt = vec3(0.18, 0.38, 1.0);
    vec3 coolHighlight = vec3(0.58, 0.77, 1.0);

    vec3 color = obsidian;
    color = mix(color, deepCobalt, cobaltField * (0.34 + caustic * 0.24));
    color += electricCobalt * cobaltField * caustic * 0.16;
    color += coolHighlight * iceField * (0.3 + waveB * 0.4);
    color += coolHighlight * diagLine * cobaltField * 0.09;

    // Subtle vignette to keep borders pure obsidian (#070b12)
    float vignette = smoothstep(1.35, 0.22, length(st));
    color = mix(obsidian, color, vignette);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function HeroShaderCanvas({ containerRef }) {
  const canvasRef = useRef(null);
  const { prefersReducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const canvas = canvasRef.current;
    const host = containerRef?.current || canvas?.parentElement;
    if (!canvas || !host) return undefined;

    canvas.style.opacity = '0';

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: false,
        antialias: false,
        powerPreference: 'high-performance',
        depth: false,
        stencil: false,
      });
    } catch {
      canvas.style.opacity = '0';
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const resolution = new THREE.Vector2(1, 1);
    const pointerCurrent = new THREE.Vector2(0.72, 0.42);
    const pointerTarget = new THREE.Vector2(0.72, 0.42);

    const uniforms = {
      uTime: { value: 0 },
      uResolution: { value: resolution },
      uPointer: { value: pointerCurrent },
    };

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const updateSize = () => {
      const rect = host.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
      resolution.set(width * dpr, height * dpr);
    };

    updateSize();
    canvas.style.opacity = '1';

    let isVisible = true;
    let isDocHidden = document.hidden;
    let contextLost = false;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let lastPointerStamp = 0;

    const renderFrame = (now) => {
      rafId = 0;
      if (!isVisible || isDocHidden || contextLost) return;

      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;
      elapsed += dt;

      // Smooth pointer interpolation with zero allocations
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.06;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.06;
      uniforms.uTime.value = elapsed;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !isDocHidden && !contextLost) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      const now = performance.now();
      if (now - lastPointerStamp < 24) return;
      lastPointerStamp = now;

      const rect = host.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      const ny = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      pointerTarget.set(nx, ny);
    };

    const resetPointer = () => {
      pointerTarget.set(0.72, 0.42);
    };

    const handleVisibility = () => {
      isDocHidden = document.hidden;
      if (isDocHidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleContextLost = (event) => {
      event.preventDefault();
      contextLost = true;
      stopLoop();
      canvas.style.opacity = '0';
    };

    const handleContextRestored = () => {
      contextLost = false;
      updateSize();
      canvas.style.opacity = '1';
      startLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(host);

    const resizeObserver = new ResizeObserver(() => {
      if (!contextLost) updateSize();
    });
    resizeObserver.observe(host);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('blur', resetPointer);
    document.addEventListener('visibilitychange', handleVisibility);
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    startLoop();

    return () => {
      stopLoop();
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('blur', resetPointer);
      document.removeEventListener('visibilitychange', handleVisibility);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, [prefersReducedMotion, containerRef]);

  return (
    <div className="pm-hero-shader-layer" aria-hidden="true">
      <div className="pm-hero-shader-fallback" />
      {!prefersReducedMotion && (
        <canvas
          ref={canvasRef}
          className="pm-hero-shader-canvas"
          style={{ opacity: 0, transition: 'opacity 420ms ease' }}
        />
      )}
    </div>
  );
}
