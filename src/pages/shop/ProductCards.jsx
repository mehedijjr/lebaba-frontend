import { Link } from "react-router-dom";
import RatingStars from "../../components/RatingStars";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/features/cart/cartSlice";

const ProductCards = ({ products = [] }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {products.length > 0 ? (
        products.map((product, index) => {
          const productId = product?._id || product?.id;

          return (
            <div key={productId || index} className="product__card">
              <div className="relative">
                {productId ? (
                  <Link to={`/shop/${productId}`}>
                    <img
                      src={product?.image}
                      alt={product?.name || "Product image"}
                      className="max-h-96 md:h-64 w-full object-cover hover:scale-105 transition-all duration-300"
                    />
                  </Link>
                ) : (
                  <img
                    src={product?.image}
                    alt={product?.name || "Product image"}
                    className="max-h-96 md:h-64 w-full object-cover"
                  />
                )}

                <div className="hover:block absolute top-3 right-3">
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                  >
                    <i className="ri-shopping-cart-2-line bg-primary p-1.5 text-white hover:bg-primary-dark cursor-pointer"></i>
                  </button>
                </div>
              </div>

              <div className="product__card__content">
                <h4>{product?.name}</h4>
                <p>
                  ${product?.price}
                  {product?.oldPrice ? <s>${product?.oldPrice}</s> : null}
                </p>
                <RatingStars rating={product?.rating} />
              </div>
            </div>
          );
        })
      ) : (
        <div className="text-red-500 font-semibold">No Products found!</div>
      )}
    </div>
  );
};

export default ProductCards;
