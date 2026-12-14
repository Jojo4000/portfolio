import * as THREE from 'three'
import { OVERVIEW, overviewDistanceFactor, resolveStation } from '../data/stations.js'

export const TRANSITION_SECONDS = 1.2
export const INTRO_SECONDS = 4.2

// A interpolação smoothstep dá uma aceleração/desaceleração gradual.
// u é a fração de tempo (0..1), não uma coordenada espacial.
export function smoothstep(u) {
  const t = Math.min(1, Math.max(0, u))
  return t * t * (3 - 2 * t)
}

export function getFramedPose(id, aspect) {
  const station = resolveStation(id)
  const pose = station?.pose ?? OVERVIEW
  const target = new THREE.Vector3(...pose.target)
  const position = new THREE.Vector3(...pose.position)
  // Em retrato afastamos a câmara; a distância mínima continua à frente da bancada.
  const safeAspect = Number.isFinite(aspect) && aspect > 0 ? aspect : 1
  const factor = station
    ? Math.max(0.86, 1.05 / Math.max(0.4, safeAspect))
    : overviewDistanceFactor(safeAspect)
  position.sub(target).multiplyScalar(factor).add(target)
  return { position, target }
}

export function createCameraController(camera, { aspect = 1, onArrival = () => {}, onIntroChange = () => {} } = {}) {
  let selected = null, transition = null, currentAspect = aspect, intro = null
  const target = new THREE.Vector3()
  function apply(pose) {
    camera.position.copy(pose.position)
    target.copy(pose.target)
    // Orientamos para um alvo interpolado em coordenadas do mundo; lookAt calcula a rotação.
    // O eixo Y permanece para cima. Evitamos interpolar diretamente ângulos de Euler.
    camera.lookAt(target)
    camera.updateMatrixWorld()
  }
  apply(getFramedPose(null, aspect))

  function begin(destination) {
    // Redirecionar parte da pose que está efetivamente desenhada, sem saltos.
    const from = { position: camera.position.clone(), target: target.clone() }
    const retreat = Math.min(1.7, Math.abs(destination.position.x - from.position.x) * 0.19)
    transition = { from, destination, elapsed: 0, retreat }
  }
  function finish() {
    if (!transition) return
    const destination = transition.destination
    transition = null
    apply(destination)
    onArrival(selected)
  }
  function select(id, { immediate = false } = {}) {
    const next = resolveStation(id)?.projectId ?? null
    if(intro){intro=null;onIntroChange(false);if(next===selected){begin(getFramedPose(selected,currentAspect));if(immediate)finish();return true}}
    if (next === selected) {
      if (immediate) finish()
      return false
    }
    selected = next
    begin(getFramedPose(selected, currentAspect))
    if (immediate) finish()
    return true
  }
  function resize(nextAspect) {
    if (Math.abs(currentAspect - nextAspect) < 0.0001) return
    currentAspect = nextAspect
    const destination = getFramedPose(selected, currentAspect)
    // Se estamos em viagem, o novo enquadramento começa na pose atual.
    // Em repouso o reenquadramento é imediato, não é uma nova seleção.
    if(intro){intro=null;onIntroChange(false);begin(destination)}
    else if (transition) begin(destination)
    else apply(destination)
  }
  function startIntro(){
    if(selected!==null||transition||intro)return false
    intro={elapsed:0,base:getFramedPose(null,currentAspect)}
    onIntroChange(true)
    return true
  }
  function update(seconds, reducedMotion = false, paused = false) {
    if(intro){
      if(!paused)intro.elapsed+=Math.max(0,Number.isFinite(seconds)?seconds:0)
      const t=reducedMotion?1:Math.min(1,intro.elapsed/INTRO_SECONDS)
      if(t>=1){const pose=intro.base;intro=null;apply(pose);onIntroChange(false);return}
      // Percurso fechado: deslocamento lateral em X e pequeno recuo em Z.
      // sin²(pi*t) garante partida e chegada sem deslocamento ou velocidade abrupta.
      const envelope=Math.sin(Math.PI*t)**2
      const pose={position:intro.base.position.clone(),target:intro.base.target.clone()}
      pose.position.x+=1.85*envelope*Math.sin(2*Math.PI*t)
      pose.position.z+=1.0*envelope
      pose.position.y+=0.3*envelope
      // A ligeira subida do alvo revela a sinalética posterior, mantendo o percurso fechado.
      pose.target.y+=0.22*envelope
      apply(pose);return
    }
    if (!transition) return
    if (reducedMotion) { finish(); return }
    transition.elapsed += Math.max(0, Number.isFinite(seconds) ? seconds : 0)
    const t = transition.elapsed / TRANSITION_SECONDS
    if (t >= 1) { finish(); return }
    const u = smoothstep(t)
    const { from, destination, retreat } = transition
    camera.position.lerpVectors(from.position, destination.position, u)
    // Arco frontal: Z positivo afasta da mesa enquanto X muda de estação.
    // sin(pi*u) vale zero nas extremidades, preservando as poses exatas.
    // Todos os extremos têm Z > 5, enquanto a bancada termina em Z = 1.825.
    camera.position.z += retreat * Math.sin(Math.PI * u)
    camera.position.y += 0.18 * Math.sin(Math.PI * u)
    target.lerpVectors(from.target, destination.target, u)
    camera.lookAt(target)
    camera.updateMatrixWorld()
  }
  return { select, resize, update, startIntro, get presenting() { return intro!==null }, get introProgress() { return intro?Math.min(1,intro.elapsed/INTRO_SECONDS):0 }, get selected() { return selected }, get moving() { return transition !== null } }
}
