import axios from 'axios'

const postApi = axios.create({
	baseURL : 'http://localhost:8000/user/me/product'
})

const addToken = (token) => ({
	headers : { Authorization : `Bearer ${token}`}
})

export const createProduct = (body,token) => postApi.post('', body ,addToken(token))

export const getAllProduct = (token) => postApi.get('/product', addToken(token))

export const deleteProduct = (id, token) => postApi.delete(`/${id}`, addToken(token))

export const updateProduct = (id, body, token) => postApi.patch(`${id}`,body, addToken(token))

