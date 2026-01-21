import type { RootState } from "../../store"

export const selectCartTotalPrice = (state: RootState) =>
  state.cart.productsList.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  )
