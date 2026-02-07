import * as THREE from 'three';

export function creatRenderer() {
    const renderer = new THREE.WebGLRenderer(
        {
            canvas: document.querySelector('#scene'),
        }
    );

    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);
    
    return renderer;
}