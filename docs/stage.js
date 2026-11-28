/* ============================================================
   Live GLB inspection stage — the supplied model, unmodified.
   Vendored three.js via importmap. No CDN. Fails silently to the
   static poster if WebGL or the model is unavailable.
   ============================================================ */
(async function () {
  'use strict';
  var canvas = document.getElementById('stage-canvas');
  if (!canvas) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var small = window.matchMedia('(max-width: 640px)');

  try {
    var THREE = await import('three');
    var GLTFLoader = (await import('./assets/vendor/jsm/loaders/GLTFLoader.js')).GLTFLoader;

    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.35, 4.6);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.HemisphereLight(0xF2F4FA, 0x5F5757, 2.0));
    var key = new THREE.DirectionalLight(0xFFF6E8, 2.6);
    key.position.set(2.2, 4.0, 3.2); scene.add(key);
    var fill = new THREE.DirectionalLight(0xCED6EB, 0.9);
    fill.position.set(-3, 1.2, 1.5); scene.add(fill);

    var loader = new GLTFLoader();
    var gltf = await new Promise(function (res, rej) {
      loader.load('./assets/img/barrel.glb', res, undefined, rej);
    });

    // --- frame the model with a transform wrapper; geometry/material untouched ---
    var model = gltf.scene;
    var box = new THREE.Box3().setFromObject(model);
    var center = box.getCenter(new THREE.Vector3());
    var size = box.getSize(new THREE.Vector3());
    model.position.sub(center);                       // center first
    var wrapper = new THREE.Group();
    wrapper.scale.setScalar(2.5 / Math.max(size.x, size.y, size.z)); // then scale
    wrapper.add(model);
    scene.add(wrapper);

    function resize() {
      var rect = canvas.getBoundingClientRect();
      var w = Math.max(1, Math.round(rect.width));
      var h = Math.max(1, Math.round(rect.height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    window.addEventListener('resize', resize, { passive: true });
    resize();

    var progress = 0;
    var target = 0;
    window.addEventListener('hero-progress', function (e) { target = e.detail || 0; }, { passive: true });

    var start = performance.now();
    function frame(now) {
      var p = progress;
      if (reduce.matches || small.matches) {
        // static, three-quarter view; no scroll choreography
        wrapper.rotation.y = -0.55;
        wrapper.position.y = 0;
      } else {
        progress += (target - progress) * 0.12;
        p = progress;
        // Phase A (0–0.58): one full turn. Phase B (0.58–1): descend.
        var turn = Math.min(1, p / 0.58);
        var fall = Math.max(0, (p - 0.58) / 0.42);
        wrapper.rotation.y = -0.55 + turn * Math.PI * 2;
        wrapper.position.y = -fall * 2.6;
        var breathe = p < 0.01 ? Math.sin((now - start) / 1400) * 0.04 : 0;
        wrapper.rotation.y += breathe;
      }
      renderer.render(scene, camera);
      requestAnimationFrame(frame);
    }
    document.documentElement.classList.add('webgl');
    requestAnimationFrame(frame);
  } catch (err) {
    // WebGL/model failure: the static poster and full content remain.
    document.documentElement.classList.remove('webgl');
  }
})();
