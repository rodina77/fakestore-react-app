import { createSlice } from "@reduxjs/toolkit"

 interface AuthState {
  token: string | null
  username: string | null
  isAuthenticated: boolean
}

const initialState: AuthState = {
  token: localStorage.getItem("token"),
  username: localStorage.getItem("username"),
  isAuthenticated: !!localStorage.getItem("token"), 
}

 const authSlice = createSlice({
    name:'auth', 
    initialState, 
    reducers:{
        loginSuccess : (state, action) =>{
            state.token = action.payload.token
            state.username = action.payload.username
            state.isAuthenticated = true
            localStorage.setItem('token', action.payload.token)
            localStorage.setItem('username', action.payload.username)
        },
        logoutSuccess :(state)=>{
            state.token= null 
            state.username=null
            state.isAuthenticated=false
            localStorage.removeItem('token')
            localStorage.removeItem('username')

        }
    }
 })

export const { loginSuccess, logoutSuccess } = authSlice.actions
 export default authSlice.reducer