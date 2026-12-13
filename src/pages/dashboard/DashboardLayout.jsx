import { useEffect } from "react";
import { useSelector } from "react-redux";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import AdminDashboard from "./AdminDashboard";
import UserDashboard from "./UserDashboard";
import { getLoggingOut } from "../../utils/logoutFlag";

const DashboardLayout = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (!user && pathname.startsWith("/dashboard")) {
      if (getLoggingOut()) {
        return;
      }

      Swal.fire({
        title: "You must be Logged in!",
        icon: "warning",
      }).then(() => {
        navigate("/login", { replace: true });
      });
    }
  }, [navigate, pathname, user]);

  const renderDashboard = () => {
    switch (user?.role) {
      case "admin":
        return <AdminDashboard />;
      case "user":
        return <UserDashboard />;
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto flex flex-col md:flex-row gap-4 items-start justify-start">
      <header className="lg:w-1/5 sm:w-2/5 w-full border mt-5">
        {renderDashboard()}
      </header>

      <main className="p-8 bg-white w-full border mt-5">
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
