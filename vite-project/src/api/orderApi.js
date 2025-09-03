import axios from "axios";

const orderApi = axios.create({
    baseURL : 'http://localhost:8000/order'
})

const addToken = (token) => ({
	headers : { Authorization : `Bearer ${token}`}
})

export const createOrder = (body, token) => orderApi.post('',body,addToken(token))



