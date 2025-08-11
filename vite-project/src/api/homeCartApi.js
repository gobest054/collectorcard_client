import axios from 'axios'

const postApi = axios.create({
	baseURL : 'http://localhost:8000'
})

const addToken = (token) => ({
	headers : { Authorization : `Bearer ${token}`}
})

export const createOrder = (body,token) => postApi.post('/', body ,addToken(token))

export const getCart = (token) => postApi.get('/', addToken(token))

export const deleteCartItem = (id, token) => postApi.delete(`/${id}`, addToken(token))


