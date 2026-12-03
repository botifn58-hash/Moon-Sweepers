import * as THREE from 'three';
export class Robots{constructor(scene,world,state,economy){this.scene=scene;this.world=world;this.state=state;this.economy=economy;this.units=[];this.clock=0;}
 restore(){for(const b of this.state.buildings||[])if(b.kind==='robot')this.add(b.x,b.z);}
 add(x,z){const g=new THREE.Group();const body=new THREE.Mesh(new THREE.CylinderGeometry(.55,.65,.35,12),new THREE.MeshStandardMaterial({color:0x54b8b5,metalness:.45}));body.position.y=.35;g.add(body);const sensor=new THREE.SphereGeometry(.12,8,6);const eye=new THREE.Mesh(sensor,new THREE.MeshBasicMaterial({color:0x8ffff1}));eye.position.set(0,.62,-.25);g.add(eye);g.position.set(x,this.world.height(x,z),z);this.scene.add(g);this.units.push({group:g,angle:Math.random()*6,progress:0,capsules:0,status:'Working'});}
 update(dt){this.clock+=dt;for(const r of this.units){r.angle+=dt*.16;r.group.position.x+=Math.cos(r.angle)*dt*.55;r.group.position.z+=Math.sin(r.angle)*dt*.55;r.group.position.y=this.world.height(r.group.position.x,r.group.position.z);r.group.rotation.y=-r.angle;r.progress+=dt;if(r.progress>14){r.progress=0;r.capsules++;}}}
}
