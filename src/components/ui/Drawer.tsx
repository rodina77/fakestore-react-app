import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../app/store";
import { X } from "lucide-react";
import { selectCartTotalPrice } from "../../app/features/cart/cartSelectors";
import {
  clearAllAction,
  clearOneProduct,
  decreaseQuantity,
  increaseQuantity,
} from "../../app/features/cart/CartSlice";
import { useNavigate } from "react-router-dom";

export default function CartDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { productsList } = useSelector((state: RootState) => state.cart);
  const totalPrice = useSelector(selectCartTotalPrice);
  const isAuthenticated = useSelector(
    (state: RootState) => state.auth.isAuthenticated
  );

  const clearAllHandler = () => dispatch(clearAllAction());
  const clearOneHandler = (id: string) => dispatch(clearOneProduct(id));
  const onIncrease = (id: string) => dispatch(increaseQuantity(id));
  const onDecrease = (id: string) => dispatch(decreaseQuantity(id));

  const handleOpenDrawer = () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    setIsOpen(true);
  };

  return (
    <>
      <button
        onClick={handleOpenDrawer}
        className="px-5 py-2 text-white font-semibold rounded-lg shadow hover:bg-gray-700 transition"
      >
        cart({productsList.length})
      </button>
      <div
        className={`fixed inset-0 bg-black transition-opacity duration-300 ${
          isOpen ? "opacity-50 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

  {isOpen &&
      <div
        className={`fixed top-0 right-0 h-full bg-white dark:bg-gray-900 shadow-2xl transform transition-transform duration-300 flex flex-col
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
       
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
            Your Cart
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-500 hover:text-gray-800 dark:hover:text-white transition text-2xl font-bold"
          >
            ×
          </button>
        </div>

       
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {productsList.length === 0 ? (
            <p className="text-center text-gray-500 dark:text-gray-400 mt-10">
              🛒 Your cart is empty
            </p>
          ) : (
            productsList.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-800 rounded-lg shadow-sm"
              >
                <img
                  src={product.image}
                  width={50}
                  height={50}
                  alt={product.title}
                />
                <div className="flex-1 mx-2">
                  <p className="font-medium text-gray-700 dark:text-gray-200 text-center">
                    {product?.title}
                  </p>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-center">
                    {product?.price}$
                  </h3>

                  <div className="flex items-center gap-3 mt-2 justify-center">
                    <button
                      disabled={product.quantity === 1}
                      onClick={() => onDecrease(product.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                    >
                      −
                    </button>

                    <span className="min-w-6 text-center font-semibold text-gray-900 dark:text-gray-100">
                      {product.quantity}
                    </span>

                    <button
                      onClick={() => onIncrease(product.id)}
                      className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                    >
                      +
                    </button>
                  </div>
                </div>

                <X
                  onClick={() => clearOneHandler(product?.id)}
                  className="cursor-pointer"
                />
              </div>
            ))
          )}
        </div>

      
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <p>Total price: {totalPrice}$</p>
        </div>
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <button
            className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
            onClick={clearAllHandler}
          >
            Clear All
          </button>
        </div>
      </div>
}
    </>
  );
}
