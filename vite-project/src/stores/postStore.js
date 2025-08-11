import { create } from "zustand";
import { createProduct , getAllProduct, deleteProduct, updateProduct } from "../api/postApi";
import useUserStore from "./userStore";

const usePostStore = create((set,get)=>({
    product:[],
    currentProduct:null,
    loading:false,
    createProduct: async(body, token, user)=>{
        set({loading:true})
        const resp =await createProduct(body,token)
        console.log(resp.data.result)
        set(state=>({
            loading:false,
            product:[{...resp.data.result, user, ...state.product}]
        }))
        return resp
    },
    getAllProduct: async () => {
		// await new Promise(rs=>setTimeout(rs,2000) )
		const token = useUserStore.getState().token
		const resp = await getAllProduct(token)
		set({ product: resp.data.product })
		return resp
	},
    deleteProduct: async (id) => {
		const token = useUserStore.getState().token
		const resp = await deleteProduct(id, token)
		get().getAllProduct()
		return resp
	},
    setCurrentProduct: (post) => set({ currentProduct: post }),
	updateProduct: async (id, body) => {
		const token = useUserStore.getState().token
		const resp = await updateProduct(id, body, token)
		get().getAllProduct()
		return resp
	},
}))

export default usePostStore