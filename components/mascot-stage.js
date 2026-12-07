// EzyMap mascot stage: poster-first golden mascot hero with a lazy three.js
// import, an offscreen/hidden pause, a reduced-motion static pose, and an
// optional fixed camera angle for still captures.
// The host page provides an import map for "three" and "three/addons/".
//
//   import { mountMascotStage } from "./mascot-stage.js";
//   const stage3d = mountMascotStage(stageEl, { model: "../assets/3d/mascot.glb" });
//   stage3d.pause(); stage3d.resume(); stage3d.resetCamera();
//
// Set data-motion-off on the stage element to hold the pose while keeping the
// orbit controls live. Every animation stops under prefers-reduced-motion.

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function mountMascotStage(stage, { model = "../assets/3d/mascot.glb", angle = null, animate = null } = {}) {
  const status = stage.querySelector("[data-status]");
  const say = (text) => { if (status) status.textContent = text; };
  const handle = { pause() {}, resume() {}, resetCamera() {} };
  const poster = () => { stage.classList.add("is-fallback"); say("Poster only · WebGL unavailable"); };

  let started = false;
  let control = null;
  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries.some((e) => e.isIntersecting);
      if (visible && !started) {
        started = true;
        io.disconnect();
        start().catch(poster);
      } else if (control) {
        visible ? control.resume() : control.pause();
      }
    },
    { rootMargin: "200px" }
  );
  io.observe(stage);
  document.addEventListener("visibilitychange", () => {
    if (!control) return;
    document.hidden ? control.pause() : control.resume();
  });

  async function start() {
    const THREE = await import("three");
    const [{ GLTFLoader }, { OrbitControls }] = await Promise.all([
      import("three/addons/loaders/GLTFLoader.js"),
      import("three/addons/controls/OrbitControls.js"),
    ]);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0, 0);
    stage.append(renderer.domElement);

    // Light colours follow the token theme, so the stage repaints with the palette.
    const css = getComputedStyle(document.documentElement);
    const token = (name, fallback) => css.getPropertyValue(name).trim() || fallback;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.01, 100);
    camera.position.set(0, 0.35, 3.2);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 1.6;
    controls.maxDistance = 5;
    controls.target.set(0, 0.1, 0);

    scene.add(new THREE.HemisphereLight(0xfff1c6, 0x0b160e, 2));
    const key = new THREE.DirectionalLight(0xfff4ce, 3);
    key.position.set(2, 3, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(new THREE.Color(token("--primary", "#2fbf71")), 1.2);
    rim.position.set(-3, 1, -2);
    scene.add(rim);

    const resize = () => {
      const w = stage.clientWidth || 1;
      const h = stage.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    addEventListener("resize", resize);
    resize();

    const gltf = await new GLTFLoader().loadAsync(model);
    const mascot = gltf.scene;
    mascot.scale.setScalar(1.25);
    mascot.position.y = -0.45;
    mascot.userData.baseY = -0.45;
    scene.add(mascot);
    // The host may pass a factory that builds a part-level animator for this model.
    const animator = animate ? animate(mascot) : null;

    const box = new THREE.Box3().setFromObject(mascot);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const radius = Math.max(size.x, size.y, size.z) / 2 || 1;
    const frameCamera = () => {
      controls.target.copy(center);
      camera.position.copy(center).add(new THREE.Vector3(radius * 0.22, radius * 0.18, radius * 2.15));
      camera.near = radius / 100;
      camera.far = radius * 100;
      camera.updateProjectionMatrix();
      controls.update();
    };
    frameCamera();
    handle.resetCamera = frameCamera;

    const motionWanted = () => !reducedMotion() && !stage.hasAttribute("data-motion-off");

    let running = true;
    let raf = 0;
    const clock = new THREE.Clock();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const t = clock.getElapsedTime();
      if (motionWanted()) {
        if (animator) animator(t);
        else {
          mascot.rotation.y = 0.22 * Math.sin(t * 0.7);
          mascot.rotation.x = 0.035 * Math.sin(t * 0.55);
          mascot.position.y = mascot.userData.baseY + Math.sin(t * 1.15) * 0.035;
        }
      }
      controls.update();
      renderer.render(scene, camera);
    };

    if (angle != null) {
      // Fixed capture pose: orbit the camera, render once, stop.
      const a = (Number(angle) * Math.PI) / 180;
      camera.position.set(center.x + Math.sin(a) * radius * 2.4, center.y + radius * 0.35, center.z + Math.cos(a) * radius * 2.4);
      controls.update();
      renderer.render(scene, camera);
      say(`Still · ${angle}°`);
    } else {
      stage.classList.add("is-ready");
      say(reducedMotion() ? "Ready · reduced motion pose" : "Ready · mascot live");
      loop();
    }

    control = {
      pause() { cancelAnimationFrame(raf); },
      resume() { if (angle == null && !document.hidden) loop(); },
    };
    handle.pause = () => control.pause();
    handle.resume = () => control.resume();
  }

  return handle;
}
