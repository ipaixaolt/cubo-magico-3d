import * as THREE from 'three';


export function setupScene() {
    const scene = new THREE.Scene();

    const axesHelper = new THREE.AxesHelper(6); //x = red, y = green, z = blue

    

    return { scene, axes: axesHelper };
}
