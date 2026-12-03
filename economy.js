import * as THREE from 'three';
export class Economy{constructor(state,save){this.state=state;this.save=save;this.rate=0;}spend(n){if(this.state.money<n)return false;this.state.money-=n;this.state.totalSpent+=n;return true;}earn(n){this.state.money+=n;this.state.totalEarned+=n;this.save?.save();}update(dt){this.rate=this.state.time>0?this.state.totalEarned/Math.max(1,this.state.time/60):0;}}
