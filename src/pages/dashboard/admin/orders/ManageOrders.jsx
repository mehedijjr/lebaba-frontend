import { useState } from "react";
import Loader from "../../../../components/Loader";
import {
  useDeleteOrderByIdMutation,
  useGetAllOrdersQuery,
} from "../../../../redux/features/orders/orderApi";
import { Link } from "react-router-dom";
import UpdateOrderModel from "./UpdateOrderModel";

const getStatusColor = (status) => {
  switch (status) {
    case "pending":
      return "bg-yellow-500";
    case "processing":
      return "bg-blue-500";
    case "shipped":
      return "bg-green-500";
    case "completed":
      return "bg-gray-500";
    default:
      return "bg-gray-300";
  }
};

const ManageOrders = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [deleteOrderById] = useDeleteOrderByIdMutation();

  const { data, isLoading: loading, error, refetch } = useGetAllOrdersQuery();
  const orders = data?.data || [];

  if (loading) return <Loader />;
  if (error) return <div>Failed to fetch orders data</div>;

  const handleDeleteClick = async (order) => {
    const targetOrderId = order?._id || order?.id;
    if (!targetOrderId) {
      alert("Order ID not found!");
      return;
    }

    try {
      await deleteOrderById(targetOrderId).unwrap();
      alert(`Deleted order ${targetOrderId}`);
      refetch();
    } catch (err) {
      console.error("Failed to delete order:", err);
      alert("Failed to delete order");
    }
  };

  const handleEdit = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedOrder(null);
  };

  return (
    <section className="section__container p-4 sm:p-6">
      <h2 className="mb-4 text-xl font-semibold sm:text-2xl">Manage Orders</h2>

      <div className="w-full overflow-x-auto rounded-lg border border-gray-200 bg-white">
        <table className="min-w-full border-collapse text-left text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="whitespace-nowrap border-b px-4 py-3">Order ID</th>
              <th className="whitespace-nowrap border-b px-4 py-3">Customer</th>
              <th className="whitespace-nowrap border-b px-4 py-3">Status</th>
              <th className="whitespace-nowrap border-b px-4 py-3">Date</th>
              <th className="whitespace-nowrap border-b px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => {
              const rowKey = order?._id || order?.id || order?.orderId || index;
              return (
                <tr key={rowKey} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap border-b px-4 py-3">
                    {order?.orderId || order?._id || "N/A"}
                  </td>
                  <td className="whitespace-nowrap border-b px-4 py-3">
                    {order?.email || "N/A"}
                  </td>
                  <td className="whitespace-nowrap border-b px-4 py-3">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-medium text-white ${getStatusColor(
                        order?.status,
                      )}`}
                    >
                      {order?.status || "unknown"}
                    </span>
                  </td>
                  <td className="whitespace-nowrap border-b px-4 py-3">
                    {order?.updatedAt
                      ? new Date(order.updatedAt).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td className="whitespace-nowrap border-b px-4 py-3">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <Link to="#" className="text-blue-500 hover:underline">
                        View
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleEdit(order)}
                        className="cursor-pointer text-green-500 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteClick(order)}
                        className="cursor-pointer text-red-500 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <UpdateOrderModel
          order={selectedOrder}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
};

export default ManageOrders;
