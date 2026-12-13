import { useDispatch } from "react-redux";
import OrderSummary from "./OrderSummary";
import {
  removeFromCart,
  updateQuantity,
} from "../../redux/features/cart/cartSlice";

const CartModal = ({ products = [], isOpen, onClose }) => {
  const dispatch = useDispatch();

  if (!isOpen) return null;

  const handleUpdateQuantity = (type, id) => {
    const payload = { type, id };
    dispatch(updateQuantity(payload));
  };

  const handleRemoveFromCart = (e, id) => {
    e.preventDefault();
    dispatch(removeFromCart({ id }));
  };



  return (
    <div className="fixed inset-0 z-[1000] flex justify-end">
      <button
        type="button"
        aria-label="Close cart"
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className="relative h-full w-full overflow-y-auto bg-white transition-transform md:w-1/3"
      >
        <div className="p-4 mt-4">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xl font-semibold">Your Cart</h4>
            <button
              type="button"
              aria-label="Close cart"
              onClick={onClose}
              className="text-gray-600 hover:text-gray-900"
            >
              <i className="ri-close-line text-2xl"></i>
            </button>
          </div>

          <div className="cart-items">
            {products.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              products.map((product, index) => (
                <div
                  key={product.id || product._id || index}
                  className="flex flex-col md:flex-row md:items-center md:justify-between shadow-md md:p-5 p-2 mb-4"
                >
                  <div className="flex items-center">
                    <span className="mr-4 px-1 bg-primary text-white rounded-full">
                      {product.quantity || 1}
                    </span>
                    <img
                      src={product.image || "/image.png"}
                      alt={product.name || "Cart item"}
                      className="size-12 object-cover mr-4"
                    />
                    <div>
                      <h5 className="text-lg font-medium">
                        {product.name || "Item name"}
                      </h5>
                      <p className="text-gray-600 text-sm">
                        ${product.price || 50}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-row md:justify-start justify-end items-center mt-2">
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateQuantity("decrement", product?._id)
                      }
                      className="size-6 flex items-center justify-center px-1.5 rounded-full bg-gray-200 text-gray-700 hover:bg-primary hover:text-white ml-8"
                    >
                      -
                    </button>
                    <span className="px-2 text-center mx-1">
                      {product.quantity || 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        handleUpdateQuantity("increment", product?._id)
                      }
                      className="size-6 flex items-center justify-center px-1.5 rounded-full bg-gray-200 text-gray-700 hover:bg-primary hover:text-white"
                    >
                      +
                    </button>
                    <div className="ml-5">
                      <button
                        type="button"
                        onClick={(e) => handleRemoveFromCart(e, product?._id)}
                        className="text-red-500 hover:text-red-700 mr-4"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          {products.length > 0 && <OrderSummary />}
        </div>
      </aside>
    </div>
  );
};

export default CartModal;
