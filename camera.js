import * as THREE from 'three';
export function createCamera(){const camera=new THREE.PerspectiveCamera(76,innerWidth/innerHeight,.08,600);camera.position.set(0,1.72,8);return camera;}
