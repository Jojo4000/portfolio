import * as THREE from 'three'

export const SCAN_SECONDS = 1.35
// Vertex shader: coordenadas locais -> espaço de vista -> clip space.
// UV segue para o fragment shader por interpolação dos vértices.
export const scanVertex = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`
// Fragment shader: uma banda de luz atravessa o eixo U, com cauda suave.
// A máscara de borda evita uma placa retangular opaca sobre a geometria.
export const scanFragment = `
uniform vec3 uColor;
uniform float uProgress;
uniform float uStrength;
varying vec2 vUv;
void main() {
  float head = mix(-0.15, 1.15, uProgress);
  float d = abs(vUv.x - head);
  float beam = 1.0 - smoothstep(0.015, 0.16, d);
  float edge = smoothstep(0.0, 0.15, vUv.y) *
               (1.0 - smoothstep(0.85, 1.0, vUv.y));
  float alpha = edge * uStrength * (0.23 + 0.67 * beam);
  gl_FragColor = vec4(uColor * (0.8 + 0.65 * beam), alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`
export function createStationScan(root, color, placement={width:3.24,height:.07,position:[0,.397,1.409]}) {
  const uniforms = {
    uColor: { value: new THREE.Color(color) },
    uProgress: { value: 1 },
    uStrength: { value: 0 },
  }
  const material = new THREE.ShaderMaterial({
    uniforms, vertexShader: scanVertex, fragmentShader: scanFragment,
    transparent: true, depthWrite: false, toneMapped: true,
  })
  // Faixa fina acima da placa, em coordenadas locais da estação.
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(placement.width,placement.height), material)
  mesh.position.set(...placement.position)
  mesh.userData.ignorePicking = true
  mesh.visible = false
  root.add(mesh)
  let age = SCAN_SECONDS, enabled = false
  function trigger() { age = 0; enabled = true }
  function update(dt, { active = false, paused = false, reduced = false } = {}) {
    if (!active) { enabled = false; age = SCAN_SECONDS }
    else if (!enabled) trigger()
    if (reduced) age = SCAN_SECONDS
    else if (!paused) age = Math.min(SCAN_SECONDS, age + Math.max(0, dt))
    mesh.visible = active
    uniforms.uProgress.value = age / SCAN_SECONDS
    uniforms.uStrength.value = active ? 0.9 : 0
  }
  return { mesh, trigger, update }
}
