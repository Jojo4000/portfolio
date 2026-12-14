import * as THREE from 'three'
export const FLOW_SECONDS = 1.65
const CAPACITY = 9

// Pool limitado: os eventos apenas reposicionam partículas preexistentes.
export function createDataFlow(parent) {
  const geometry = new THREE.SphereGeometry(0.045, 8, 6)
  const particles = Array.from({length:CAPACITY},()=>{
    const mesh = new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({color:0xffffff}))
    mesh.visible=false
    mesh.userData.ignorePicking=true
    parent.add(mesh)
    return {mesh,from:new THREE.Vector3(),to:new THREE.Vector3(),delay:0,used:false}
  })
  let age=FLOW_SECONDS
  function clear(){
    age=FLOW_SECONDS
    particles.forEach(p=>{p.used=false;p.mesh.visible=false})
  }
  function trigger(paths) {
    clear()
    let index=0
    for(const path of paths){
      for(let i=0;i<path.count&&index<CAPACITY;i++){
        const p=particles[index++]
        p.used=true;p.from.fromArray(path.from);p.to.fromArray(path.to)
        p.mesh.material.color.setHex(path.color)
        p.delay=i*0.12
        p.mesh.position.copy(p.from)
      }
    }
    if(index)age=0
  }
  function update(dt,{paused=false,reduced=false,active=true}={}){
    // Sem partículas móveis em modo de movimento reduzido ou fora da estação.
    if(reduced||!active){clear();return}
    if(!paused)age=Math.min(FLOW_SECONDS,age+Math.max(0,dt))
    for(const p of particles){
      const t=(age-p.delay)/1.0
      p.mesh.visible=p.used&&t>=0&&t<1&&age<FLOW_SECONDS
      if(!p.mesh.visible)continue
      p.mesh.position.lerpVectors(p.from,p.to,t)
      // Arco vertical, zero nos extremos.
      p.mesh.position.y+=0.22*Math.sin(Math.PI*t)
    }
  }
  return {trigger,update,clear,particles}
}
