import axios from "axios";

import {BASE_URL} from"./apiPaths";

const axiosInstance = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers:{
        "Content-Type":"application/json",
        Accept:"application/json",
    },
})

//Request interceptor to add token to headers

axiosInstance.interceptors.request.use(
    (config)=>{
        const accessToken = localStorage.getItem("accessToken");
        if(accessToken){
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error)=>{
        return Promise.reject(error);
    }
)

//Response interceptor to handle responses globally
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        //Handle common error globally
        if(error.response){
            if(error.response.status === 401){
                localStorage.removeItem("accessToken");
                window.location.href = "/login";
            }else if(error.response.status ===500){
                console.error("Server error. Please try again later.");
            }
        } else if(error.request.status ==="ECONNABORTED"){
            console.error("Request timed out. Please check your connection.");
        } else {
            console.error("An unexpected error occurred.");
        }
        return Promise.reject(error);
    }
)

export default axiosInstance;