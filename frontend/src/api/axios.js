import axios from "axios";

const api=axios.create({
    baseUrl:"http://localhost:3002",
    withCredentials:true,
});

export default api;