// World conventions (all milestones):
// - 1 Three.js/Rapier unit = 1 meter
// - Y axis = up, shooting direction = -Z
// - Gravity = (0, -9.81, 0) m/s^2 (not applied in milestone A)
// - All speed/distance/time values are in m, s, m/s

import * as THREE from 'three';

(async () => {
  const canvas = document.getElementById('game');
  const fpsEl = document.getElementById('fps');

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
  );

  const renderer = new THREE.WebGLRenderer({ canvas });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000);

  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  });

  let frameCount = 0;
  let lastFpsUpdate = performance.now();

  const tick = () => {
    frameCount += 1;
    const now = performance.now();
    const elapsed = now - lastFpsUpdate;
    if (elapsed >= 250) {
      const fps = Math.round((frameCount * 1000) / elapsed);
      fpsEl.textContent = `FPS: ${fps}`;
      frameCount = 0;
      lastFpsUpdate = now;
    }
    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
})();
