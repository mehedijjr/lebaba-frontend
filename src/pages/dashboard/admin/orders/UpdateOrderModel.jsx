import { useState } from "react";
import { useUpdateOrderStatusMutation } from "../../../../redux/features/orders/orderApi";
import Loader from "../../../../components/Loader";

const UpdateOrderModel = ({ order, isOpen, onClose }) => {
  const [status, setStatus] = useState(order?.status);

  const [updateOrderStatus, { isLoading: loading, error }] =
    useUpdateOrderStatusMutation();

  if (loading) return <Loader />;
  if (error) return <div>Failed to update order</div>;

  const handleUpdate = async () => {
    try {
      await updateOrderStatus({
        id: order?._id,
        status,
      }).unwrap();
      alert("Updated order status");
      onClose();
    } catch (error) {
      console.error("Failed to update Order Status", error);
    }
  };

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full">
        <h2 className="text-xl font-semibold mb-4">Update Order Status</h2>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2" htmlFor="status">
            Status
          </label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-gray-300 p-2 rounded w-full"
          >
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="bg-gray-300 text-gray-800 px-4 py-2 rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleUpdate}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Upate
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateOrderModel;
