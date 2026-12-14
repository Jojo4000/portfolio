// Etiquetas transparentes e traços emissivos não devem projetar silhuetas falsas.
// As sombras ficam restritas a materiais opacos que representam superfícies físicas.
export function configureLabShadows(scene) {
  scene.traverse(node => {
    if(!node.isMesh)return
    const mats=Array.isArray(node.material)?node.material:[node.material]
    const physical=mats.every(mat=>mat?.isMeshStandardMaterial&&!mat.transparent)
    node.castShadow=physical&&!node.userData.noCastShadow
    node.receiveShadow=physical
  })
}
