import axios from "axios"

const api = axios.create({
    baseURL: "https://pharmora-backend-btc5.onrender.com/api"
})

export default api;