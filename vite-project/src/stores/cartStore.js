import { toast } from "react-toastify";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import useUserStore from "./userStore";
import {createOrder} from "../api/homeCartApi"

export const useCartStore = create(
    persist(
        (set, get) => ({
            items: [],
            isCartModalOpen: false,
            openCartModal: () => {
                set({ isCartModalOpen: true })
                console.log("Cart Modal State: Opened");
            },
            closeCartModal: () => {
                set({ isCartModalOpen: false })
                console.log("Cart Modal State: Closed");
            },

            addToCart: (product) => {
                set((state) => {
                    const loggedInUserId = useUserStore.getState().user?.id
                    console.log("Logged In User ID (inside addToCart):", loggedInUserId);
                    console.log("Product Owner ID:", product.ownerId);


                    if (loggedInUserId && product.ownerId === loggedInUserId) {
                        toast.error("You cannot add your own product to the cart.")
                        return state
                    }
                    const existingItem = state.items.find(items => items.productId === product.productId)
                    if (existingItem) {
                        toast.info(`This product is already in your cart`)
                        return state;
                    }
                    if (state.items.length > 0) {
                        const currentSellerIdInCart = state.items[0].ownerId

                        if (product.ownerId !== currentSellerIdInCart) {
                            toast.error("You can only purchase item from one seller at a time. Please clear your cart first")
                            return state
                        }
                    }
                    toast.success(`${product.productName} added to cart!`)
                    return {
                        items: [...state.items, product]
                    }

                })
            },
            removeFromCart: (productId) => {
                set((state) => ({
                    items: state.items.filter(item => item.productId !== productId),
                }))
                toast.info("Item removed from cart");
            },
            clearCart: () => {
                set({ items: [] })
                toast.info("Cart cleared")
                set({ isCartModalOpen: false })
            },
            createOrder: async (body, token, user)=>{
                set({item :[]})
                set({isCartModalOpen: false})
                const resp = await createOrder(body, token)
                console.log(resp.data.result)
                return resp

            },

            getTotalItems: () => get().items.length,
            getTotalPrice: () => get().items.reduce((total, item) => total + parseFloat(item.price), 0),

        }),


        {
            name: "shopping-cart-storage",
            storage: createJSONStorage(() => localStorage)
        }

    )
)