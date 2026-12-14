"use client";

import * as React from "react";

export interface InwardContoursProps {
  /** Number of contour levels across the heightfield (default 10). */
  levels?: number;
  /** Gentle drift speed (default 0.08 — calm, non-dizzying). */
  speed?: number;
  className?: string;
}

const VERT_SRC = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  #ifdef GL_OES_standard_derivatives
  #extension GL_OES_standard_derivatives : enable
  #endif
  precision highp float;

  uniform vec2 u_res;
  uniform float u_time;
  uniform float u_levels;
  uniform vec3 u_lineColor;
  uniform float u_alpha;

  // Smooth 2D value noise for organic topographic hills & basins
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p = rot * p * 1.95 + vec2(13.1, 7.7);
      a *= 0.48;
    }
    return v;
  }

  void main() {
    float minDim = min(u_res.x, u_res.y);
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / max(minDim, 1.0);

    // Organic topographic elevation field with very slow lateral/inward evolution
    vec2 p = uv * 2.35;
    float h = fbm(p + vec2(u_time * 0.12, -u_time * 0.09));
    h += 0.25 * fbm(p * 1.6 - vec2(u_time * 0.07, u_time * 0.11));

    // Inward-flowing isoline phase
    float phase = h * u_levels + u_time * 0.45;
    float dist = abs(fract(phase - 0.5) - 0.5);

    #ifdef GL_OES_standard_derivatives
      float fw = max(fwidth(phase), 0.0001);
      float line = 1.0 - smoothstep(0.0, fw * 1.35, dist);
    #else
      float line = 1.0 - smoothstep(0.0, 0.045, dist);
    #endif

    float finalAlpha = line * u_alpha;
    gl_FragColor = vec4(u_lineColor * finalAlpha, finalAlpha);
  }
`;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  src: string
): WebGLShader | null {
  const s = gl.createShader(type);
  if (!s) return null;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

/**
 * GPU-accelerated topographic isoline contour background.
 * Matches multi-basin/ridge contour lines, adapts to Light/Dark mode,
 * and honors `prefers-reduced-motion: reduce`.
 */
export function InwardContours({
  levels = 10,
  speed = 0.08,
  className = "",
}: InwardContoursProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      (canvas.getContext("webgl", { alpha: true, antialias: true }) as WebGLRenderingContext | null) ||
      (canvas.getContext("experimental-webgl", { alpha: true, antialias: true }) as WebGLRenderingContext | null);

    if (!gl) return;

    // Enable fwidth() in WebGL1
    gl.getExtension("OES_standard_derivatives");

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_res");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uLevels = gl.getUniformLocation(program, "u_levels");
    const uLineColor = gl.getUniformLocation(program, "u_lineColor");
    const uAlpha = gl.getUniformLocation(program, "u_alpha");

    gl.disable(gl.BLEND);

    const readIsLight = () => {
      const root = document.documentElement;
      return root.getAttribute("data-theme") === "light" || root.classList.contains("light");
    };

    let isLight = readIsLight();
    let reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let simTime = 0;
    let last = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const render = () => {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, simTime);
      gl.uniform1f(uLevels, levels);

      if (isLight) {
        // Soft ink contour lines on light paper (visible watermark, never fights text)
        gl.uniform3f(uLineColor, 9 / 255, 9 / 255, 11 / 255);
        gl.uniform1f(uAlpha, 0.09);
      } else {
        // Crisp #dfdfdf contour lines on dark background (visible yet calm)
        gl.uniform3f(uLineColor, 223 / 255, 223 / 255, 223 / 255);
        gl.uniform1f(uAlpha, 0.14);
      }

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduced) {
        simTime += dt * speed;
      }
      render();
      if (!reduced) {
        raf = requestAnimationFrame(tick);
      }
    };

    resize();
    render();
    if (!reduced) {
      raf = requestAnimationFrame(tick);
    }

    const ro = new ResizeObserver(() => {
      resize();
      render();
    });
    ro.observe(canvas);

    const themeObs = new MutationObserver(() => {
      isLight = readIsLight();
      render();
    });
    themeObs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = (e: MediaQueryListEvent) => {
      reduced = e.matches;
      cancelAnimationFrame(raf);
      if (!reduced) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      } else {
        render();
      }
    };
    mq.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeObs.disconnect();
      mq.removeEventListener("change", onMotionChange);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [levels, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block h-full w-full ${className}`}
    />
  );
}
