import { configureStore } from '@reduxjs/toolkit'
import { productsApi } from './features/products/ProductApi'
import { loginApi } from './features/auth/LoginAPI'
import { registerApi } from './features/auth/RegisterAPI'
import cardReducer from './features/cart/CartSlice'
import authReducer from './features/auth/AuthSlice'

export const store = configureStore({
  reducer: {
    [productsApi.reducerPath]: productsApi.reducer,
    [loginApi.reducerPath]: loginApi.reducer,
    [registerApi.reducerPath]: registerApi.reducer,
    cart:cardReducer,
    auth:authReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
       productsApi.middleware,
       loginApi.middleware,
       registerApi.middleware
    ),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch