import React from 'react'
import { useCartStore } from '../stores/cartStore.js'
import useUserStore from '../stores/userStore.js';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function CartModal() {
    const cartItems = useCartStore(state => state.items);
    const removeFromCart = useCartStore(state => state.removeFromCart);
    const getTotalPrice = useCartStore(state => state.getTotalPrice)
    const isCartModalOpen = useCartStore(state=> state.isCartModalOpen)
    const closeCartModal = useCartStore(state=>state.closeCartModal)
    // const userId = useCartStore(state=>state.userId)
    const createOrder = useCartStore(state=>state.createOrder)
    const token = useUserStore(state=>state.token)
    const user = useUserStore(state => state.user)
    const navigate = useNavigate()

    console.log(cartItems)

    console.log("userId", user?.id);

    const hdlCheckOutCartClick = async ()=>{
        try {
                const body = new FormData();
                body.append("userId", user?.id)
                body.append("totalAmount", getTotalPrice())
                body.append("CartItems", cartItems)
                const resp = await createOrder(body, token, user);

                console.log(resp);
                // alert(resp.data)
                // console.log(body);
        } catch (error) {
            console.log(error);
        }
    }
    

    if(!isCartModalOpen){
        return null
    }
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold">Your Cart</h2>
                    <button onClick={closeCartModal} className="text-gray-500 hover:text-gray-700 text-xl font-bold">&times;</button>
                </div>
                {cartItems.length === 0 ? (
                    <p className="text-center text-gray-600">Your cart is empty.</p>
                ) : (
                    <div>
                        {/* แสดงรายการสินค้าในตะกร้า */}
                        {cartItems.map(item => (
                            <div key={item.productId} className="flex justify-between items-center py-3 border-b border-gray-200 last:border-b-0">
                                <div className="flex items-center">
                                    {item.image && item.image.length > 0 && (
                                        <img src={item.image[0].imageUrl} alt={item.productName} className="w-16 h-16 object-cover rounded mr-4" />
                                    )}
                                    <div>
                                        <span className="font-semibold text-lg">{item.productName}</span>
                                        <p className="text-gray-600 text-sm">{item.title}</p>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <span className="font-bold text-lg text-green-700">${parseFloat(item.price).toFixed(2)}</span>
                                    <button
                                        onClick={() => removeFromCart(item.productId)}
                                        className="text-red-500 hover:text-red-700 text-sm font-semibold"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                        <div className="mt-6 pt-4 border-t-2 border-gray-300 flex justify-between items-center">
                            <span className="text-xl font-bold">Total:</span>
                            <span className="text-2xl font-extrabold text-green-800">${getTotalPrice().toFixed(2)}</span>
                        </div>
                        <div className="mt-6 flex justify-end space-x-4">
                            <button onClick={closeCartModal} className="btn bg-gray-300 hover:bg-gray-400 px-4 py-2 rounded">Continue Shopping</button>
                            <button className="btn bg-blue-500 text-white hover:bg-blue-600 px-4 py-2 rounded" onClick={hdlCheckOutCartClick}>Proceed to Checkout</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default CartModal