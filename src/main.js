import './style.css';
import { setupScene } from './scene/setupScene';
import { creatRenderer } from './scene/renderer';
import { createCamera } from './scene/camera';
import { createRubiksCube } from './rubiksCube/cube';
import { cameraControls } from './controls/cameraControls';
import { createInteractionControls, updateInteractionControls } from './controls/interactionControls';

const { scene, axes } = setupScene();
const camera = createCamera();
const renderer = creatRenderer();
const rubiksCube = createRubiksCube();
const controlsCamera = cameraControls(camera, renderer);

createInteractionControls(camera, rubiksCube, controlsCamera);

scene.add(axes);
scene.add(rubiksCube);

function animate() {
    requestAnimationFrame(animate);

    updateInteractionControls();
    controlsCamera.update();

    renderer.render(scene, camera);
}

animate();