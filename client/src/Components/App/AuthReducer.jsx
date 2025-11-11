import { createSlice } from "@reduxjs/toolkit"
const counterInitState = {
    count: 0,
    flag:false,
    role:"User"
}
const counterSlice = createSlice({
    name: "counter",
    initialState: counterInitState,
    reducers: {
        setCount: (state,action) => {
            state.count = Number( action.payload)
        },
        setFlag:(state,action)=>{
            state.flag=action.payload
        },
        setRole:(state,action)=>{
            state.role=action.payload
        }, scrollToTop : (state,action) => {
    window.scrollTo({
        top: action.payload,
        behavior: 'smooth' 
    })
}
    }
})
export const { setCount,setFlag,setRole,scrollToTop} =
    counterSlice.actions
export default counterSlice.reducer