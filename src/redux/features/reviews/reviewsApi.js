import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import getBaseUrl from "../../../utils/getBaseUrl";

const reviewsApi = createApi({
  reducerPath: "reviewsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${getBaseUrl()}/api/reviews`,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    postAReview: builder.mutation({
      query: (reviewData) => ({
        url: "/post-reviews",
        method: "POST",
        body: reviewData,
      }),
      invalidatesTags: (result, error, { postId }) => [
        { type: "Reviews", id: postId },
      ],
    }),
    getReviewsCount: builder.query({
      query: () => ({
        url: "/total-reviews",
      }),
    }),
    getReviewsByUserId: builder.query({
      query: (userId) => ({
        url: `/${userId}`,
      }),
      providesTags: (result) => {
        const list = Array.isArray(result)
          ? result
          : Array.isArray(result?.data)
            ? result.data
            : [];

        return list.length > 0
          ? [
              { type: "Reviews", id: "LIST" },
              ...list.map((item) => ({ type: "Reviews", id: item._id })),
            ]
          : [{ type: "Reviews", id: "LIST" }];
      },
    }),
  }),
});

export const {
  useGetReviewsByUserIdQuery,
  useGetReviewsCountQuery,
  usePostAReviewMutation,
} = reviewsApi;

export default reviewsApi;
