import { useForm, type SubmitHandler } from "react-hook-form"
import {
  useAddProductMutation,
  useGetProductsCategoryQuery,
} from "../app/features/products/ProductApi"
import type { IFormInput } from "../interfaces"
import toast from "react-hot-toast"

export default function CreateProduct() {
  const { data: categories } = useGetProductsCategoryQuery()
  const [addProduct, { isLoading }] = useAddProductMutation()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IFormInput>()

  const onSubmit: SubmitHandler<IFormInput> = async (data) => {
    try {
      await addProduct(data)
      toast.success("Product created successfully ✅")
    } catch (error) {
      toast.error("Failed to create product ❌")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-gray-900">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="
          w-full
          max-w-3xl
          p-6 sm:p-8
          rounded-2xl
          bg-gray-800
          shadow-2xl
          space-y-6
          transition-transform
          hover:scale-[1.01]
        "
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-white">
          Create Product
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div>
            <label className="block mb-1 text-sm sm:text-base font-medium text-gray-200">
              Title
            </label>
            <input
              {...register("title", { required: "Title is required" })}
              className="w-full px-3 py-2 sm:py-3 border border-gray-600 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter product title"
            />
            {errors.title && (
              <p className="text-red-400 text-sm mt-1">{errors.title.message}</p>
            )}
          </div>

          <div>
            <label className="block mb-1 text-sm sm:text-base font-medium text-gray-200">
              Price
            </label>
            <input
              type="number"
              step="0.01"
              {...register("price", {
                required: "Price is required",
                min: { value: 0.01, message: "Price must be greater than 0" },
              })}
              className="w-full px-3 py-2 sm:py-3 border border-gray-600 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter product price"
            />
            {errors.price && (
              <p className="text-red-400 text-sm mt-1">{errors.price.message}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="block mb-1 text-sm sm:text-base font-medium text-gray-200">
              Description
            </label>
            <textarea
              {...register("description", { required: "Description is required" })}
              rows={4}
              className="w-full px-3 py-2 sm:py-3 border border-gray-600 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter product description"
            />
            {errors.description && (
              <p className="text-red-400 text-sm mt-1">{errors.description.message}</p>
            )}
          </div>

          <div>
            <label className="block mb-1 text-sm sm:text-base font-medium text-gray-200">
              Category
            </label>
            <select
              {...register("category", { required: "Category is required" })}
              className="w-full px-3 py-2 sm:py-3 border border-gray-600 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select category</option>
              {categories?.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="text-red-400 text-sm mt-1">{errors.category.message}</p>
            )}
          </div>

          <div>
            <label className="block mb-1 text-sm sm:text-base font-medium text-gray-200">
              Image URL
            </label>
            <input
              {...register("image", { required: "Image URL is required" })}
              className="w-full px-3 py-2 sm:py-3 border border-gray-600 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter image URL"
              
            />
            {errors.image && (
              <p className="text-red-400 text-sm mt-1">{errors.image.message}</p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition disabled:opacity-50"
        >
          {isLoading ? "Creating..." : "Create Product"}
        </button>
      </form>
    </div>
  )
}
