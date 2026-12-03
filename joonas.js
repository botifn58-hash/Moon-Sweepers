import * as THREE from 'three';
export class Joonas{constructor(scene,world,state,economy,robots){this.scene=scene;this.world=world;this.state=state;this.economy=economy;this.robots=robots;this.unit=null;this.status='Standby';this.timer=0;}
 restore(){if(this.state.joonas){this.activate(this.state.joonas.x,this.state.joonas.z);}}
 activate(x=3,z=4){if(this.unit)return;this.robots.add(x,z);this.unit=this.robots.units[this.robots.units.length-1];this.status='Autonomous cleaning';this.state.joonas={x,z};}
 update(dt){if(!this.unit)return;this.timer+=dt;if(this.timer>30&&this.unit.capsules){this.timer=0;const n=this.unit.capsules;this.unit.capsules=0;this.state.dust=Math.min(this.state.capacity,this.state.dust+n*4);}}
}
