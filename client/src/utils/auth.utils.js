import axios from "axios";

export const API = axios.create({
    baseURL: "http://localhost:5000",
    withCredentials : true
})

export const SignInUser = async(formData)=>{
    const res = await API.post('/user/signin', formData);
    return res;
}

export const RegisterUser = async (formData)=>{
     const res = await API.post('/user/signup' , formData);
     return res;
}