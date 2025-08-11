import { useEffect, useState } from "react"
import useUserStore from "../stores/userStore.js"
import usePostStore from "../stores/postStore.js"
import CreateProduct from "./CreateProduct.jsx"

function ProductMeContainer() {
    const product = usePostStore(state => state.product)
    const getAllProduct = usePostStore(state => state.getAllProduct)
    const setCurrentProduct = usePostStore(state => state.setCurrentProduct)
    const currentProduct = usePostStore(state => state.currentProduct)
    // const token = useUserStore(state => state.token)
    const [loading, setLoading] = useState(false)

    // useEffect(() => {
    //     const run = async () => {
    //         setLoading(true)
    //         await getAllProduct()
    //         setLoading(false)
    //     }
    //     run()
    // }, [])

    return (
        <>
            <div className='w-[400px] mx-auto min-h-50 my-3 flex flex-col gap-4 rounded-lg bg-amber-200'>
                <CreateProduct />
            </div>
            
        </>
    )
}
export default ProductMeContainer