import React, { useEffect, useState } from 'react'
import { useCartStore } from '../stores/cartStore.js'
import useUserStore from '../stores/userStore.js';
import { toast, ToastContainer } from 'react-toastify';
import { Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';


function CartModal() {

    // const [itemInCart, setItemInCart] = useState([])
    const [total, setTotal] = useState(0)


    const getTotalPrice = useCartStore(state => state.getTotalPrice)
    // const isCartModalOpen = useCartStore(state=> state.isCartModalOpen)
    const closeCartModal = useCartStore(state => state.closeCartModal)
    // const userId = useCartStore(state=>state.userId)
    const createOrder = useCartStore(state => state.createOrder)

    const clearCart = useCartStore(state=> state.clearCart)

    const token = useUserStore(state => state.token)
    const user = useUserStore(state => state.user)
    const navigate = useNavigate()
    const params = useParams()

    
    const removeFromCart = useCartStore(state => state.removeFromCart);
   
    const { items: cartItems, setItemToCart } = useCartStore();


    console.log(cartItems)

    console.log("userId", user?.id);

    console.log(params)

    // useEffect(() => {

    //     const fetchCartItem = async () => {
    //         try {
    //             console.log('token', token)
    //             const response = await axios.get("http://localhost:8000/cart/mycart", { headers: { Authorization: `Bearer ${token}` } })
    //             console.log("response", response.data.cart)
    //             setItemToCart(response.data.cart)
    //         } catch (err) {
    //             console.log(err)
    //             const errMsg = err.response?.data?.message || err.message || "Failed to fetch products.";
    //             toast.error(errMsg);
    //         }

    //     }
    //     fetchCartItem()
    // }, [token, setItemToCart])

    const hdlCheckOutCartClick = async () => {
        try {
            console.log(token)
            const cartItemId = cartItems.reduce((acc, item) => {
                acc.push(item.id)
                return acc
            }, [])
            console.log('cartItemId', cartItemId)
            const data = { cartItemId }
            const response = await axios.post("http://localhost:8000/order", data, { headers: { Authorization: `Bearer ${token}` } })
            console.log("response", response)
            const orderId = response.data.order.id
            console.log('orderId', orderId)


            clearCart()
            navigate(`/order/${orderId}`)

        } catch (error) {
            console.log(error)
            const errMsg = error.response?.data?.message || error.message || "Failed to fetch products.";
            toast.error(errMsg);
        }


    }

    

    const hdlContinueShopping = async () => {
        navigate(`/`)
    }



    useEffect(() => {
        console.log("cart model")
        console.log("cartItem", cartItems)
    }, [])

    useEffect(() => {
        if (cartItems.length > 0) {
            const sum = cartItems.reduce((acc, item) => {
                // ใช้ Optional Chaining (?.) เพื่อเข้าถึง item.product.price อย่างปลอดภัย
                return acc + Number(item.product?.price) * (item.quantity || 1);
            }, 0);
            setTotal(sum);
        } else {
            setTotal(0);
        }
    }, [cartItems]);

    // useEffect(() => {
    //     const fetchAndSetCartItems = async () => {
    //         if (token) {
    //             try {
    //                 const response = await axios.get("http://localhost:8000/cart/mycart", { headers: { Authorization: `Bearer ${token}` } })
    //                 setItemToCart(response.data.cart)
    //             } catch (err) {
    //                 console.error("Failed to fetch cart items:", err)
    //                 toast.error("Failed to fetch cart items.")
    //                 setItemToCart([])
    //             }
    //         }
    //     };

    //     fetchAndSetCartItems()
    // }, [token, setItemToCart])



    // if(!isCartModalOpen){
    //     return null
    // }
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold">Your Cart</h2>
                    {/* <button onClick={closeCartModal} className="text-gray-500 hover:text-gray-700 text-xl font-bold">&times;</button> */}
                </div>
                {cartItems.length === 0 ? (
                    <div>
                        <p className="text-center text-gray-600 pb-4">Your cart is empty.</p>
                        <div className='flex justify-center'>
                            <button onClick={hdlContinueShopping} className="btn  bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded">Continue Shopping</button>
                        </div>
                    </div>                    
                ) : (
                    <div>
                        {cartItems.map(item => (
                            <div key={item.id} className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
                                <div className="flex items-center">
                                    {/* ใช้ Optional Chaining สำหรับ images */}
                                    {item.product?.images?.[0]?.imageUrl && (
                                        <img src={item.product.images[0].imageUrl} alt={item.product?.productName} className="w-16 h-16 object-cover rounded mr-4" />
                                    )}
                                    <div>
                                        {/* ใช้ Optional Chaining สำหรับ productName และ title */}
                                        <span className="font-semibold text-lg">{item.product?.productName}</span>
                                        <p className="text-gray-600 text-sm">{item.product?.title}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    {/* ใช้ Optional Chaining สำหรับ price */}
                                    <span className="font-bold text-lg text-green-700">${parseFloat(item.product?.price).toFixed(2)}</span>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-red-500 hover:text-red-700 text-sm font-semibold"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                        <div className="mt-6 pt-4 border-t-2 border-gray-300 flex justify-between items-center">
                            <span className="text-xl font-bold">Total:</span>
                            <span className="text-2xl font-extrabold text-green-800">${total.toFixed(2)}</span>
                        </div>
                        <div className="mt-6 flex justify-end space-x-4">
                            <button onClick={hdlContinueShopping} className="btn bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded">Continue Shopping</button>

                            <button className="btn bg-blue-500 text-white hover:bg-blue-600 px-4 py-2 rounded" onClick={hdlCheckOutCartClick}>Proceed to Checkout</button>

                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default CartModal