import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useFetchProductByIdQuery } from "../../../redux/features/products/productsApi";
import { usePostAReviewMutation } from "../../../redux/features/reviews/reviewsApi";
import { devLog } from "../../../../../backend/src/utils/logger";

const PostAReview = ({ isModalOpen, handleCloseReviewModal }) => {
  const { id } = useParams();
  const auth = useSelector((state) => state.auth);

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const { refetch } = useFetchProductByIdQuery(id, {
    skip: !id,
  });

  const [postAReview, { isLoading }] = usePostAReviewMutation();

  const navigate = useNavigate();

  const currentUserId = auth?.user?.userId;
  const handleRating = (value) => {
    setRating(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!currentUserId) {
      alert("Please login first to post a review");
      navigate("/login");
      return;
    }

    if (rating < 1) {
      alert("Please select at least 1 star rating");
      return;
    }

    if (!comment.trim()) {
      alert("Please write a review comment");
      return;
    }

    const newReview = {
      comment: comment.trim(),
      rating,
      userId: currentUserId,
      productId: id,
    };

    try {
      const response = await postAReview(newReview).unwrap();

      devLog("Review submitted:", response);

      alert("Review posted successfully!");
      setRating(0);
      setComment("");
      handleCloseReviewModal();
      refetch();
    } catch (error) {
      console.error("Failed to post review:", error);
      alert(error?.data?.message || "Error posting review");
    }
  };

  return (
    <div
      className={`fixed inset-0 bg-black/90 flex items-center justify-center z-40 px-2 ${
        isModalOpen ? "flex" : "hidden"
      }`}
    >
      <div className="bg-white p-6 rounded-md shadow-lg w-96 z-50">
        <h2 className="text-lg font-bold mb-4">Post a Review</h2>

        <form onSubmit={handleSubmit}>
          <div className="flex items-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                onClick={() => handleRating(star)}
                className="cursor-pointer text-yellow-500 text-xl focus:outline-none"
              >
                {star <= rating ? (
                  <i className="ri-star-fill"></i>
                ) : (
                  <i className="ri-star-line"></i>
                )}
              </button>
            ))}
          </div>

          <textarea
            onChange={(e) => setComment(e.target.value)}
            value={comment}
            rows="4"
            className="w-full border border-gray-300 p-2 rounded-md mb-4"
            placeholder="Write your comment here..."
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={handleCloseReviewModal}
              className="px-4 py-2 bg-gray-300 rounded-md flex items-center gap-2"
            >
              <i className="ri-close-line"></i> Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-primary text-white rounded-md flex items-center gap-2 disabled:opacity-60"
            >
              <i className="ri-check-line"></i>{" "}
              {isLoading ? "Posting..." : "Submit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostAReview;
