import React from 'react'
import { useNavigate } from "react-router-dom";


function Confirm() {

    const navigate = useNavigate();

    const hdlConfirm = () => {
        // ยิง API เปลี่ยนสถานะ order => "PAID"
        navigate(`/`);
    };
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
            <div className="bg-white p-10 rounded-lg shadow-md text-center max-w-md w-full">
                <div className="text-pink-500 text-4xl mb-4">✓</div>
                <h2 className="text-lg font-semibold mb-2">Hey,</h2>
                <p className="text-lg font-bold mb-2">Your Order is Confirmed!</p>
                <p className="text-gray-600 mb-6">
                    We'll send you a shipping confirmation email as soon as your order ships.
                </p>
                <button
                    onClick={hdlConfirm}
                    className="bg-pink-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-pink-600"
                >
                    Home
                </button>
            </div>
        </div>
    )
}

export default Confirm