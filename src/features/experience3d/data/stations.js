// Convenção espacial: X = esquerda/direita; Y = altura; Z positivo = frente.
// A posição de cada estação é relativa ao chão; as poses estão em coordenadas do mundo.
export const OVERVIEW = Object.freeze({ position: [1.65, 6.4, 15.2], target: [0, 2.05, -0.35] })
export const STATIONS = Object.freeze([
  { projectId: 'photo-organizer', label: '01 / Organizar', x: -4.25, accent: 0xf0ac66, pose: { position: [-4.25, 4.15, 6.8], target: [-4.25, 1.95, 0] } },
  { projectId: 'gias', label: '02 / Controlar', x: 0, accent: 0x9ca5fc, pose: { position: [0, 4.15, 6.8], target: [0, 1.95, 0] } },
  { projectId: 'portfolio', label: '03 / Apresentar', x: 4.25, accent: 0xbca3ff, pose: { position: [4.25, 4.15, 6.8], target: [4.25, 1.95, 0] } },
])
export const FOV = 42 // Campo de visão vertical em graus, não radianos.
// Mantém a bancada enquadrada em ecrãs estreitos aumentando a distância ao alvo.
// Em ecrãs largos aproximamos a câmara até ao limite de 70% da distância de referência.
export function overviewDistanceFactor(aspect) {
  return Math.max(0.70, 1.48 / Math.max(0.4, aspect))
}

// null representa a vista geral. IDs desconhecidos nunca produzem uma pose inválida.
export function resolveStation(id) {
  return STATIONS.find(station => station.projectId === id) ?? null
}
