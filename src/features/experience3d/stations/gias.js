import { box, material, label } from '../scene/primitives.js'
export function createGias(parent) {
  const frame = material(0x39485c, 0.48, 0.25), shelf = material(0x8894a8), carton = material(0xd5a36d), tape = material(0xeee0bb)
  for (const x of [-1.38, 1.38]) for (const z of [-0.56, 0.56]) box(parent, 0.12, 1.86, 0.12, x, 0.96, z, frame)
  for (const y of [0.12, 0.96, 1.80]) box(parent, 2.88, 0.10, 1.25, 0, y, 0, shelf)
  // Cinco caixas fictícias; na Fase 3 serão ligadas ao estado de inventário.
  for (const [x, y, z] of [[-0.89,0.43,0.1],[-0.06,0.43,0.1],[0.83,0.43,0.1],[-0.89,1.26,0.1],[0.12,1.26,0.1]]) {
    box(parent, 0.68, 0.52, 0.72, x, y, z, carton)
    box(parent, 0.14, 0.015, 0.72, x, y + 0.27, z, tape)
    box(parent, 0.14, 0.27, 0.015, x, y + 0.12, z + 0.37, tape)
  }
  box(parent, 0.69, 0.38, 0.08, 0.84, 1.25, 0.55, frame)
  label(parent, '05', 0.84, 1.25, 0.60, 0.62, 0.26, '#c2b9ff')
}
