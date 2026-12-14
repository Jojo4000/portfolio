import * as THREE from 'three'

// A geometria define a forma, o material define a resposta à luz.
export function box(parent, width, height, depth, x, y, z, material) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material)
  mesh.position.set(x, y, z)
  parent.add(mesh)
  return mesh
}
export function material(color, roughness = 0.7, metalness = 0.05) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness })
}
export function group(parent, x = 0, y = 0, z = 0) {
  const node = new THREE.Group()
  node.position.set(x, y, z)
  parent.add(node)
  return node
}
// CanvasTexture é gerada localmente, sem imagens ou fontes externas.
export function label(parent, text, x, y, z, width = 2.8, height = 0.3, color = '#f0eff7') {
  const canvas = document.createElement('canvas')
  canvas.width = 768; canvas.height = 96
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D indisponível para as etiquetas.')
  ctx.clearRect(0, 0, 768, 96)
  ctx.font = '600 43px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
  ctx.fillStyle = color; ctx.fillText(text, 384, 48, 740)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }))
  mesh.position.set(x, y, z)
  parent.add(mesh)
  return mesh
}

// A textura é criada uma única vez. Atualizar o texto não cria materiais nem texturas novas.
export function dynamicLabel(parent, text, x, y, z, width, height, color = '#f0eff7') {
  const mesh = label(parent, text, x, y, z, width, height, color)
  const texture = mesh.material.map
  const canvas = texture.image
  const ctx = canvas.getContext('2d')
  let previousText = text, previousColor = color
  function setText(next, nextColor = color) {
    if (next === previousText && nextColor === previousColor) return
    previousText = next; previousColor = nextColor
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = nextColor
    ctx.fillText(next, canvas.width / 2, canvas.height / 2, canvas.width - 28)
    texture.needsUpdate = true
  }
  return { mesh, setText }
}

// Uma geometria unitária e um material para N caixas estáticas; as matrizes
// de instância guardam escala (dimensões) e translação (posição) individuais.
export function instancedBoxes(parent,entries,material){
  const mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),material,entries.length)
  const matrix=new THREE.Matrix4()
  entries.forEach(([w,h,d,x,y,z],i)=>{
    matrix.makeScale(w,h,d);matrix.setPosition(x,y,z);mesh.setMatrixAt(i,matrix)
  })
  mesh.instanceMatrix.needsUpdate=true
  mesh.computeBoundingSphere()
  parent.add(mesh)
  return mesh
}
