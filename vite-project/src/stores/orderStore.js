import { create } from "zustand";
import { persist } from "zustand/middleware";
import useUserStore from "./userStore";
import { createOrder } from "../api/orderApi";


export const orderStore = create(
    persist(
        (set, get)=>({
            items: [],
            addCartItemToOrder: async(cartItems)=>{
                console.log("cartItems", cartItems)
                const token = useUserStore.getState().token
                const res = await createOrder({},token)
            }
        })
    )
)

export const useTotalStore = create(
  persist(
    (set) => ({
      totalPrice: 0,
      setTotalPrice: (price) => set({ totalPrice: price }),
      clearTotalPrice: () => set({ totalPrice: 0 }),
    }),
    {
      name: "order-total-storage", // ชื่อ key ใน localStorage
    }
  )
);