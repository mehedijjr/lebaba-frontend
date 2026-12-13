import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../../redux/features/cart/cartSlice";
import { loadStripe } from "@stripe/stripe-js";
import getBaseUrl from "../../utils/getBaseUrl";

const OrderSummary = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const { products, selectedItems, totalPrice } = useSelector(
    (state) => state.cart,
  );

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const makePayment = async () => {
    try {
      const body = {
        products,
        userId: user?._id,
      };

      const response = await fetch(
        `${getBaseUrl()}/api/orders/create-checkout-session`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(body),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        console.error("Server error:", data);
        return;
      }

      if (data?.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Error creating checkout:", error);
    }
  };

  return (
    <div className=" bg-primary-light mt-5 rounded text-base">
      <div className="px-6 py-4 space-y-5">
        <h1 className="text-2xl font-bold text-dark">Order Summary</h1>
        <p className="text-dark mt-2">Selected Items : {selectedItems}</p>
        <p className="text-dark mt-2">Total Price : ${totalPrice.toFixed(2)}</p>
      </div>
      <div className="px-4 pb-6">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleClearCart();
          }}
          className="bg-red-500 px-3 py-1.5 text-white  mt-2 rounded-md flex justify-between items-center mb-4"
        >
          <span className="mr-2">Clear Cart</span>

          <i className="ri-delete-bin-7-line"></i>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            makePayment();
          }}
          className="bg-green-600 px-3 py-1.5 text-white  mt-2 rounded-md flex justify-between items-center"
        >
          <span className="mr-2">Proceed Checkout</span>
          <i className="ri-bank-card-line"></i>
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;
