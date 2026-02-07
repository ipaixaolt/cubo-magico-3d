import * as THREE from "three";

let raycaster;
let mouse;
let camera;
let cube;
let controls;

export function createInteractionControls(cam, targetCube, camControls) {
  raycaster = new THREE.Raycaster();
  mouse = new THREE.Vector2();

  camera = cam;
  cube = targetCube;
  controls = camControls;

  window.addEventListener("mousemove", (event) => {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  });
}

export function updateInteractionControls() {
  raycaster.setFromCamera(mouse, camera);

  const intersects = raycaster.intersectObject(cube, true);

  controls.enabled = intersects.length === 0;
}