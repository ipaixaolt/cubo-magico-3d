import * as THREE from 'three';

function createFaceMaterial (x, y, z) {
  const colorMap = {
    '0, -1, 0': 0xffffff, // White
    '0, 1, 0': 0xffff00,  // Yellow
    '-1, 0, 0': 0xffa500, // Orange
    '1, 0, 0': 0xff0000,  // Red
    '0, 0, -1': 0x00ff00,  // Green
    '0, 0, 1': 0x0000ff, // Blue
  };

  return [
    x === 1 ? new THREE.MeshBasicMaterial({ color: colorMap['1, 0, 0'] }) : new THREE.MeshBasicMaterial({ color: 0x111111 }),
    x === -1 ? new THREE.MeshBasicMaterial({ color: colorMap['-1, 0, 0'] }) : new THREE.MeshBasicMaterial({ color: 0x111111 }),
    y === 1 ? new THREE.MeshBasicMaterial({ color: colorMap['0, 1, 0'] }) : new THREE.MeshBasicMaterial({ color: 0x111111 }),
    y === -1 ? new THREE.MeshBasicMaterial({ color: colorMap['0, -1, 0'] }) : new THREE.MeshBasicMaterial({ color: 0x111111 }),
    z === 1 ? new THREE.MeshBasicMaterial({ color: colorMap['0, 0, 1'] }) : new THREE.MeshBasicMaterial({ color: 0x111111 }),
    z === -1 ? new THREE.MeshBasicMaterial({ color: colorMap['0, 0, -1'] }) : new THREE.MeshBasicMaterial({ color: 0x111111 }),
  ];

} 

export function createRubiksCube() {
  const cubeGroup = new THREE.Group(),
    geometry = new THREE.BoxGeometry(1, 1, 1),
    padding = 0.1;

  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        if (x === 0 && y === 0 && z === 0) {
          continue;
        }
        
        const cube = new THREE.Mesh(
          geometry, 
          createFaceMaterial(x, y, z)
        );
        cube.position.set(x * 1.05, y * 1.05, z * 1.05);
        cubeGroup.add(cube);
      }
    }
  }

  return cubeGroup;
}