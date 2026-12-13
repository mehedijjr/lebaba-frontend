import { Link, useParams } from "react-router-dom";
import { useFetchProductByIdQuery } from "../../../redux/features/products/productsApi";
import Loader from "../../../components/Loader";
import RatingStars from "../../../components/RatingStars";
import ReviewsCard from "../reviews/ReviewsCard";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../redux/features/cart/cartSlice";

const SingleProduct = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const isValidId = Boolean(id && id !== "undefined" && id !== "null");

  const {
    data: response = {},
    isLoading,
    error,
  } = useFetchProductByIdQuery(id, {
    skip: !isValidId,
  });

  if (!isValidId) {
    return (
      <p className="py-10 text-center text-red-500">
        Invalid or missing product ID.
      </p>
    );
  }

  if (isLoading) return <Loader />;

  if (error) {
    console.error("Error Single get Product:", error?.data || error);
    return <p>{error?.data?.message || "Failed to load product!"}</p>;
  }

  const productDetails = response?.data || response;
  const product = productDetails?.product || productDetails;
  const reviews = productDetails?.reviews || [];

  if (!product?._id && !product?.name) {
    return <p className="py-10 text-center text-red-500">Product not found.</p>;
  }

  const handleAddToCart = (item) => {
    if (!item?._id) return;
    dispatch(addToCart(item));
  };

  return (
    <>
      <section className="section__container rounded bg-primary-light">
        <h2 className="section__header">Single Product Page</h2>
        <div className="section__subheader space-x-2">
          <span className="hover:text-primary">
            <Link to="/">home</Link>
          </span>
          <i className="ri-arrow-right-s-line"></i>
          <span className="hover:text-primary">
            <Link to="/shop">shop</Link>
          </span>
          <i className="ri-arrow-right-s-line"></i>
          <span className="hover:text-primary">{product?.name}</span>
        </div>
      </section>

      {/* product details */}
      <section className="section__container mt-8">
        <div className="flex flex-col items-center md:flex-row gap-8">
          {/* Product Image */}
          <div className="w-full md:w-1/2">
            <img
              src={product?.image || "https://placehold.co/600x400"}
              alt={product?.name || "Product image"}
              className="rounded-md w-full h-auto object-cover"
            />
          </div>

          {/* Product Details */}
          <div className="w-full md:w-1/2">
            <h3 className="text-2xl font-semibold mb-4">{product?.name}</h3>
            <p className="text-xl text-primary mb-4">
              ${product?.price}{" "}
              {product?.oldPrice && <s>${product?.oldPrice}</s>}
            </p>
            <p className="text-gray-700 mb-4">{product?.description}</p>

            {/* Additional Product Information */}
            <div className="flex flex-col space-y-2">
              <p className="capitalize">
                <strong>Category:</strong> {product?.category || "N/A"}
              </p>
              <p className="capitalize">
                <strong>Color:</strong> {product?.color || "N/A"}
              </p>
              <div className="flex gap-1 items-center">
                <strong>Rating:</strong>
                <RatingStars rating={product?.rating} />
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              type="button"
              disabled={!product?._id}
              onClick={() => handleAddToCart(product)}
              className="mt-6 px-6 py-3 bg-primary text-white rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </section>

      {/* reviews */}
      <section className="section__container mt-8">
        <ReviewsCard productReviews={reviews} />
      </section>
    </>
  );
};

export default SingleProduct;
