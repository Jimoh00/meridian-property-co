import { useEffect, useRef } from "react"
import { Mesh, Program, Renderer, Triangle } from "ogl"

const vertex = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`

const fragment = `#version 300 es
precision highp float;

uniform vec2 iResolution;
uniform float iTime;
uniform float uTimeSpeed;
uniform float uWarpFrequency;
uniform float uWarpSpeed;
uniform float uWarpAmplitude;
uniform float uRotationAmount;
uniform float uNoiseScale;
uniform float uGrainAmount;
uniform float uGrainScale;
uniform float uContrast;
uniform float uSaturation;
uniform float uZoom;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform vec3 uColor3;

out vec4 fragColor;

#define S(a,b,t) smoothstep(a,b,t)

mat2 Rot(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

vec2 hash(vec2 p) {
  p = vec2(dot(p, vec2(2127.1, 81.17)), dot(p, vec2(1269.5, 283.37)));
  return fract(sin(p) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float n = mix(
    mix(dot(-1.0 + 2.0 * hash(i), f), dot(-1.0 + 2.0 * hash(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
    mix(dot(-1.0 + 2.0 * hash(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)), dot(-1.0 + 2.0 * hash(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
    u.y
  );
  return 0.5 + 0.5 * n;
}

void main() {
  float t = iTime * uTimeSpeed;
  vec2 uv = gl_FragCoord.xy / iResolution.xy;
  float ratio = iResolution.x / iResolution.y;
  vec2 p = uv - 0.5;
  p.y /= ratio;
  p /= max(uZoom, 0.001);

  float rotation = (noise(vec2(t * 0.08, p.x * p.y) * uNoiseScale) - 0.5) * uRotationAmount;
  p *= Rot(radians(rotation));

  float warpTime = t * uWarpSpeed;
  p.x += sin(p.y * uWarpFrequency + warpTime) / uWarpAmplitude;
  p.y += sin(p.x * (uWarpFrequency * 1.35) - warpTime * 0.8) / (uWarpAmplitude * 0.7);
  p.x += sin(p.y * (uWarpFrequency * 0.55) - warpTime * 0.45) / (uWarpAmplitude * 0.45);

  // Several moving noise fields deform the blend boundaries themselves.
  float flowA = noise(p * 2.4 + vec2(t * 0.14, -t * 0.09));
  float flowB = noise(p * 3.1 + vec2(-t * 0.11, t * 0.13));
  float flowC = noise(p * 1.45 + vec2(t * 0.075, t * 0.06));
  float flowD = noise(p * 4.2 + vec2(-t * 0.08, -t * 0.12));

  vec2 field = p + vec2(
    (flowA - 0.5) * 0.42 + (flowD - 0.5) * 0.16,
    (flowB - 0.5) * 0.38 + (flowC - 0.5) * 0.14
  );
  float horizontal = S(-0.58, 0.32, field.x);
  float vertical = S(-0.48, 0.54, field.y);
  float diagonal = S(-0.35, 0.58, field.x + field.y * 0.72);

  vec3 warmBand = mix(uColor3, uColor2, horizontal);
  vec3 lightBand = mix(uColor2, uColor1, vertical);
  vec3 color = mix(warmBand, lightBand, S(0.16, 0.84, diagonal));
  color = mix(color, mix(uColor1, uColor3, flowC), 0.18 + flowD * 0.14);

  vec2 grainUv = uv * max(uGrainScale, 0.001) + vec2(t * 0.012);
  float grain = fract(sin(dot(grainUv, vec2(12.9898, 78.233))) * 43758.5453);
  color += (grain - 0.5) * uGrainAmount;

  color = (color - 0.5) * uContrast + 0.5;
  float luminance = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color = mix(vec3(luminance), color, uSaturation);
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}`

const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    if (!result) return [1, 1, 1]
    return result.slice(1, 4).map((value) => parseInt(value, 16) / 255)
}

export default function AnimatedGradient() {
    const containerRef = useRef(null)

    useEffect(() => {
        const container = containerRef.current
        if (!container || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined

        let renderer
        try {
            renderer = new Renderer({
                webgl: 2,
                alpha: true,
                antialias: false,
                dpr: Math.min(window.devicePixelRatio || 1, 2),
            })
        } catch {
            return undefined
        }

        const gl = renderer.gl
        const canvas = gl.canvas
        canvas.style.width = "100%"
        canvas.style.height = "100%"
        canvas.style.display = "block"
        container.appendChild(canvas)

        const program = new Program(gl, {
            vertex,
            fragment,
            uniforms: {
                iResolution: { value: new Float32Array([1, 1]) },
                iTime: { value: 0 },
                uTimeSpeed: { value: 0.48 },
                uWarpFrequency: { value: 3.8 },
                uWarpSpeed: { value: 1.45 },
                uWarpAmplitude: { value: 4.4 },
                uRotationAmount: { value: 125 },
                uNoiseScale: { value: 1.8 },
                uGrainAmount: { value: 0.012 },
                uGrainScale: { value: 2.2 },
                uContrast: { value: 1.18 },
                uSaturation: { value: 1.08 },
                uZoom: { value: 0.82 },
                uColor1: { value: new Float32Array(hexToRgb("#ffe6c5")) },
                uColor2: { value: new Float32Array(hexToRgb("#f47f3f")) },
                uColor3: { value: new Float32Array(hexToRgb("#c9472c")) },
            },
        })

        const mesh = new Mesh(gl, { geometry: new Triangle(gl), program })
        const resize = () => {
            const rect = container.getBoundingClientRect()
            renderer.setSize(Math.max(1, rect.width), Math.max(1, rect.height))
            const resolution = program.uniforms.iResolution.value
            resolution[0] = gl.drawingBufferWidth
            resolution[1] = gl.drawingBufferHeight
        }

        const observer = new ResizeObserver(resize)
        observer.observe(container)
        resize()

        let frame = 0
        let visible = true
        let pageVisible = !document.hidden
        const start = performance.now()
        const render = (time) => {
            program.uniforms.iTime.value = (time - start) * 0.001
            renderer.render({ scene: mesh })
            frame = requestAnimationFrame(render)
        }
        const startRendering = () => {
            if (visible && pageVisible && frame === 0) frame = requestAnimationFrame(render)
        }
        const stopRendering = () => {
            if (frame !== 0) {
                cancelAnimationFrame(frame)
                frame = 0
            }
        }
        const intersection = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            if (visible) startRendering()
            else stopRendering()
        })
        const onVisibilityChange = () => {
            pageVisible = !document.hidden
            if (pageVisible) startRendering()
            else stopRendering()
        }

        intersection.observe(container)
        document.addEventListener("visibilitychange", onVisibilityChange)
        startRendering()

        return () => {
            stopRendering()
            observer.disconnect()
            intersection.disconnect()
            document.removeEventListener("visibilitychange", onVisibilityChange)
            canvas.remove()
            renderer.gl.getExtension("WEBGL_lose_context")?.loseContext()
        }
    }, [])

    return (
        <div ref={containerRef} className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
            <div className="absolute inset-0 opacity-[0.09] [background-image:linear-gradient(rgba(255,245,232,0.42)_1px,transparent_1px),linear-gradient(90deg,rgba(255,245,232,0.42)_1px,transparent_1px)] [background-size:56px_56px] sm:[background-size:72px_72px]" />
        </div>
    )
}
