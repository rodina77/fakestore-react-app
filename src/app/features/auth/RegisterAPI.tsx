import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { ILoginFormInput } from '../../../interfaces'

export const registerApi = createApi({
  reducerPath: 'registerApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://fakestoreapi.com' }),
  endpoints: (build) => ({
    signUserData:build.mutation<any, ILoginFormInput>({
      query:(user) => ({
      url:'/users',
      body:user,
      method:'post'

      })
    })
  }),
})

export const {  useSignUserDataMutation } = registerApi