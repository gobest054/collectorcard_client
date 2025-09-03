import axios from 'axios'

const postApi = axios.create({
	baseURL : 'http://localhost:8000'
})

const addToken = (token) => ({
	headers : { Authorization : `Bearer ${token}`}
})


// export const getCart = (token) => postApi.get('/cart', addToken(token))

export const deleteCartItem = (id, token) => postApi.delete(`/${id}`, addToken(token))

export const createCart = (body , token) => postApi.post('/cart', body, addToken(token))

export const getAllItems = (token) => postApi.get('/cart/:cartId', addToken(token))

export const removeItemFromCart = (id,token)=> postApi.delete(`/cart/${id}` , addToken(token))

