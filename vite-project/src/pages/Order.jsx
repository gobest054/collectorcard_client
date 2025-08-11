
  // src/pages/OrderConfirmationPage.jsx (หรือชื่อที่คุณใช้)
import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';

function OrderConfirmationPage() {
    const location = useLocation();
    const [orderId, setOrderId] = useState(null);

    useEffect(() => {
        // ดึง orderId จาก state ที่ส่งมาจาก navigate
        if (location.state && location.state.orderId) {
            setOrderId(location.state.orderId);
        }
    }, [location.state]);

    return (
        <div className="container mx-auto p-8 text-center min-h-[60vh] flex flex-col justify-center items-center">
            <h1 className="text-4xl font-bold text-green-600 mb-4">Order Confirmed!</h1>
            <p className="text-xl text-gray-700 mb-6">
                Thank you for your purchase. Your order has been placed successfully.
            </p>
            {orderId ? (
                <p className="text-2xl font-semibold text-blue-800 mb-8">
                    Your Order ID: <span className="underline">{orderId}</span>
                </p>
            ) : (
                <p className="text-lg text-gray-600 mb-8">
                    Your order is being processed.
                </p>
            )}
            <Link 
                to="/" 
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg"
            >
                Continue Shopping
            </Link>
        </div>
    );
}



export default OrderConfirmationPage