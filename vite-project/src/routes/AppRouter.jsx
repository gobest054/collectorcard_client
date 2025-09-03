import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Layout from '../layouts/Layout'
import Register from '../pages/Register'
import LayoutLogin from '../layouts/LayoutLogin'
import Me from '../pages/Me'
import ProductMe from '../pages/ProductMe'
import ProductByParamsId from '../pages/ProductByParamsId'
import ProductById from '../pages/ProductById'
import Cart from '../pages/Cart'
import Order from "../pages/Order";
import Payment from '../pages/Payment'
import Confirm from '../pages/Confirm'

function AppRouter() {
  return (
   <Routes>

    <Route path='/' element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path='cart' element={<Cart/>}/>


    </Route>
     <Route path='/order/:id' element={<Layout/>}>
        <Route index element={<Order/>}/>
        <Route path='payment' element={<Payment/>}/>
        <Route path='confirm' element={<Confirm/>}/>
        
    </Route>

    <Route path='/auth' element={<LayoutLogin/>}>
        <Route path='login' element={<Login/>}/>
        <Route path='register' element={<Register/>}/>
    </Route>
     <Route path='/user/me/product' element={<Layout/>}>
        <Route index element={<Me/>}/>
        <Route path=':productId' element={<ProductByParamsId/>}/>
    </Route>
     <Route path='/product' element={<Layout/>}>
        <Route index element={<Home/>}/>
        <Route path=':productId' element={<ProductById/>}/>
    </Route>

   </Routes>
  )
}

export default AppRouter