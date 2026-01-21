import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { ILoginFormInput } from '../../../interfaces'

export const loginApi = createApi({
  reducerPath: 'loginApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://fakestoreapi.com' }),
  endpoints: (build) => ({
    addUserData:build.mutation<any, ILoginFormInput>({
      query:(user) => ({
      url:'/auth/login',
      body:user,
      method:'post'

      })
    })
  }),
})

export const {  useAddUserDataMutation } = loginApi