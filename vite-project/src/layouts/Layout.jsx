import React, { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import logo from "../assets/logo.png"
import useUserStore from '../stores/userStore'
import { useCartStore } from '../stores/cartStore'
import { useNavigate , useLocation} from 'react-router-dom'
import axios from 'axios'

import Footer from './Footer'
function Layout() {
    const user = useUserStore(state => state.user)
    const logout = useUserStore(state => state.logout)
    const clearCart = useCartStore(state => state.clearCart)
    const token = useUserStore(state => state.token)

    const navigate = useNavigate()

    const getTotalItems = useCartStore(state => state.getTotalItems)
    const openCartModal = useCartStore(state => state.openCartModal)


    
    const { countInCart, setCountInCart } = useCartStore();
    const location = useLocation(); // สร้าง instance ของ useLocation
   




    const hdlToHome = (e) => {
        e.preventDefault();
        navigate("/")
    }

    const handleLogout = (e) => {
        e.preventDefault();
        logout();
        clearCart();
        navigate("/auth/login")
    }

     useEffect(() => {
        const fetchCartCount = async () => {
            if (token) {
                try {
                    const res = await axios.get("http://localhost:8000/cart/getCount", {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    setCountInCart(res.data.count);
                } catch (error) {
                    console.error("Failed to fetch cart count:", error);
                }
            } else {
                setCountInCart(0);
            }
        };

        // เรียกฟังก์ชันเมื่อ token หรือ location.pathname เปลี่ยนแปลง
        // ซึ่งจะทำให้โค้ดทำงานเมื่อกลับมาที่หน้า Home
        fetchCartCount();
    }, [token, setCountInCart, location.pathname]);

    return (
        <div className=''>
            <nav className=" py-1 px-2 text-white h-22" style={{ backgroundColor: "#281640" }}>
                <div className="flex justify-between items-center ">
                    <div className='flex gap-6'>
                        <div className=' flex flex-center justify-center items-center'>
                            <img onClick={hdlToHome} src={logo} alt="logo" className='h-10 ' />
                        </div>
                        <div className='flex flex-col items-center '>
                            <input type="text" placeholder="Search.." className="input input-primary" />
                            <div role="tablist" className="tabs tabs-border">
                                <a role="tab" className="tab">recommend</a>
                                <a role="tab" className="tab tab-active">yu-gi-oh</a>
                                <a role="tab" className="tab">pokemon</a>
                                <a role="tab" className="tab">vanguard</a>
                            </div>
                        </div>
                    </div>
                    <div className='flex space-x-6'>
                        <button
                            onClick={() => navigate("/cart")} // **เมื่อคลิก ให้เรียก openCartModal**
                            className="relative p-2 rounded-full hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            {countInCart > 0 && (
                                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
                                    {countInCart}
                                </span>
                            )}
                        </button>

                        {user ? (
                            <ul className="flex space-x-6">
                                <li><a href="/user/me/product" className="hover:text-gray-300">{user.username}</a></li>
                                <li><a onClick={handleLogout} className="hover:text-gray-300">logout</a></li>
                            </ul>
                        ) : (<ul className="flex space-x-6">
                            <li><a href="/auth/login" className="hover:text-gray-300">login</a></li>
                            <li><a href="/auth/register" className="hover:text-gray-300">register</a></li>
                        </ul>)}

                    </div>


                </div>
            </nav>

            <Outlet />
            <Footer />
        </div>

    )
}

export default Layout