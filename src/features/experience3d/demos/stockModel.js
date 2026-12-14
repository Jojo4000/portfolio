// Uma unidade corresponde a uma caixa visível. O limite é a capacidade desta maquete.
export const STOCK_CAPACITY = 6
export const LOW_STOCK_THRESHOLD = 2
export const INITIAL_STOCK = 5
export const initialStock = () => ({ quantity: INITIAL_STOCK, movements: [] })
export function stockStatus(quantity) {
  return quantity === 0 ? 'empty' : quantity <= LOW_STOCK_THRESHOLD ? 'low' : 'ok'
}
export function stockReducer(state, action) {
  if (action.type === 'reset') return initialStock()
  if (action.type !== 'add' && action.type !== 'remove') return state
  const delta = action.type === 'add' ? 1 : -1
  const quantity = Math.min(STOCK_CAPACITY, Math.max(0, state.quantity + delta))
  if (quantity === state.quantity) return state
  return { quantity, movements: [{ delta, quantity }, ...state.movements].slice(0, 5) }
}
