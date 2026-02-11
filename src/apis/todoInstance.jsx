import axios from "axios"

export const  todoInstance=axios.create({
        baseURL:`http://localhost:5500/api`,
        headers:{
            "Content-Type":"application/json"
        }
})