import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import useUserStore from '../stores/userStore';
import { toast } from 'react-toastify';

function ProductByParamsId() {
    const { productId } = useParams();
    const [product, setProduct] = useState(null);
    const token = useUserStore(state => state.token)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const navigate = useNavigate()

    const [editFormData, setEditFormData] = useState({
        productName: '',
        title: '',
        rarity: '',
        status: '',
        price: '',
        imageUrl:''

    })
    const fetchProductDetail = async () => {
            if (!token) {
                setError("Authentication token not found please log in")
                setLoading(false);
                return
            }
            if (!productId) {
                setError("Product Id is missing")
                setLoading(false)
                return
            }

            setLoading(true)
            setError(null)
            try {
                const response = await axios.get(`http://localhost:8000/user/me/product/${productId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }

                })
                setProduct(response.data.product)
                setEditFormData({
                    productName:response.data.product.productName || '',
                    title: response.data.product.title || '',
                    rarity:response.data.product.rarity || '',
                    status :response.data.product.status || '',
                    price : response.data.product.price || '',
                    imageUrl:response.data.product.image[0].imageUrl||''

                })
                console.log('image :',editFormData.imageUrl)
            } catch (err) {
                const errMsg = err.response?.data?.message || err.message || "Failed to fetch product details.";
                setError(errMsg);
                toast.error(errMsg);
            }
            finally {
                setLoading(false);
            }
        }

    useEffect(() => {
        console.log(token)
        console.log("product",productId)
        
        fetchProductDetail()
    }, [productId, token])




    const handleDeleteProduct = async () => {
        const modal = document.getElementById("delete_confirm_modal")
        if (modal) {
            modal.showModal();
        }
    }

    



    const handleEditClick = () => {
        const modal = document.getElementById('edit_product_modal');
        if (modal) {
            modal.showModal();
        }
    };

    const handleEditFormChange = (e) => {
        const { name, value } = e.target;
        setEditFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.patch(`http://localhost:8000/user/me/product/${productId}`, editFormData, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log(response)
            setProduct(response.data.product); // อัปเดตข้อมูล product ใน State ของ Component
            toast.success("Product updated successfully!");
            const modal = document.getElementById('edit_product_modal');
            if (modal) {
                modal.close(); // ปิด Modal
            }
            fetchProductDetail()
        } catch (err) {
            const errMsg = err.response?.data?.message || err.message || "Failed to update product.";
            setError(errMsg); // ตั้งค่า error เพื่อแสดงบนหน้าเว็บหากต้องการ
            toast.error(errMsg);
        }
    };



    const confirmDelete = async () => {
        try {
            await axios.delete(`http://localhost:8000/user/me/product/${productId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            toast.success("Product delete successfully")
            navigate("/user/me/product")
        } catch (err) {
            const errMsg = err.response?.data?.message || err.message || "Failed to delete product.";
            setError(errMsg); // ตั้งค่า error เพื่อแสดงบนหน้าเว็บหากต้องการ
            toast.error(errMsg);
        }
        finally {
            const modal = document.getElementById("delete_confirm_modal")
            if (modal) {
                modal.closest()
            }
        }


    }

    if (loading) {
        return <div className="container mx-auto p-4 text-center"><span className="loading loading-spinner loading-lg"></span> Loading product details...</div>;
    }

    if (error) {
        return <div className="container mx-auto p-4 text-red-500 text-center">Error: {error}</div>;
    }

    if (!product) {
        return <div className="container mx-auto p-4 text-gray-500 text-center">Product not found.</div>;
    }

    return (
        <div key={product.productId} className="card bg-base-100 w-96 shadow-sm">
            <figure>
                {product.image && product.image.length > 0 ? (
                    <img
                        src={product.image[0].imageUrl}
                        alt={product.productName}
                        className="w-full h-48 object-cover rounded-t-lg"
                    />
                ) : (
                    <img
                        src="/path/to/your/placeholder-image.jpg"
                        alt="No image available"
                        className="w-full h-48 object-cover rounded-t-lg"
                    />
                )}
            </figure>
            <div className="card-body">

                <h2 className="card-title">{product.productName}</h2>
                <p>title: {product.title}</p>
                <p>Rarity: {product.rarity}</p>
                <p>${product.price?.toFixed(2)}</p>

                <div className="card-actions justify-end mt-4">
                    <button className="btn btn-error" onClick={handleEditClick}>
                        Edit
                    </button>
                </div>

                <div className="card-actions justify-end mt-4">
                    <button className="btn btn-error" onClick={handleDeleteProduct}>
                        Delete
                    </button>
                </div>


                <dialog id="delete_confirm_modal" className="modal">
                    <div className="modal-box">
                        <h3 className="font-bold text-lg">Confirm Deletion</h3>
                        <p className="py-4">Are you sure you want to delete "{product.productName}"?</p>
                        <div className="modal-action">
                            <form method="dialog">
                                {/* if there is a button in form, it will close the modal */}
                                <button className="btn mr-2">Cancel</button>
                                <button className="btn btn-error" onClick={confirmDelete}>Delete</button>
                            </form>
                        </div>
                    </div>
                </dialog>

                <dialog id="edit_product_modal" className="modal">
                    <div className="modal-box">
                        <h3 className="font-bold text-lg">Edit Product</h3>
                        <form onSubmit={handleEditSubmit} className="py-4 space-y-4">
                            <label className="form-control w-full">
                                <div className="label"><span className="label-text">Product Name</span></div>
                                <input
                                    type="text"
                                    name="productName"
                                    value={editFormData.productName}
                                    onChange={handleEditFormChange}
                                    className="input input-bordered w-full"
                                />
                            </label>
                            <label className="form-control w-full">
                                <div className="label"><span className="label-text">Title</span></div>
                                <input
                                    type="text"
                                    name="title"
                                    value={editFormData.title}
                                    onChange={handleEditFormChange}
                                    className="input input-bordered w-full"
                                />
                            </label>
                           <label className="form-control w-full">
                                <div className="label"><span className="label-text">rarity</span></div>
                                <input
                                    type="text"
                                    name="rarity"
                                    value={editFormData.rarity}
                                    onChange={handleEditFormChange}
                                    className="input input-bordered w-full"
                                />
                            </label>
                           <label className="form-control w-full">
                                <div className="label"><span className="label-text">status</span></div>
                                <input
                                    type="text"
                                    name="status"
                                    value={editFormData.status}
                                    onChange={handleEditFormChange}
                                    className="input input-bordered w-full"
                                />
                            </label>
                            <label className="form-control w-full">
                                <div className="label"><span className="label-text">Price</span></div>
                                <input
                                    type="number"
                                    name="price"
                                    value={editFormData.price}
                                    onChange={handleEditFormChange}
                                    className="input input-bordered w-full"
                                    step="0.01" // เพื่อให้ใส่ทศนิยมได้
                                />
                            </label>
                            <label className="form-control w-full">
                                <div className="label"><span className="label-text">Category</span></div>
                                <select
                                    name="categoryId"
                                    value={editFormData.categoryId}
                                    onChange={handleEditFormChange}
                                    className="select select-bordered w-full"
                                >

                                </select>
                            </label>
                            <label className="form-control w-full">
                                <div className="label"><span className="label-text">imageUrl</span></div>
                                <input
                                    name="imageUrl"
                                    value={editFormData.imageUrl}
                                    onChange={handleEditFormChange}
                                    className="input input-bordered w-full"
                                >

                                </input>
                            </label>
                            <div className="modal-action">
                                {/* Type button ป้องกัน form submit อัตโนมัติ */}
                                <button className="btn mr-2" type="button" onClick={() => document.getElementById("edit_product_modal").close()}>Cancel</button>
                                <button className="btn btn-primary" type="submit">Save Changes</button>
                            </div>
                        </form>
                    </div>
                </dialog>



            </div>

        </div>
    )
}

export default ProductByParamsId