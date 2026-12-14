import * as THREE from 'three'
import { FOV, STATIONS } from '../data/stations.js'
import { createCameraController } from '../navigation/cameraController.js'
import { createPicking } from '../interactions/picking.js'
import { box, group, material, label } from './primitives.js'
import { createLabEnvironment } from '../environment/createLabEnvironment.js'
import { configureLabShadows } from '../environment/configureLabShadows.js'
import { createStationScan } from '../effects/stationScan.js'
import { createDataFlow } from '../effects/dataFlow.js'
import { getFlowPaths } from '../effects/flowModel.js'
import { renderSettings } from '../performance/quality.js'
import { createFrameLoop } from '../performance/frameLoop.js'
import { createMetricsSampler } from '../performance/metrics.js'
import { createPhotoOrganizer } from '../stations/photoOrganizer.js'
import { createGias } from '../stations/gias.js'
import { createPortfolio } from '../stations/portfolio.js'

// Liberta recursos únicos que pertencem à cena; materiais partilhados são libertados uma vez.
export function disposeScene(scene) {
  const geometries = new Set(), materials = new Set(), textures = new Set()
  scene.traverse(node => {
    if (node.geometry) geometries.add(node.geometry)
    // DirectionalLight mantém um render target próprio após o primeiro frame.
    node.shadow?.dispose()
    if(node.isInstancedMesh)node.dispose()
    for (const mat of Array.isArray(node.material) ? node.material : [node.material]) {
      if (!mat) continue
      materials.add(mat)
      for (const value of Object.values(mat)) if (value?.isTexture) textures.add(value)
      for(const texture of mat.userData?.ownedTextures??[])if(texture?.isTexture)textures.add(texture)
    }
  })
  for (const texture of textures) texture.dispose()
  for (const mat of materials) mat.dispose()
  for (const geometry of geometries) geometry.dispose()
  scene.clear()
}
export function createLabScene(host, { theme = 'dark', onFailure = () => {}, onSelect = () => {}, onArrival = () => {}, onDeparture = () => {}, onModule = () => {}, onIntroChange = () => {}, onMetrics = () => {} } = {}) {
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 90)
  let renderer, observer, loop, disposed = false, failed = false
  let setEnvironmentTheme = () => {}, setShadowSize = () => {}, setEnvironmentQuality = () => {}
  let quality='auto', settings=null, metricsEnabled=false, shadowDirty=true
  const sampler=createMetricsSampler(), bufferSize=new THREE.Vector2()
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const scans = new Map(), flows = new Map(), previousStates = new Map()
  const navigation = createCameraController(camera, { onArrival: id => {scans.get(id)?.trigger();onArrival(id)}, onIntroChange })
  const indicators = [], roots = [], outlines = [], demos = new Map()
  let unbindPicking = () => {}, hovered = null, paused = false
  const onContextLost = event => { event.preventDefault(); fail(new Error('O contexto WebGL foi perdido. Recarrega a página ou regressa ao clássico.')) }
  function dispose() {
    if (disposed) return
    disposed = true
    loop?.stop()
    document.removeEventListener('visibilitychange',visibilityChanged)
    observer?.disconnect()
    unbindPicking()
    window.removeEventListener('resize', resize)
    renderer?.domElement.removeEventListener('webglcontextlost', onContextLost)
    disposeScene(scene)
    if (renderer) {
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }
  function fail(error) {
    if (failed || disposed) return
    failed = true
    dispose()
    onFailure(error)
  }
  function visibilityChanged(){
    sampler.reset()
    if(disposed||!loop)return
    if(document.hidden){loop.stop();if(metricsEnabled)onMetrics(null)}
    else loop.start()
  }
  function resize() {
    if (disposed) return
    try {
      const width = Math.max(1, host.clientWidth), height = Math.max(1, host.clientHeight)
      const gl=renderer.getContext()
      const next=renderSettings(quality,{width,height,dpr:window.devicePixelRatio||1,memory:navigator.deviceMemory,maxDimension:gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),maxTexture:renderer.capabilities.maxTextureSize})
      if(!settings||settings.shadow!==next.shadow){
        renderer.shadowMap.enabled=next.shadow>0
        setShadowSize(next.shadow);shadowDirty=true
      }
      if(!settings||settings.level!==next.level)setEnvironmentQuality(next.level)
      if(!settings||settings.ratio!==next.ratio)renderer.setPixelRatio(next.ratio)
      settings=next
      renderer.setSize(width, height, false)
      sampler.reset()
      camera.aspect = width / height
      navigation.resize(camera.aspect)
      camera.updateProjectionMatrix()
    } catch (error) { fail(error) }
  }
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.03
    renderer.shadowMap.enabled = true
    // Reutilizar a shadow map enquanto luzes e objetos físicos não se movem.
    renderer.shadowMap.autoUpdate = false
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    renderer.domElement.setAttribute('aria-hidden', 'true')
    renderer.domElement.addEventListener('webglcontextlost', onContextLost)
    host.appendChild(renderer.domElement)
    const env = createLabEnvironment(scene)
    setEnvironmentTheme = env.setTheme
    setShadowSize = env.setShadowSize
    setEnvironmentQuality = env.setQuality
    setEnvironmentTheme(theme)
    const builders = [createPhotoOrganizer, createGias, createPortfolio]
    STATIONS.forEach((station, i) => {
      // A transformação do grupo move toda a estação, incluindo os filhos.
      const root = group(scene, station.x, 1.26, 0)
      root.name = station.projectId
      roots.push(root)
      box(root, 3.77, 0.12, 2.87, 0, 0.06, 0, material(0x273342, 0.66, 0.18))
      const rail=material(0x4c596b,0.48,0.25)
      for(const x of [-1.86,1.86])box(root,0.055,0.045,2.78,x,0.11,0,rail)
      for(const x of [-1.7,1.7])for(const z of [-1.23,1.23]){
        const screw=new THREE.Mesh(new THREE.CylinderGeometry(0.048,0.048,0.025,10),rail)
        screw.position.set(x,0.135,z);root.add(screw)
      }
      const bar = new THREE.MeshBasicMaterial({ color: station.accent })
      box(root, 3.55, 0.06, 0.07, 0, 0.09, 1.40, bar)
      // Contorno 3D de foco/seleção sobre a plataforma; não é alvo de raycasting.
      const corners = [[-1.83,0.135,-1.38],[1.83,0.135,-1.38],[1.83,0.135,1.38],[-1.83,0.135,1.38]]
      const outline = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(corners.map(p => new THREE.Vector3(...p))), new THREE.LineBasicMaterial({ color: station.accent }))
      outline.visible = false; root.add(outline); outlines.push({ outline, bar })
      box(root, 3.47, 0.36, 0.13, 0, 0.24, 1.33, material(0x242b3d))
      label(root, station.label.toUpperCase(), 0, 0.29, 1.402, 3.25, 0.19)
      label(root, ['PHOTO ORGANIZER','GI&AS / INVENTORY','PORTFOLIO / REACT'][i], 0, 0.16, 1.402, 3.12, 0.105, '#c3cddb')
      const objects = group(root, 0, 0.12, -0.05)
      demos.set(station.projectId,builders[i](objects))
      scans.set(station.projectId,createStationScan(root,station.accent))
      flows.set(station.projectId,createDataFlow(objects))
      const light = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 8), bar.clone())
      light.position.set(1.59, 0.45, 1.30); root.add(light); indicators.push(light.material)
    })
    configureLabShadows(scene)
    scene.updateMatrixWorld(true)
    unbindPicking = createPicking(renderer.domElement, camera, roots, { onSelect, onHover: id => { hovered = id }, onModule: (station,module) => {
      if(navigation.selected!==station||navigation.moving)return false
      onModule(module);return true
    } })
    // O tempo de navegação não depende do FPS. A pausa afeta apenas a sinalização decorativa.
    let elapsed = 0
    function frame(now,dt) {
      if (disposed) return
      try {
        if (!paused) elapsed += Math.min(dt, 0.1)
        navigation.update(dt, reduceMotion.matches, paused)
        indicators.forEach((mat, i) => {
          const id = STATIONS[i].projectId
          const active = navigation.selected === id, focus = hovered === id
          const strength = active || focus || paused || reduceMotion.matches ? 1 : 0.78 + 0.22 * Math.sin(elapsed * 1.4 - i * 0.75)
          mat.color.setHex(STATIONS[i].accent).multiplyScalar(strength)
          outlines[i].outline.visible = active || focus
          outlines[i].outline.material.color.setHex(active ? 0xffffff : STATIONS[i].accent)
          outlines[i].bar.color.setHex(active ? 0xffffff : STATIONS[i].accent)
        })
        // O estado vem de React; apenas posições/cores mudam por fotograma.
        if(demos.get('photo-organizer')?.moving&&(!paused||reduceMotion.matches))shadowDirty=true
        for(const demo of demos.values())demo.update?.(Math.min(dt,0.1),{paused,reduced:reduceMotion.matches})
        const featured=navigation.presenting?STATIONS[Math.min(2,Math.floor(navigation.introProgress*3))].projectId:null
        for(const [id,scan] of scans)scan.update(Math.min(dt,0.1),{active:featured===id||(!navigation.moving&&navigation.selected===id),paused,reduced:reduceMotion.matches})
        for(const [id,flow] of flows)flow.update(Math.min(dt,0.1),{active:navigation.selected===id,paused,reduced:reduceMotion.matches})
        const refreshShadow=settings.shadow>0&&shadowDirty
        if(refreshShadow){renderer.shadowMap.needsUpdate=true;shadowDirty=false}
        const before=metricsEnabled?performance.now():0
        renderer.render(scene, camera)
        if(metricsEnabled){
          const cpu=performance.now()-before
          renderer.getDrawingBufferSize(bufferSize)
          const snapshot=sampler.record(now,cpu,refreshShadow,{
            quality:settings.level,dpr:settings.ratio,shadow:settings.shadow,width:bufferSize.x,height:bufferSize.y,
            calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,
            geometries:renderer.info.memory.geometries,textures:renderer.info.memory.textures,
          })
          if(snapshot)onMetrics(snapshot)
        }
      } catch (error) { fail(error) }
    }
    resize()
    if (!disposed) {
      if (typeof ResizeObserver !== 'undefined') { observer = new ResizeObserver(resize); observer.observe(host) }
      window.addEventListener('resize', resize)
      loop=createFrameLoop({request:callback=>requestAnimationFrame(callback),cancel:id=>cancelAnimationFrame(id),onFrame:frame})
      document.addEventListener('visibilitychange',visibilityChanged)
      visibilityChanged()
    }
  } catch (error) { dispose(); throw error }
  return {
    dispose,
    setTheme(next) { if (!disposed) {setEnvironmentTheme(next);shadowDirty=true} },
    setQuality(next){if(!disposed&&quality!==next){quality=next;resize();if(metricsEnabled)onMetrics(null)}},
    setMetricsEnabled(value){metricsEnabled=Boolean(value);sampler.reset();if(!metricsEnabled)onMetrics(null)},
    select(id) {
      if (disposed || (navigation.selected === id&&!navigation.presenting)) return false
      onDeparture()
      return navigation.select(id, { immediate: reduceMotion.matches })
    },
    setPaused(value) { paused = Boolean(value) },
    startIntro() {return !disposed&&!paused&&!reduceMotion.matches&&navigation.startIntro()},
    stopIntro() {if(!disposed&&navigation.presenting){onDeparture();navigation.select(null,{immediate:reduceMotion.matches})}},
    setDemoState(id,state) {
      if(disposed)return
      try{
        demos.get(id)?.setState(state)
        shadowDirty=true
        const paths=getFlowPaths(id,previousStates.get(id),state)
        previousStates.set(id,state)
        if(paths.length&&!reduceMotion.matches&&navigation.selected===id)flows.get(id)?.trigger(paths)
        else if(!paths.length)flows.get(id)?.clear()
      }catch(error){fail(error)}
    },
  }
}
