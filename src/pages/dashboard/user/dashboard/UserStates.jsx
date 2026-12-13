const UserStates = ({ stats }) => {
  return (
    <div className="my-5 space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 hover:border-primary hover:scale-105 transition-all duration-200">
          <h3 className="text-xl font-semibold mb-2">Total Payments</h3>
          <h2 className="text-2xl font-bold">${stats?.totalPayments}</h2>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 hover:border-primary hover:scale-105 transition-all duration-200">
          <h3 className="text-xl font-semibold mb-2">Total Review</h3>
          <h2 className="text-2xl font-bold">{stats?.totalReviews}</h2>
        </div>
        <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200 hover:border-primary hover:scale-105 transition-all duration-200">
          <h3 className="text-xl font-semibold mb-2">Purchased Products</h3>
          <h2 className="text-2xl font-bold">
            {stats?.totalPurchasedProducts ?? 0}
          </h2>
        </div>
      </div>
    </div>
  );
};

export default UserStates;
