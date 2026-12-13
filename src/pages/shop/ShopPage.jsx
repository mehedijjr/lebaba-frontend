import { useState } from "react";
import { useFetchAllProductsQuery } from "../../redux/features/products/productsApi";
import ProductCards from "./ProductCards";
import ShopFiltering from "./ShopFiltering";
import Loader from "../../components/Loader";

const filters = {
  categories: ["all", "accessories", "dress", "jewellery", "cosmetics"],
  colors: ["all", "black", "red", "gold", "blue", "silver", "beige", "green"],
  priceRange: [
    { label: "Under $50", min: 0, max: 50 },
    { label: "$50 $100", min: 50, max: 100 },
    { label: "$100 $200", min: 100, max: 200 },
    { label: "$200 and avobe", min: 200, max: Infinity },
  ],
};

const ShopPage = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const [filtersState, setFiltersState] = useState({
    category: "all",
    color: "all",
    priceRange: "",
  });

  const { category, color, priceRange } = filtersState;
  const [minPrice, maxPrice] = priceRange.split("-").map(Number);

  const [productPerPage] = useState(8);

  const {
    data: productsData = {},
    isLoading,
    error,
  } = useFetchAllProductsQuery({
    category: category !== "all" ? category : "",
    color: color !== "all" ? color : "",
    minPrice: isNaN(minPrice) ? "" : minPrice,
    maxPrice: isNaN(maxPrice) ? "" : maxPrice,
    page: currentPage,
    limit: productPerPage,
  });

  if (isLoading) return <Loader />;
  if (error) return <p>Error loading products!</p>;

  const {
    products = [],
    totalPages = 1,
    totalProducts = 0,
  } = productsData?.data || {};

  const handlePageChange = (pageNumber) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
    }
  };

  const clearFilters = () => {
    setFiltersState({
      category: "",
      color: "all",
      priceRange: "",
    });
  };

  const startProduct =
    totalProducts === 0 ? 0 : (currentPage - 1) * productPerPage + 1;
  const endProduct =
    totalProducts === 0 ? 0 : startProduct + products.length - 1;

  return (
    <>
      <section className="section__container rounded bg-primary-light">
        <h2 className="section__header">Shop Page</h2>
        <p className="section__subheader">
          Discover the latest trends and express your unique style with our
          Women's Fashion website.
        </p>
      </section>

      <section className="section__container">
        <div className="flex flex-col md:flex-row md:gap-12 gap-8">
          {/* categories */}
          <ShopFiltering
            filters={filters}
            filtersState={filtersState}
            setFiltersState={setFiltersState}
            clearFilters={clearFilters}
          />
          <div className="w-full">
            <h3 className="text-xl font-medium mb-4">
              Showing {startProduct} to {endProduct} of {totalProducts} products
            </h3>

            <ProductCards products={products} />

            {/* pagination */}
            {products.length > 0 && totalPages > 1 && (
              <div className="mt-6 flex justify-center space-x-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className={`px-4 py-2 rounded-md ${
                    currentPage === 1
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  Previous
                </button>

                {[...Array(totalPages)].map((_, i) => (
                  <button
                    onClick={() => handlePageChange(i + 1)}
                    key={i}
                    className={`px-4 py-2 rounded-md ${
                      currentPage === i + 1
                        ? "bg-blue-500 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className={`px-4 py-2 rounded-md ${
                    currentPage === totalPages
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default ShopPage;
