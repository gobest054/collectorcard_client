import React from 'react'
import logo from "../assets/logo.png"
import { Outlet } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'


function LayoutLogin() {

  const navigate = useNavigate()
  const hdlToHome = (e)=>{
        e.preventDefault();
        navigate("/")
    }

  return (
    <div>
        <nav className=" py-1 px-2 text-white h-22 flex items-center justify-center" style={{backgroundColor: "#281640"}}>
            <div className='flex  justify-center items-center h-screen'> 
                <img onClick={hdlToHome} src={logo} alt="logo" className='h-10 '/>
            </div>   
        </nav>
        <Outlet/>
    </div>

  )
}

export default LayoutLogin