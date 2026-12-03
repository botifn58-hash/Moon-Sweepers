export class SectorMap{constructor(world,state,economy){this.world=world;this.state=state;this.economy=economy;this.current=world.sectors[0];}
 update(pos){this.current=this.world.sectorAt(pos.x,pos.z);}
 scan(pos){const s=this.world.sectorAt(pos.x,pos.z);if(!s||s.scanned)return null;s.scanned=true;this.state.discoveries=this.state.discoveries||[];this.state.discoveries.push(s.id);const reward=60;s.reward+=reward;this.economy.earn(reward);return {name:s.name,reward};}
 sectors(){return this.world.sectors;}}
