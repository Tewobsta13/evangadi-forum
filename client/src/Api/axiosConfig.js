import axios from "axios";

const axiosBase = axios.create({
  // baseURL: "http://localhost:5500/api",
  // baseURL: "https://evangadiforum.be.birhann.com/api",
  baseURL: "https://evangadiforum-k32f.onrender.com",
});

export default axiosBase;
