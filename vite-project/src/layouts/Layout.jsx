import React from 'react'
import { Outlet } from 'react-router-dom'
import logo from "../assets/logo.png"
import useUserStore from '../stores/userStore'
import { useCartStore } from '../stores/cartStore'
import { useNavigate } from 'react-router-dom'
import CartModal from '../components/CartModal'
function Layout() {
    const user = useUserStore(state => state.user)
    const logout = useUserStore(state => state.logout)
    const navigate = useNavigate()

    const getTotalItems = useCartStore(state=>state.getTotalItems())
    const openCartModal = useCartStore(state=>state.openCartModal)

    const hdlToHome = (e) => {
        e.preventDefault();
        navigate("/")
    }

    const handleLogout = (e) => {
        e.preventDefault();
        logout();
        navigate("/auth/login")
    }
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
                        onClick={openCartModal} // **เมื่อคลิก ให้เรียก openCartModal**
                        className="relative p-2 rounded-full hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                    >
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        {getTotalItems > 0 && (
                            <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
                                {getTotalItems}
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
            <CartModal/>
            <Outlet />
            <footer className="footer sm:footer-horizontal bg-base-200 text-base-content p-10" style={{ backgroundColor: "#281640" }}>
                <nav>
                    <h6 className="footer-title">Services</h6>
                    <a className="link link-hover">Branding</a>
                    <a className="link link-hover">Design</a>
                    <a className="link link-hover">Marketing</a>
                    <a className="link link-hover">Advertisement</a>
                </nav>
                <nav>
                    <h6 className="footer-title">Company</h6>
                    <a className="link link-hover">About us</a>
                    <a className="link link-hover">Contact</a>
                    <a className="link link-hover">Jobs</a>
                    <a className="link link-hover">Press kit</a>
                </nav>
                <nav>
                    <h6 className="footer-title">Legal</h6>
                    <a className="link link-hover">Terms of use</a>
                    <a className="link link-hover">Privacy policy</a>
                    <a className="link link-hover">Cookie policy</a>
                </nav>
                <form>
                    <h6 className="footer-title">Newsletter</h6>
                    <fieldset className="w-80">
                        <label>Enter your email address</label>
                        <div className="join">
                            <input
                                type="text"
                                placeholder="username@site.com"
                                className="input input-bordered join-item" />
                            <button className="btn btn-primary join-item">Subscribe</button>
                        </div>
                    </fieldset>
                </form>
            </footer>
        </div>

    )
}

export default Layout