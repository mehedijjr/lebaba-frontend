import { useSelector } from "react-redux";
import { useGetUserStatsQuery } from "../../../../redux/features/stats/statsApi";
import Loader from "../../../../components/Loader";
import UserStates from "./UserStates";
import { Bar } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
);

const UserDMain = () => {
  const { user } = useSelector((state) => state.auth);

  const {
    data: userData,
    isLoading: loading,
    error,
  } = useGetUserStatsQuery(user?.email, {
    skip: !user?.email,
  });

  const stats = userData?.data || {};

  const { totalPayments, totalReviews, totalPurchasedProducts } = stats;

  if (loading) return <Loader />;
  if (error) return <div>Failed to fetch data</div>;

  const data = {
    labels: ["Total Payment", "Total Reviews", "Total Purchased Products"],
    datasets: [
      {
        label: "User States",
        data: [totalPayments, totalReviews, totalPurchasedProducts],
        backgroundColor: "rgba(75, 192, 192, 0.2)",
        borderColor: "rgba(75, 192, 192, 0.2)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            if (tooltipItem.label === "Total Payment") {
              return `Total Payments: ${tooltipItem.raw.toFixed(2)}`;
            }
            return `${tooltipItem.label}: ${tooltipItem.raw}`;
          },
        },
      },
    },
  };

  return (
    <div className="p-6">
      <div>
        <h1 className="text-2xl font-semibold mb-4">User Dashboard</h1>
        <p>Hi, {userData?.username}! Welcome to your dashboard.</p>
      </div>

      <UserStates stats={stats} />

      <div className="mb-6">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default UserDMain;
