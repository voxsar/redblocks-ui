import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:3001/api", // Change to your backend URL
  withCredentials: true, // Allows sending cookies with every request
});

export default api;