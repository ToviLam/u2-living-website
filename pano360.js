// U2 Living — True GPU WebGL 360° Equirectangular Spherical Viewer (Zillow 3D Home Style)
// Zero external CDN dependencies; works both offline (file:// via U2_PANOS data URIs) & on HTTPS/GitHub Pages!
// Features: 360° drag with inertia, scroll/pinch FOV zoom, exact 3D-projected hotspots & Zillow floor walk rings,
// smooth forward dolly-zoom room-to-room walk transitions, and live compass heading indicator.

window.U2Pano360 = (function () {
  "use strict";

  const VERT_SRC = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision highp float;
    varying vec2 v_uv;
    uniform sampler2D u_tex;
    uniform float u_yaw;
    uniform float u_pitch;
    uniform float u_fov;
    uniform float u_aspect;
    const float PI = 3.14159265359;

    void main() {
      float halfTan = tan(radians(u_fov) * 0.5);
      // Camera ray in camera space (z forward, x right, y up)
      vec3 camRay = normalize(vec3(v_uv.x * halfTan * u_aspect, v_uv.y * halfTan, 1.0));

      // Pitch rotation around X axis
      float cp = cos(u_pitch), sp = sin(u_pitch);
      vec3 pRay = vec3(
        camRay.x,
        camRay.y * cp + camRay.z * sp,
        -camRay.y * sp + camRay.z * cp
      );

      // Yaw rotation around Y axis
      float cy = cos(u_yaw), sy = sin(u_yaw);
      vec3 wRay = vec3(
        pRay.x * cy + pRay.z * sy,
        pRay.y,
        -pRay.x * sy + pRay.z * cy
      );

      // World direction -> Equirectangular UV (yaw=0 looks at center u=0.5)
      float lon = atan(wRay.x, wRay.z); // -PI..PI
      float lat = asin(clamp(wRay.y, -1.0, 1.0)); // -PI/2..PI/2
      float u = 0.5 + lon / (2.0 * PI);
      float v = 0.5 - lat / PI;
      gl_FragColor = texture2D(u_tex, vec2(u, v));
    }
  `;

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error("Shader error:", gl.getShaderInfoLog(sh));
      return null;
    }
    return sh;
  }

  function createViewer(containerEl, opts) {
    const canvas = containerEl.querySelector("canvas.pano-canvas");
    const overlay = containerEl.querySelector(".pano-overlay");
    if (!canvas || !overlay) return null;

    const gl = canvas.getContext("webgl", { antialias: true, preserveDrawingBuffer: true }) ||
               canvas.getContext("experimental-webgl", { antialias: true, preserveDrawingBuffer: true });
    if (!gl) return null;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const locPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

    const uYaw = gl.getUniformLocation(prog, "u_yaw");
    const uPitch = gl.getUniformLocation(prog, "u_pitch");
    const uFov = gl.getUniformLocation(prog, "u_fov");
    const uAspect = gl.getUniformLocation(prog, "u_aspect");

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // Warm placeholder pixel until image decodes
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([38, 34, 30, 255]));

    const cam = {
      yaw: (opts.initYawDeg || 0) * Math.PI / 180,
      pitch: (opts.initPitchDeg || -6) * Math.PI / 180,
      fov: opts.initFov || 74,
      vyaw: 0,
      vpitch: 0,
      targetYaw: null,
      targetPitch: null,
      targetFov: null,
      autoRotate: true,
      dragging: false,
      lastX: 0,
      lastY: 0,
      destroyed: false,
      ready: false
    };

    function loadImage(srcOrKey) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = function () {
        if (cam.destroyed) return;
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        cam.ready = true;
      };
      const bundle = window.U2_PANOS || {};
      img.src = bundle[srcOrKey] || srcOrKey;
    }

    // Project a 3D spherical point (yawDeg, pitchDeg) onto current 2D viewport pixel %
    function projectMarker(yawDeg, pitchDeg, aspect) {
      const yRad = yawDeg * Math.PI / 180;
      const pRad = pitchDeg * Math.PI / 180;
      // World unit vector matching fragment shader convention
      const wx = Math.cos(pRad) * Math.sin(yRad);
      const wy = Math.sin(pRad);
      const wz = Math.cos(pRad) * Math.cos(yRad);

      // Inverse yaw around Y
      const cy = Math.cos(-cam.yaw), sy = Math.sin(-cam.yaw);
      const rx = wx * cy + wz * sy;
      const ry = wy;
      const rz = -wx * sy + wz * cy;

      // Inverse pitch around X
      const cp = Math.cos(-cam.pitch), sp = Math.sin(-cam.pitch);
      const cx = rx;
      const cy2 = ry * cp + rz * sp;
      const cz = -ry * sp + rz * cp;

      if (cz <= 0.08) return { visible: false };
      const halfTan = Math.tan((cam.fov * Math.PI / 180) * 0.5);
      const ndcX = (cx / cz) / (halfTan * aspect);
      const ndcY = (cy2 / cz) / halfTan;
      if (Math.abs(ndcX) > 1.12 || Math.abs(ndcY) > 1.12) return { visible: false };
      return {
        visible: true,
        leftPct: (ndcX * 0.5 + 0.5) * 100,
        topPct: (0.5 - ndcY * 0.5) * 100
      };
    }

    function updateOverlays(aspect) {
      const nodes = overlay.querySelectorAll("[data-yaw]");
      nodes.forEach(el => {
        const y = parseFloat(el.dataset.yaw);
        const p = parseFloat(el.dataset.pitch);
        const res = projectMarker(y, p, aspect);
        if (res.visible) {
          el.style.display = "";
          el.style.left = res.leftPct.toFixed(2) + "%";
          el.style.top = res.topPct.toFixed(2) + "%";
        } else {
          el.style.display = "none";
        }
      });
      const compassNeedle = containerEl.querySelector(".pano-compass-needle");
      if (compassNeedle) {
        const deg = (cam.yaw * 180 / Math.PI) % 360;
        compassNeedle.style.transform = `rotate(${deg.toFixed(1)}deg)`;
      }
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      return canvas.width / canvas.height;
    }

    // Shortest-angle delta helper
    function angleDelta(from, to) {
      let d = (to - from) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return d;
    }

    function frame() {
      if (cam.destroyed) return;
      if (cam.targetYaw != null) {
        const dy = angleDelta(cam.yaw, cam.targetYaw);
        const dp = cam.targetPitch - cam.pitch;
        const df = cam.targetFov - cam.fov;
        cam.yaw += dy * 0.14;
        cam.pitch += dp * 0.14;
        cam.fov += df * 0.14;
        if (Math.abs(dy) < 0.002 && Math.abs(dp) < 0.002 && Math.abs(df) < 0.08) {
          cam.yaw = cam.targetYaw;
          cam.pitch = cam.targetPitch;
          cam.fov = cam.targetFov;
          cam.targetYaw = null;
        }
      } else if (!cam.dragging) {
        cam.yaw += cam.vyaw;
        cam.pitch += cam.vpitch;
        cam.vyaw *= 0.91;
        cam.vpitch *= 0.91;
        if (cam.autoRotate && Math.abs(cam.vyaw) < 0.0002) {
          cam.yaw += 0.00055; // subtle gentle drift to signal live 360° interactivity
        }
      }
      cam.pitch = Math.max(-1.28, Math.min(1.22, cam.pitch));
      cam.fov = Math.max(32, Math.min(92, cam.fov));

      const aspect = resize();
      gl.uniform1f(uYaw, cam.yaw);
      gl.uniform1f(uPitch, cam.pitch);
      gl.uniform1f(uFov, cam.fov);
      gl.uniform1f(uAspect, aspect);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      updateOverlays(aspect);
      requestAnimationFrame(frame);
    }

    // Pointer drag & wheel zoom
    function onPointerDown(e) {
      if (e.target.closest("button")) return;
      cam.dragging = true;
      cam.autoRotate = false;
      cam.targetYaw = null;
      cam.lastX = e.clientX;
      cam.lastY = e.clientY;
      cam.vyaw = 0;
      cam.vpitch = 0;
      containerEl.classList.add("is-dragging");
      try { containerEl.setPointerCapture(e.pointerId); } catch (_) {}
    }
    function onPointerMove(e) {
      if (!cam.dragging) return;
      const dx = e.clientX - cam.lastX;
      const dy = e.clientY - cam.lastY;
      cam.lastX = e.clientX;
      cam.lastY = e.clientY;
      const sens = 0.0032 * (cam.fov / 72);
      cam.yaw -= dx * sens;
      cam.pitch += dy * sens;
      cam.vyaw = -dx * sens * 0.45;
      cam.vpitch = dy * sens * 0.45;
    }
    function onPointerUp() {
      cam.dragging = false;
      containerEl.classList.remove("is-dragging");
    }
    function onWheel(e) {
      e.preventDefault();
      cam.autoRotate = false;
      cam.targetYaw = null;
      cam.fov = Math.max(32, Math.min(92, cam.fov + e.deltaY * 0.045));
    }

    containerEl.addEventListener("pointerdown", onPointerDown);
    containerEl.addEventListener("pointermove", onPointerMove);
    containerEl.addEventListener("pointerup", onPointerUp);
    containerEl.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    loadImage(opts.panoKey || opts.panoSrc);
    requestAnimationFrame(frame);

    return {
      lookTo(yawDeg, pitchDeg, fovDeg) {
        cam.autoRotate = false;
        cam.targetYaw = yawDeg * Math.PI / 180;
        cam.targetPitch = pitchDeg * Math.PI / 180;
        cam.targetFov = fovDeg != null ? fovDeg : cam.fov;
      },
      walkTo(yawDeg, pitchDeg, onDone) {
        cam.autoRotate = false;
        cam.targetYaw = yawDeg * Math.PI / 180;
        cam.targetPitch = pitchDeg * Math.PI / 180;
        cam.targetFov = 36;
        containerEl.classList.add("is-walking");
        setTimeout(() => {
          containerEl.classList.remove("is-walking");
          if (onDone) onDone();
        }, 380);
      },
      zoomBy(deltaFov) {
        cam.autoRotate = false;
        cam.targetYaw = null;
        cam.fov = Math.max(32, Math.min(92, cam.fov + deltaFov));
      },
      resetView() {
        this.lookTo(opts.initYawDeg || 0, opts.initPitchDeg || -6, opts.initFov || 74);
      },
      destroy() {
        cam.destroyed = true;
        containerEl.removeEventListener("pointerdown", onPointerDown);
        containerEl.removeEventListener("pointermove", onPointerMove);
        containerEl.removeEventListener("pointerup", onPointerUp);
        containerEl.removeEventListener("pointercancel", onPointerUp);
        canvas.removeEventListener("wheel", onWheel);
      }
    };
  }

  return { createViewer };
})();
