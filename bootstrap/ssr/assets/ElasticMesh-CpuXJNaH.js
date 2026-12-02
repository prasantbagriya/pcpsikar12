import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.js";
import { jsx } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
//#region resources/js/Pages/HomeComponents/ElasticMesh.jsx
var ElasticMesh_exports = /* @__PURE__ */ __exportAll({ default: () => ElasticMesh });
/**
* ElasticMesh — Static 3D Balloon Brand Wordmark
* Renders crisp typography inflated into a glossy 3D balloon without cursor distortion.
*/
function ElasticMesh({ text = "PRINCE", material = "balloon", color = "#280063", accentColor = "#280063", inflate = 1, shadow = .45, className = "" }) {
	const containerRef = useRef(null);
	const canvasRef = useRef(null);
	const [fallbackMode, setFallbackMode] = useState(false);
	useEffect(() => {
		if (typeof window === "undefined") return;
		const canvas = canvasRef.current;
		const container = containerRef.current;
		if (!canvas || !container) return;
		const gl = canvas.getContext("webgl", {
			alpha: true,
			antialias: true,
			premultipliedAlpha: true,
			preserveDrawingBuffer: true
		}) || canvas.getContext("experimental-webgl", {
			alpha: true,
			antialias: true,
			premultipliedAlpha: true,
			preserveDrawingBuffer: true
		});
		if (!gl) {
			setFallbackMode(true);
			return;
		}
		const hexToRgb = (hex) => {
			const clean = hex.replace("#", "");
			const num = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
			return [
				(num >> 16 & 255) / 255,
				(num >> 8 & 255) / 255,
				(num & 255) / 255
			];
		};
		const baseRgb = hexToRgb(color);
		const darkRgb = hexToRgb(accentColor);
		const texW = 1800;
		const texH = 310;
		const createTextTexture = () => {
			const maskCanvas = document.createElement("canvas");
			maskCanvas.width = texW;
			maskCanvas.height = texH;
			const mctx = maskCanvas.getContext("2d");
			mctx.clearRect(0, 0, texW, texH);
			mctx.fillStyle = "#ffffff";
			mctx.textAlign = "left";
			mctx.textBaseline = "middle";
			mctx.font = "900 285px \"Outfit\", system-ui, -apple-system, sans-serif";
			const chars = text.split("");
			const letterGap = chars.length > 1 ? 85 : 0;
			const charWidths = chars.map((ch) => mctx.measureText(ch).width);
			const totalWidth = charWidths.reduce((sum, w) => sum + w, 0) + letterGap * Math.max(0, chars.length - 1);
			let cursorX = (texW - totalWidth) / 2;
			const centerY = 163;
			chars.forEach((ch, idx) => {
				mctx.fillText(ch, cursorX, centerY);
				cursorX += charWidths[idx] + letterGap;
			});
			const blurCanvas = document.createElement("canvas");
			blurCanvas.width = texW;
			blurCanvas.height = texH;
			const bctx = blurCanvas.getContext("2d");
			bctx.filter = "blur(18px)";
			bctx.drawImage(maskCanvas, 0, 0);
			bctx.filter = "blur(8px)";
			bctx.drawImage(maskCanvas, 0, 0);
			bctx.filter = "none";
			const maskData = mctx.getImageData(0, 0, texW, texH).data;
			const heightData = bctx.getImageData(0, 0, texW, texH).data;
			const outCanvas = document.createElement("canvas");
			outCanvas.width = texW;
			outCanvas.height = texH;
			const octx = outCanvas.getContext("2d");
			const outImg = octx.createImageData(texW, texH);
			const out = outImg.data;
			const lx = -.45;
			const ly = -.55;
			const lz = .7;
			const lLen = Math.hypot(lx, ly, lz);
			const L = [
				lx / lLen,
				ly / lLen,
				lz / lLen
			];
			const H = [
				L[0],
				L[1],
				L[2] + 1
			];
			const hLen = Math.hypot(H[0], H[1], H[2]);
			H[0] /= hLen;
			H[1] /= hLen;
			H[2] /= hLen;
			const isChrome = material === "chrome";
			const bumpStrength = (isChrome ? .14 : .11) * inflate;
			for (let y = 1; y < texH - 1; y++) for (let x = 1; x < texW - 1; x++) {
				const i = (y * texW + x) * 4;
				const alpha = maskData[i + 3] / 255;
				if (alpha < .02) {
					out[i + 3] = 0;
					continue;
				}
				const hL = heightData[(y * texW + (x - 1)) * 4 + 3];
				const hR = heightData[(y * texW + (x + 1)) * 4 + 3];
				const hU = heightData[((y - 1) * texW + x) * 4 + 3];
				const hD = heightData[((y + 1) * texW + x) * 4 + 3];
				let nx = (hL - hR) * bumpStrength;
				let ny = (hU - hD) * bumpStrength;
				let nz = 1;
				const nLen = Math.hypot(nx, ny, nz);
				nx /= nLen;
				ny /= nLen;
				nz /= nLen;
				const diff = Math.max(.18, nx * L[0] + ny * L[1] + nz * L[2]);
				const specPow = isChrome ? 46 : 26;
				const spec = Math.pow(Math.max(0, nx * H[0] + ny * H[1] + nz * H[2]), specPow);
				const fresnel = Math.pow(1 - Math.max(0, nz), 2.4);
				const vT = y / texH;
				const rBase = darkRgb[0] * (1 - vT * .5) + baseRgb[0] * (vT * .8 + .2);
				const gBase = darkRgb[1] * (1 - vT * .5) + baseRgb[1] * (vT * .8 + .2);
				const bBase = darkRgb[2] * (1 - vT * .5) + baseRgb[2] * (vT * .8 + .2);
				const specIntensity = isChrome ? .95 : .72;
				const r = Math.min(1, rBase * (.55 + diff * .65) + spec * specIntensity + fresnel * .32);
				const g = Math.min(1, gBase * (.55 + diff * .65) + spec * specIntensity + fresnel * .24);
				const b = Math.min(1, bBase * (.55 + diff * .65) + spec * specIntensity + fresnel * .08);
				out[i] = Math.round(r * 255);
				out[i + 1] = Math.round(g * 255);
				out[i + 2] = Math.round(b * 255);
				out[i + 3] = Math.round(alpha * 255);
			}
			octx.putImageData(outImg, 0, 0);
			return outCanvas;
		};
		const vsSource = `
      attribute vec2 a_position;
      attribute vec2 a_texCoord;
      varying vec2 v_texCoord;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
        v_texCoord = a_texCoord;
      }
    `;
		const fsSource = `
      precision mediump float;
      uniform sampler2D u_image;
      uniform float u_shadow;
      varying vec2 v_texCoord;
      void main() {
        vec4 texColor = texture2D(u_image, v_texCoord);
        vec4 shadowSample = texture2D(u_image, v_texCoord - vec2(0.004, 0.018));
        float shadowAlpha = shadowSample.a * u_shadow * 0.38;
        vec3 shadowCol = vec3(0.18, 0.03, 0.33) * shadowAlpha;
        vec3 finalRgb = texColor.rgb * texColor.a + shadowCol * (1.0 - texColor.a);
        float finalA = clamp(texColor.a + shadowAlpha * (1.0 - texColor.a), 0.0, 1.0);
        gl_FragColor = vec4(finalRgb, finalA);
      }
    `;
		const compile = (type, src) => {
			const shader = gl.createShader(type);
			gl.shaderSource(shader, src);
			gl.compileShader(shader);
			return shader;
		};
		const program = gl.createProgram();
		gl.attachShader(program, compile(gl.VERTEX_SHADER, vsSource));
		gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fsSource));
		gl.linkProgram(program);
		gl.useProgram(program);
		const texture = gl.createTexture();
		const uploadTexture = () => {
			const texCanvas = createTextTexture();
			gl.bindTexture(gl.TEXTURE_2D, texture);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, texCanvas);
		};
		const positions = new Float32Array([
			-.98,
			.92,
			.98,
			.92,
			-.98,
			-.92,
			.98,
			-.92
		]);
		const texCoords = new Float32Array([
			0,
			0,
			1,
			0,
			0,
			1,
			1,
			1
		]);
		const indices = new Uint16Array([
			0,
			2,
			1,
			1,
			2,
			3
		]);
		const posBuffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
		const texBuffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, texBuffer);
		gl.bufferData(gl.ARRAY_BUFFER, texCoords, gl.STATIC_DRAW);
		const idxBuffer = gl.createBuffer();
		gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idxBuffer);
		gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
		const aPos = gl.getAttribLocation(program, "a_position");
		const aTex = gl.getAttribLocation(program, "a_texCoord");
		const uShadow = gl.getUniformLocation(program, "u_shadow");
		gl.uniform1f(uShadow, shadow);
		gl.enableVertexAttribArray(aPos);
		gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
		gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
		gl.enableVertexAttribArray(aTex);
		gl.bindBuffer(gl.ARRAY_BUFFER, texBuffer);
		gl.vertexAttribPointer(aTex, 2, gl.FLOAT, false, 0, 0);
		const resize = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const w = container.clientWidth;
			const h = container.clientHeight;
			if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
				canvas.width = Math.floor(w * dpr);
				canvas.height = Math.floor(h * dpr);
				gl.viewport(0, 0, canvas.width, canvas.height);
			}
		};
		const drawFrame = () => {
			gl.clearColor(0, 0, 0, 0);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
		};
		let disposed = false;
		const renderWordmark = () => {
			if (disposed) return;
			resize();
			drawFrame();
		};
		uploadTexture();
		renderWordmark();
		if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => {
			if (disposed) return;
			uploadTexture();
			renderWordmark();
		});
		window.addEventListener("resize", renderWordmark);
		return () => {
			disposed = true;
			window.removeEventListener("resize", renderWordmark);
			gl.deleteBuffer(posBuffer);
			gl.deleteBuffer(texBuffer);
			gl.deleteBuffer(idxBuffer);
			gl.deleteTexture(texture);
			gl.deleteProgram(program);
		};
	}, [
		text,
		material,
		color,
		accentColor,
		inflate,
		shadow
	]);
	if (fallbackMode) return /* @__PURE__ */ jsx("div", {
		className: `w-full flex items-center justify-center select-none pointer-events-none ${className}`,
		children: /* @__PURE__ */ jsx("span", {
			className: "font-black uppercase tracking-[-0.04em] leading-[0.86] text-[clamp(4.5rem,20.5vw,17rem)] text-transparent bg-clip-text bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063]/20",
			children: text
		})
	});
	return /* @__PURE__ */ jsx("div", {
		ref: containerRef,
		"aria-label": text,
		className: `relative w-full h-[115px] sm:h-[175px] lg:h-[235px] select-none pointer-events-none ${className}`,
		children: /* @__PURE__ */ jsx("canvas", {
			ref: canvasRef,
			className: "w-full h-full block"
		})
	});
}
//#endregion
export { ElasticMesh_exports as n, ElasticMesh as t };
