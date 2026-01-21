import { useState } from "react"
import { useGetProductsCategoryQuery, useGetProductsQuery } from "../app/features/products/ProductApi"
import { Card } from "../components/ui/Card"
import CardSkeleton from "../components/ui/CardSkeleton"
import { Pagination } from "../components/Pagination"
import { ProductsFilters } from "../components/Filters"

const ProductsPage = () => {
  const { data, isLoading, error } = useGetProductsQuery()
  const { data: categories } = useGetProductsCategoryQuery()

  const [sortByPrice, setSortByPrice] = useState<"priceAsc" | "priceDesc" | "default">("default");
  const [sortByCategory, setSortByCategory] = useState<"category" | "default">("default");

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;

  const sortedProducts = [...(data || [])];

  if (sortByPrice === "priceAsc") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortByPrice === "priceDesc") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  let filteredProducts = [...sortedProducts]

  if (sortByCategory !== "default") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === sortByCategory
    );
  }

  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);


  if (isLoading)
    return (
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">Our Products</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      </div>
    )

  if (error)
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-2xl font-semibold text-red-500">Failed to load products</h1>
      </div>
    )

  if (!data || data.length === 0)
    return (
      <div className="flex flex-col justify-center items-center h-[60vh] text-center px-4">
        <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300">
          No products found
        </h2>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Please check back later or try refreshing the page.
        </p>
      </div>
    )

  return (
    <div className="container mx-auto px-4 sm:px-4 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">Our Products</h1>

     
        <ProductsFilters
          sortByPrice={sortByPrice}
          setSortByPrice={setSortByPrice}
          sortByCategory={sortByCategory}
          setSortByCategory={setSortByCategory}
          categories={categories}
        />
    

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 justify-items-center">
        {currentProducts?.map((product) => (
          <div key={product.id} className="w-full max-w-xs sm:max-w-none">
            <Card attributes={product} />
          </div>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center mt-8">
          <Pagination currentPage={currentPage} totalPages={totalPages} setCurrentPage={setCurrentPage} />
        </div>
      )}
    </div>
  )
}

export default ProductsPage