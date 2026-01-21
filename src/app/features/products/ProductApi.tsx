import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { IFormInput } from '../../../interfaces'

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://fakestoreapi.com' }),
  endpoints: (build) => ({
    getProducts: build.query<any[],void>({
      query: () => "/products",
    }),
    getOneProduct: build.query<any,number>({
      query: (id) => `/products/${id}`,
    }),
    getProductsCategory: build.query<string[],void>({
      query: () => `/products/categories`,
    }),
    addProduct:build.mutation<any, IFormInput>({
      query:(product) => ({
      url:'/products',
      body:product,
      method:'post'

      })
    })
  }),
})

export const { useGetProductsQuery, useGetOneProductQuery, useGetProductsCategoryQuery , useAddProductMutation } = productsApi