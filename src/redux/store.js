import {configureStore} from "@reduxjs/toolkit"
import todReducer from "./slice/todoSlice.js"

export const store =configureStore({
    reducer:{
        todo:todReducer
    }
})
