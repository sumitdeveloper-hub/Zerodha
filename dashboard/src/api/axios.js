import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000", // Backend ka base URL
  withCredentials: true,            // Har request ke saath cookies automatically jayengi
});

export default api;