import React, { useState } from 'react'
import { Upload, QrCode, Banknote, CreditCard } from "lucide-react";
import qrCode from "../assets/IMG_4366.JPG"
import { useTotalStore } from '../stores/orderStore';
import useUserStore from "../stores/userStore";
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function Payment() {

    const [slip, setSlip] = useState(null);
    const { totalPrice } = useTotalStore()

    const navigate = useNavigate()

    const { id } = useParams()

    const token = useUserStore(state => state.token)

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            setSlip(e.target.files[0]);
        }
    };

    const updateOrderStatus = async (id, newStatus, token) => {
        try {
            const res = axios.patch(`http://localhost:8000/order/${id}`, { status: newStatus }, { headers: { Authorization: `Bearer ${token}` } })
        } catch (error) {
            console.log(error)
            throw error
        }
    }

    const hdlClickConfirm = () => {
        updateOrderStatus(id, "SHIPPED",token)

        navigate(`/order/${id}/confirm`);
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="w-full max-w-md p-6 shadow-lg rounded-2xl bg-white">
                {/* Header */}
                <h2 className="text-xl font-semibold text-center mb-4 flex items-center justify-center gap-2">
                    <CreditCard className="w-6 h-6 text-blue-600" />
                    สแกนเพื่อชำระเงิน
                </h2>

                {/* QR Code */}
                <div className="flex justify-center mb-4">
                    <div className="p-4 border rounded-xl bg-gray-100">
                        <img src={qrCode} ></img>
                    </div>
                </div>

                {/* Payment Info */}
                <div className="space-y-2 text-center">
                    <p className="text-lg font-medium flex justify-center items-center gap-2">
                        <Banknote className="w-5 h-5 text-green-600" />
                        จำนวนเงิน: <span className="text-green-600">{totalPrice} บาท</span>
                    </p>
                    <p className="text-gray-600 text-sm">ธนาคาร: KBANK - 029-3-205-191</p>
                </div>

                {/* Upload Slip */}
                <div className="mt-6">
                    <label className="flex items-center justify-center w-full p-4 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:bg-gray-50 gap-2">
                        <Upload className="w-5 h-5 text-gray-600" />
                        <span>{slip ? slip.name : "อัปโหลดหลักฐานการโอนเงิน"}</span>
                        <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                    </label>
                </div>

                {/* Confirm Button */}
                <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition" onClick={hdlClickConfirm}>
                    ยืนยันการชำระเงิน
                </button>
            </div>
        </div>
    )
}

export default Payment