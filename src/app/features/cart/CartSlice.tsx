import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { ICartProps } from "../../../interfaces"

interface CartState {
  productsList: ICartProps[]
}

const initialState: CartState = {
  productsList: [],
}
const cartSlice = createSlice({
    name:'cart',
    initialState,
   reducers: {
    addedToCartAction: (state, action: PayloadAction<ICartProps>) => {
      const existingProduct = state.productsList.find((product)=> product.id === action.payload.id)
      if(existingProduct) {
        existingProduct.quantity+=1
      }else{
      state.productsList.push({...action.payload, quantity:1})
      }
    },
    clearAllAction: (state) => {
      state.productsList = []
    },
    clearOneProduct: (state, action) => {
      state.productsList = state.productsList.filter((product)=> product.id !== action.payload)
    },
    increaseQuantity :(state, action)=>{
       const product = state.productsList.find((product) => product.id === action.payload)
       if(product) product.quantity +=1

    },
    decreaseQuantity :(state, action)=>{
       const product = state.productsList.find((product) => product.id === action.payload)
       if(product) product.quantity -=1

    }
  },
})


export const { addedToCartAction , clearAllAction, clearOneProduct, decreaseQuantity , increaseQuantity} = cartSlice.actions
export default cartSlice.reducer