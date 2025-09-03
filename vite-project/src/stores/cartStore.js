import { toast } from "react-toastify";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import useUserStore from "./userStore";
import { createCart, removeItemFromCart } from "../api/homeCartApi"
import axios from "axios";

export const useCartStore = create(

    persist(
        (set, get) => ({
            items: [],
            isCartModalOpen: false,
            countInCart: 0,
            currentSellerIdInCart: null,
            // openCartModal: () => {
            //     set({ isCartModalOpen: true })
            //     console.log("Cart Modal State: Opened");
            // },
            // closeCartModal: () => {
            //     set({ isCartModalOpen: false })
            //     console.log("Cart Modal State: Closed");
            // },

            fetchAndSetCartItems: async () => {
                const token = useUserStore.getState().token
                console.log("fetchAndSet")
                if (token) {
                    try {
                        const response = await axios.get("http://localhost:8000/cart/mycart", { headers: { Authorization: `Bearer ${token}` } })
                        console.log('response', response)
                        set({ items: response.data.cart })
                    } catch (error) {
                        console.error("Failed to fetch cart items:", error)
                        console.log("Error")
                        set({ items: [] })
                    }
                } else {
                    set({ items: [] })
                }
            },


            addToCart: async (product) => {
                const token = useUserStore.getState().token
                const res = await createCart({ productId: product.productId, price: product.price }, token)
                // set(state => ({ items: [...state.items, res.data.cartItem] }));
                // หลังจากเพิ่มสินค้าสำเร็จ ให้ดึงรายการสินค้าทั้งหมดจาก Database ใหม่
                await get().fetchAndSetCartItems()
                console.log(product.ownerId)
                set({ currentSellerIdInCart: product.ownerId })
                // await get().currentSellerIdInCart()

                
                toast.success(`${product.productName} added to cart!`)



                // set(state => ({ items: [...state.items, res.data.cartItem] }))
                // set((state) => {
                //     const loggedInUserId = useUserStore.getState().user?.id
                //     console.log("Logged In User ID (inside addToCart):", loggedInUserId);
                //     console.log("Product Owner ID:", product.ownerId);


                //     if (loggedInUserId && product.ownerId === loggedInUserId) {
                //         toast.error("You cannot add your own product to the cart.")
                //         return state
                //     }
                //     const existingItem = state.items.find(items => items.productId === product.productId)
                //     if (existingItem) {
                //         toast.info(`This product is already in your cart`)
                //         return state;
                //     }
                //     if (state.items.length > 0) {
                //         const currentSellerIdInCart = state.items[0].ownerId

                //         if (product.ownerId !== currentSellerIdInCart) {
                //             toast.error("You can only purchase item from one seller at a time. Please clear your cart first")
                //             return state
                //         }
                //     }
                //     toast.success(`${product.productName} added to cart!`)
                //     return {
                //         items: [...state.items, res.data.cartItem]
                //     }

                // })


            },
            setItemToCart: (cartItem) => {
                set({ items: cartItem })
            },
            removeFromCart: async (id) => {
                const token = useUserStore.getState().token;
                console.log(token)
                

                try {
                    // ลบสินค้าออกจากฐานข้อมูล
                    console.log("Before removeItemFormCart")
                    await removeItemFromCart(id, token);
                    console.log("after removeItemFormCart")
                    
                    
                    // ลดจำนวนนับในตะกร้า
                    get().decrementCart();
                    console.log("after decrementCart")
                    
                    await get().fetchAndSetCartItems();
                    console.log("fetchAndSetCartItems")
                    
                    toast.success("Product removed from cart!");
                } catch (error) {
                    console.log("Error RemoveFormCart")
                    console.error("Failed to remove item:", error);
                    toast.error("Failed to remove item from cart.");
                }
            },
            clearCart: () => {
                set({ items: [],currentSellerIdInCart: null, })
                toast.info("Cart cleared")
                set({ isCartModalOpen: false })
            },


            getTotalItems: () => get().items.length,
            getTotalPrice: () => get().items.reduce((total, item) => total + parseFloat(item.price), 0),

            setCountInCart: (countInCart) => set({ countInCart }),
            incrementCart: () => set((state) => ({ countInCart: state.countInCart + 1 })),
            decrementCart: () => set((state) => ({ countInCart: state.countInCart - 1 })),


        }),


        {
            name: "shopping-cart-storage",
            storage: createJSONStorage(() => localStorage)
        }

    )
)