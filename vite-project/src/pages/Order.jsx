
// src/pages/OrderConfirmationPage.jsx (หรือชื่อที่คุณใช้)
import React, { useEffect, useState } from "react";
import useUserStore from "../stores/userStore";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { useTotalStore } from "../stores/orderStore"


function Order() {

  const navigate = useNavigate();



  const [itemOrder, setItemOrder] = useState([])

  const { totalPrice, setTotalPrice } = useTotalStore();

  const token = useUserStore(state => state.token)

  const { id } = useParams()


  const updateOrderStatus = async (id, newStatus, token) => {
      try {
        const res = axios.patch(`http://localhost:8000/order/${id}`, { status: newStatus }, { headers: { Authorization: `Bearer ${token}` } })
      } catch (error) {
        console.log(error)
        throw error
      }
    }

  const hdlClickPayment = () => {

    updateOrderStatus(id, "CONFIRMED", token)

    navigate(`/order/${id}/payment`);
  }
  useEffect(() => {
    const fetchOrderItems = async () => {

      try {
        console.log('token', token)
        console.log('id', id)
        const res = await axios.get(`http://localhost:8000/order/${id}`, { headers: { Authorization: `Bearer ${token}` } })
        console.log("res", res.data.order.totalAmount)

        setItemOrder(res.data.order)
        setTotalPrice(res.data.order.totalAmount)

        console.log('totalPrice', totalPrice)


      } catch (err) {
        console.log(err)
        const errMsg = err.response?.data?.message || err.message || "Failed to fetch products.";
        toast.error(errMsg);
      }
    }

    fetchOrderItems()
  }, [])
  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Order Info */}
      <div className="bg-white shadow rounded-2xl p-6 mb-6">
        <h1 className="text-2xl font-bold mb-2">Order #{itemOrder.id}</h1>
        <p className="text-gray-600">📍 Address:{itemOrder.userAddress}</p>
        <p className="text-gray-600">💰 Total: {itemOrder.totalAmount} THB</p>
      </div>

      {/* Order Items */}
      <div className="grid gap-4">
        {itemOrder.OrderItem?.map((item) => (
          <div
            key={item.id}
            className="flex items-center bg-white shadow rounded-2xl p-4"
          >
            {/* รูปสินค้า */}
            <img
              src={item.product.images[0].imageUrl || "/placeholder.png"}
              alt={item.productName}
              className="w-24 h-24 object-cover rounded-xl mr-4"
            />

            {/* รายละเอียดสินค้า */}
            <div className="flex-1">
              <h2 className="text-lg font-semibold">{item.productName}</h2>
              <p className="text-gray-500">{item.products?.title}</p>
            </div>

            {/* ราคา */}
            <div className="text-right">
              <p className="text-lg font-bold text-blue-600">
                {item.priceAtOrder} THB
              </p>
            </div>
          </div>
        ))}
        <button className="btn bg-blue-500 text-white hover:bg-blue-600 px-4 py-2 rounded" onClick={hdlClickPayment} >Payment</button>
      </div>
    </div>
  );
}



export default Order