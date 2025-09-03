

import React, { useEffect, useState } from 'react'
import useUserStore from '../stores/userStore'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

function ProductMe() {

  const user = useUserStore(state => state.user)
  const token = useUserStore(state => state.token)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)


  useEffect(() => {

    console.log(user)
    console.log(token)

    const fetchUserProduct = async () => {
      if (!user || !token) {

        setProducts([])
        return
      }
      setLoading(true)
      setError(null)
      try {
        const response = await axios.get('http://localhost:8000/user/me/product', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        console.log(response.data)
        setProducts(response.data.products)
        setLoading(false)
      }
      catch (err) {
        console.log(err)
        const errMsg = err.response?.data?.message || err.message || "Failed to fetch products.";
        setError(errMsg);
        toast.error(errMsg);
      }

    }
    fetchUserProduct();

  }, [])



  return (

    <div className="container mx-auto p-4">

      <h2 className="text-2xl font-bold mb-4">My Products</h2>

      {loading && <div className="text-center"><span className="loading loading-spinner loading-lg"></span> Loading products...</div>}
      {error && <div className="text-red-500 text-center">Error: {error}</div>}

      {!loading && products?.length === 0 && !error && (
        <div className="text-center text-gray-500">No products found.</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products?.map(product => (
          <Link to={`${product.productId}`} key={product.productId}>
            <div key={product.productId} className="card bg-base-100 w-96 shadow-sm">
              <figure>
                {product?.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0].imageUrl}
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

              </div>

            </div>
          </Link>
        ))}


      </div>
    </div>
  )
}

export default ProductMe