import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import getBaseUrl from "../../../utils/getBaseUrl.js";

const orderApi = createApi({
  reducerPath: "orderApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${getBaseUrl()}/api/orders`,
    credentials: "include",
  }),
  tagTypes: ["Order"],
  endpoints: (builder) => ({
    getOrderByEmail: builder.query({
      query: (email) => ({
        url: `/${email}`,
      }),
      providesTags: ["Order"],
    }),
    getOrdersById: builder.query({
      query: (orderId) => ({
        url: `/orders/${orderId}`,
      }),
      providesTags: ["Order"],
    }),
    getAllOrders: builder.query({
      query: () => ({
        url: "/",
      }),
      providesTags: ["Order"],
    }),
    updateOrderStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `/update-order-status/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Order"],
    }),
    deleteOrderById: builder.mutation({
      query: (id) => ({
        url: `/delete-order/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Order"],
    }),
  }),
});

export const {
  useGetOrderByEmailQuery,
  useGetOrdersByIdQuery,
  useGetAllOrdersQuery,
  useUpdateOrderStatusMutation,
  useDeleteOrderByIdMutation,
} = orderApi;
export default orderApi;
