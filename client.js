import axios from "axios";


export const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_CATEGORY,
    headers: {
        "Content-Type": "application/json",
    },
});


export const productInstance = axios.create({
    baseURL: import.meta.env.VITE_VENDOR_PRODUCT_UPLOAD,
    headers: {
        "Content-Type": "application/json",
    },
});

export const authInstance = axios.create({
    baseURL: import.meta.env.VITE_AUTH,
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true,
});

export const vendorAuthInstance = axios.create({                   
    baseURL:import.meta.env.VITE_AUTH_VENDOR_REGISTRATION,
    headers: {
        "Content-Type": "application/json",
    },
    

})





export const cartInstance = axios.create({
    baseURL: import.meta.env.VITE_CART,
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true
})

export const orderInstance = axios.create({
    baseURL: import.meta.env.VITE_ORDER,
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true
})

export const wishListInstace = axios.create({
    baseURL:import.meta.env.VITE_WISHLIST,
    headers:{
         "Content-Type": "application/json",
    },
    withCredentials:true
})

