type FiltersProps = {
  sortByPrice: string;
  setSortByPrice: (value: any) => void;
  sortByCategory: string;
  setSortByCategory: (value: any) => void;
  categories?: string[];
};

export const ProductsFilters = ({
  sortByPrice,
  setSortByPrice,
  sortByCategory,
  setSortByCategory,
  categories,
}: FiltersProps) => {
  return (
    <div className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <div className="w-full sm:w-auto">
        <div className="flex flex-col gap-2">
          <label className="font-medium text-gray-700 dark:text-gray-200 text-sm sm:text-base">
            Sort by price:
          </label>
          <select
            value={sortByPrice}
            onChange={(e) => setSortByPrice(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                     dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700
                     focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                     focus:outline-none transition-all"
          >
            <option value="default">Default</option>
            <option value="priceAsc">Price: Low to High</option>
            <option value="priceDesc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="w-full sm:w-auto">
        <div className="flex flex-col gap-2">
          <label className="font-medium text-gray-700 dark:text-gray-200 text-sm sm:text-base">
            Filter by category:
          </label>
          <select
            value={sortByCategory}
            onChange={(e) => setSortByCategory(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                     dark:bg-gray-800 dark:text-gray-200 dark:border-gray-700
                     focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                     focus:outline-none transition-all"
          >
            <option value="default">All Categories</option>
            {categories?.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};