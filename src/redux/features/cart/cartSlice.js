import { createSlice } from "@reduxjs/toolkit";
import Swal from "sweetalert2";

const initialState = {
  products: [],
  selectedItems: 0,
  totalPrice: 0,
};

const calculateCartTotal = (products) => {
  const selectedItems = products.reduce(
    (total, product) => total + (product.quantity || 1),
    0,
  );
  const totalPrice = products.reduce(
    (total, product) =>
      total + (product.quantity || 1) * Number(product.price || 0),
    0,
  );

  return { selectedItems, totalPrice };
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const incomingProduct = action.payload;
      if (!incomingProduct?._id) return;

      const isExist = state.products.find(
        (product) => product._id === incomingProduct._id,
      );

      if (!isExist) {
        state.products.push({ ...incomingProduct, quantity: 1 });

        Swal.fire({
          position: "center",
          icon: "success",
          title: "Product add in cart",
          draggable: false,
          showConfirmButton: false,
          timer: 1500,
        });
      } else {
        Swal.fire({
          position: "center",
          icon: "error",
          title: "Product already added in cart!",
          draggable: false,
        });
      }

      const { selectedItems, totalPrice } = calculateCartTotal(state.products);
      state.selectedItems = selectedItems;
      state.totalPrice = totalPrice;
    },
    updateQuantity: (state, action) => {
      const product = state.products.find(
        (item) => item._id === action.payload.id,
      );

      if (product) {
        if (action.payload.type === "increment") {
          product.quantity += 1;
        } else if (
          action.payload.type === "decrement" &&
          product.quantity > 1
        ) {
          product.quantity -= 1;
        }
      }
      const { selectedItems, totalPrice } = calculateCartTotal(state.products);
      state.selectedItems = selectedItems;
      state.totalPrice = totalPrice;
    },
    removeFromCart: (state, action) => {
      state.products = state.products.filter(
        (product) => product._id !== action.payload.id,
      );
      const { selectedItems, totalPrice } = calculateCartTotal(state.products);
      state.selectedItems = selectedItems;
      state.totalPrice = totalPrice;
    },
    clearCart: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
