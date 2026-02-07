import { OrbitControls } from "three/examples/jsm/Addons.js";

export function cameraControls(camera, renderer) {
  const controls = new OrbitControls(camera, renderer.domElement);

  controls.listenToKeyEvents(window);
  controls.enableKeys = true;

  controls.enableRotate = true;
  controls.enablePan = false;
  controls.enableZoom = false;

  controls.target.set(0, 0, 0);

  return controls;
}
