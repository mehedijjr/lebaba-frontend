import { useEffect, useState } from "react";
import axios from "axios";
import getBaseUrl from "../utils/getBaseUrl";
import TimelineStep from "./TimelineStep";

const PaymentSuccess = () => {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const isCompleted = (status) => {
    const statuses = ["pending", "processing", "shipped", "completed"];
    return statuses.indexOf(status) < statuses.indexOf(order.status);
  };

  const isCurrent = (status) => order.status === status;

  useEffect(() => {
    const confirmOrder = async () => {
      try {
        const query = new URLSearchParams(window.location.search);
        const sessionId = query.get("session_id");

        if (!sessionId || sessionId === "undefined" || sessionId === "null") {
          setError("Invalid or missing session_id.");
          setLoading(false);
          return;
        }

        const response = await axios.post(
          `${getBaseUrl()}/api/orders/confirm-payment`,
          { session_id: sessionId },
          {
            headers: {
              "Content-Type": "application/json",
            },
            withCredentials: true,
          },
        );

        console.log("Confirm payment response:", response.data);

        const savedOrder =
          response?.data?.data || response?.data?.order || response?.data;
        setOrder(savedOrder);
      } catch (err) {
        console.error("Error confirming payment:", err?.response?.data || err);
        setError(err?.response?.data?.message || "Failed to confirm payment.");
      } finally {
        setLoading(false);
      }
    };

    confirmOrder();
  }, []);

  if (loading) {
    return <div className="p-6 text-center">Confirming your payment...</div>;
  }

  if (error) {
    return <div className="p-6 text-center text-red-500">{error}</div>;
  }

  const steps = [
    {
      status: "pending",
      label: "Pending",
      description: "Your order has been created and is awaiting processing.",
      icon: {
        iconName: "edit-2-line",
        bgColor: "red-500",
        textColor: "gray-800",
      },
    },
    {
      status: "processing",
      label: "Processing",
      description: "Your order is currently being processed.",
      icon: {
        iconName: "loader-line",
        bgColor: "yellow-500",
        textColor: "yellow-800",
      },
    },
    {
      status: "shipped",
      label: "Shipped",
      description: "Your order has been shipped.",
      icon: {
        iconName: "truck-line",
        bgColor: "blue-800",
        textColor: "blue-100",
      },
    },
    {
      status: "completed",
      label: "Completed",
      description: "Your order has been successfully completed.",
      icon: {
        iconName: "check-line",
        bgColor: "green-800",
        textColor: "white",
      },
    },
  ];

  return (
    <div className="p-6 section__container rounded">
      <h2 className="text-2xl font-semibold mb-4">Payment {order?.status}</h2>
      <p className="mb-4">{order?.orderId}</p>
      <p className="mb-4">Status: {order?.status}</p>

      <ol className="sm:flex items-center relative">
        {steps.map((step, index) => (
          <TimelineStep
            key={index}
            step={step}
            order={order}
            isCompleted={isCompleted(step.status)}
            isCurrent={isCurrent(step.status)}
            isLastStep={index === steps.length - 1}
            icon={step.icon}
            description={step.description}
          />
        ))}
      </ol>
    </div>
  );
};

export default PaymentSuccess;
