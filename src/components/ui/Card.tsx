import { ShoppingCart } from "lucide-react"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import { addedToCartAction } from "../../app/features/cart/CartSlice"
import type { ICartProps } from "../../interfaces"

export function Card({ attributes }: { attributes: ICartProps }) {
  const { id, title, image, price, category } = attributes
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const AddToCart =()=>{
    dispatch(addedToCartAction(attributes))
  }

  return (
    <div className="group w-full max-w-xs sm:max-w-sm rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300 mx-auto">
      <div className="h-48 sm:h-56 bg-gray-800 m-3 flex items-center justify-center rounded-t-xl overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-4 space-y-3">
        <span className="inline-block bg-gray-200 text-gray-700 text-xs font-medium rounded-full px-3 py-1">
          {category}
        </span>

        <h3 className="text-lg font-semibold text-gray-200 line-clamp-1">
          {title}
        </h3>

        <div className="text-xl font-bold text-blue-300">
          ${price}
        </div>

        <div className="flex flex-col sm:flex-row gap-2 pt-2">
          <button
            onClick={() => navigate(`/${id}`)}
            className="flex-1 py-2 text-sm sm:text-base font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition"
          >
            View Details
          </button>

          <button
            onClick={AddToCart}
            className="
              flex items-center justify-center gap-2
              flex-1
              py-2 text-sm sm:text-base font-semibold
              text-blue-600 border border-blue-600
              rounded-lg
              hover:bg-blue-600 hover:text-white
              transition-all duration-200
            "
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}