import * as THREE from 'three'

// Converte coordenadas CSS do ponteiro em NDC: [-1, 1], Y invertido.
// Usar o retângulo do canvas evita erros por scroll, DPR ou margens.
export function pointerToNdc(clientX, clientY, rect) {
  if (rect.width <= 0 || rect.height <= 0) return null
  const x = (clientX - rect.left) / rect.width
  const y = (clientY - rect.top) / rect.height
  if (x < 0 || x > 1 || y < 0 || y > 1) return null
  return new THREE.Vector2(x * 2 - 1, 1 - y * 2)
}

export function createPicking(canvas, camera, roots, { onSelect, onHover, onModule = () => false }) {
  const raycaster = new THREE.Raycaster()
  const rootIds = new Map(roots.map(root => [root, root.name]))
  let down = null, hovered = null
  function pick(event) {
    const ndc = pointerToNdc(event.clientX, event.clientY, canvas.getBoundingClientRect())
    if (!ndc) return null
    camera.updateMatrixWorld()
    raycaster.setFromCamera(ndc, camera)
    // Intersectamos os objetos reais (incluindo os filhos), por ordem de distância.
    // A raiz de cada estação identifica o projeto; as linhas de contorno são ignoradas.
    for (const hit of raycaster.intersectObjects(roots, true)) {
      if (!hit.object.isMesh || hit.object.userData.ignorePicking) continue
      let node = hit.object, module = null, visible = true, station = null
      while (node) {
        // Raycaster pode devolver meshes invisíveis; ignorar caixas de stock ocultas.
        if (!node.visible) visible=false
        if (node.userData.demoModule) module=node.userData.demoModule
        if (rootIds.has(node)) station=rootIds.get(node)
        node=node.parent
      }
      if(visible && station)return {station,module}
    }
    return null
  }
  function hover(id) {
    if (hovered === id) return
    hovered = id
    canvas.style.cursor = id ? 'pointer' : ''
    onHover(id)
  }
  function move(event) { if (event.pointerType !== 'touch') hover(pick(event)?.station ?? null) }
  function start(event) {
    if (!event.isPrimary || event.button !== 0) return
    down = { id: event.pointerId, x: event.clientX, y: event.clientY }
  }
  function end(event) {
    if (!down || down.id !== event.pointerId) return
    const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y)
    down = null
    // Um arrastamento/scroll não equivale a uma seleção.
    if (moved > 9) return
    const hit = pick(event)
    if (hit && !(hit.module && onModule(hit.station,hit.module))) onSelect(hit.station)
  }
  function cancel() { down = null; hover(null) }
  const listeners = [['pointermove', move], ['pointerdown', start], ['pointerup', end], ['pointerleave', cancel], ['pointercancel', cancel]]
  for (const [type, handler] of listeners) canvas.addEventListener(type, handler)
  return () => {
    for (const [type, handler] of listeners) canvas.removeEventListener(type, handler)
    cancel()
  }
}
