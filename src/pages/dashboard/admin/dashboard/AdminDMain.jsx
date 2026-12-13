import { useSelector } from "react-redux";
import AdminStats from "./AdminStats";
import { useGetAdminStatsQuery } from "../../../../redux/features/stats/statsApi";
import Loader from "../../../../components/Loader";
import AdminStatesChart from "./AdminStatesChart";

const AdminDMain = () => {
  const { user } = useSelector((state) => state.auth);

  const {
    data: adminData,
    isLoading: loading,
    error,
  } = useGetAdminStatsQuery();

  if (loading) return <Loader />;
  if (error) return <div>Failed to fetch admin data</div>;

  const stats = adminData || {};
  if (!stats) {
    return <div>No admin stats!</div>;
  }

  return (
    <div className="p-6">
      <div>
        <h1 className="text-2xl font-semibold mb-4">User Dashboard</h1>
        <p>Hi, {user?.username}! Welcome to your dashboard.</p>
      </div>

      <AdminStats stats={stats} />

      <AdminStatesChart stats={stats} />
    </div>
  );
};

export default AdminDMain;
