import { useNavigate, useParams } from "react-router-dom"
import { useGetOneProductQuery } from "../app/features/products/ProductApi"
import { useDispatch } from "react-redux"
import { ArrowBigLeft } from "lucide-react"
import { addedToCartAction } from "../app/features/cart/CartSlice"

const ProductDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
    const dispatch = useDispatch()

  const { data, isLoading, error } = useGetOneProductQuery(Number(id))

    const AddToCart =()=>{
    dispatch(addedToCartAction(data))
  }
if (isLoading) {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  )
}
  if (error || !data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg text-red-500">Something went wrong</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
          <button
  onClick={() => navigate('/')}
  className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 cursor-pointer text-gray-400 font-medium transition-all shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
>
  <ArrowBigLeft className="w-5 h-5" />
  Back
</button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10  rounded-xl shadow-lg p-6">


        <div className="flex items-center justify-center">
          <img
            src={data.image}
            alt={data.title}
            className="max-h-100 object-contain"
          />
        </div>

      
        <div className="flex flex-col gap-4">
          <span className="text-sm text-gray-500 uppercase">
            {data.category}
          </span>

          <h1 className="text-3xl font-bold">
            {data.title}
          </h1>

          <p className="text-gray-700 leading-relaxed">
            {data.description}
          </p>

     
          <div className="flex items-center gap-3">
            <span className="text-yellow-500 font-semibold">
              ⭐ {data.rating.rate}
            </span>
            <span className="text-sm text-gray-500">
              ({data.rating.count} reviews)
            </span>
          </div>

        
          <div className="text-2xl font-bold text-blue-600">
            ${data.price}
          </div>

       
          <div className="flex gap-4 mt-4">

            <button className="px-6 py-3 w-full bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"   onClick={AddToCart}>
              Add to Cart
            </button>

        
          </div>
        </div>

      </div>
    </div>
  )
}

export default ProductDetailPage
