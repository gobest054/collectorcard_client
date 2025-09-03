import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../stores/cartStore'
import { toast } from 'react-toastify'
import useUserStore from '../stores/userStore'
import { getAllItems } from '../api/homeCartApi'



function Home() {

  const [products, setProducts] = useState([])
  const token = useUserStore(state => state.token)

 
  const cartItem = useCartStore(state => state.items)

  const {addToCart, incrementCart, setCountInCart, setItemToCart, items: cartItems ,currentSellerIdInCart} = useCartStore();



  useEffect(() => {

    const fetchProduct = async () => {
      try {
        const ownerIdToFilter = cartItems.length > 0 ? currentSellerIdInCart : null;
        let url = "http://localhost:8000/product";
                if (ownerIdToFilter) {
                    url += `?ownerId=${ownerIdToFilter}`;
                }
        const response = await axios.get(url, { headers: { Authorization: `Bearer ${token}` } })
        setProducts(response.data.products)
        console.log(response.data.products)
        console.log(url)
    
      } catch (err) {
        console.log(err)
        const errMsg = err.response?.data?.message || err.message || "Failed to fetch products.";
        toast.error(errMsg);
      }

    }
    fetchProduct()

  }, [token, cartItems, currentSellerIdInCart])

   useEffect(() => {
        if (token) {
            const getAllCart = async () => {
                try {
                    const res = await getAllItems(token);
                    setItemToCart(res.data.cartItems);
                    // เรียก setCountInCart เพื่ออัปเดตจำนวนเมื่อโหลดหน้าครั้งแรก
                    setCountInCart(res.data.cartItems.length);
                } catch (error) {
                    console.log(error);
                }
            };
            getAllCart();
        }
    }, [token, setCountInCart, setItemToCart]);
  const handleAddToCart = async (e, products) => {
    e.preventDefault();
    e.stopPropagation();
    await addToCart(products)
    
    incrementCart();
  }

  
  // console.log('products', products)

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">All Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products?.map(product => {
          const isProductInCart = cartItem.some(item => item.productsProductId === product.productId)
          return (
            <Link to={`/product/${product.productId}`} key={product.productId}>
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
                  <div className="card-actions justify-end">
                    <button onClick={(e) => handleAddToCart(e, product)}
                      className={`btn btn-primary btn-sm ${isProductInCart ?
                        'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'}text-white`}
                      disabled={isProductInCart}
                    >
                      {isProductInCart ? "In Cart" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          )

        })}
      </div>
    </div>
  )

}

export default Home