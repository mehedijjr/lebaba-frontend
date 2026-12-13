const AdminStats = ({ stats }) => {
  return (
    <div className="my-5 space-y-4">
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 hover:border-primary hover:scale-105 transition-all duration-200">
          <h3 className="text-xl font-semibold mb-2">Total Earnings</h3>
          <h2 className="text-2xl font-bold">${stats?.totalEarnings.toFixed(2)}</h2>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 hover:border-primary hover:scale-105 transition-all duration-200">
          <h3 className="text-xl font-semibold mb-2">Total Orders</h3>
          <h2 className="text-2xl font-bold">{stats?.totalOrders}</h2>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 hover:border-primary hover:scale-105 transition-all duration-200">
          <h3 className="text-xl font-semibold mb-2">All Users</h3>
          <h2 className="text-2xl font-bold">
            {stats?.totalUsers}
          </h2>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 hover:border-primary hover:scale-105 transition-all duration-200">
          <h3 className="text-xl font-semibold mb-2">Total Products</h3>
          <h2 className="text-2xl font-bold">
            {stats?.totalProducts}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default AdminStats;
