import { Link, NavLink, useNavigate } from "react-router-dom";
import { useLogoutUserMutation } from "../../redux/features/auth/authApi";
import { useDispatch } from "react-redux";
import { logOut } from "../../redux/features/auth/authSlice";
import { setLoggingOut } from "../../utils/logoutFlag";

const navItems = [
  {
    path: "/dashboard/admin",
    label: "Dashboard",
  },
  {
    path: "/dashboard/add-product",
    label: "Add Product",
  },
  {
    path: "/dashboard/manage-products",
    label: "Manage Products",
  },
  {
    path: "/dashboard/users",
    label: "Users",
  },
  {
    path: "/dashboard/manage-orders",
    label: "Manage Orders",
  },
];

const AdminDashboard = () => {
  const [logoutUser] = useLogoutUserMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logoutUser().unwrap();
      dispatch(logOut());
      navigate("/", { replace: true });
    } catch (error) {
      console.error("Logout error: ", error);
    } finally {
      setTimeout(() => {
        setLoggingOut(false);
      }, 500);
    }
  };
  return (
    <div className="space-y-5 bg-white p-8 md:h-screen flex flex-col justify-between">
      <div>
        <div className="nav__logo">
          <Link to="/">
            Lebaba
            <p className="text-xs italic">Admin dashboard</p>
          </Link>
        </div>

        <hr className="mt-5" />

        <ul className="space-y-5 pt-5">
          {navItems.map((item, i) => (
            <li key={i}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  isActive ? "text-red-500 font-semibold" : ""
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {/* logout */}
      <div className="mb-3">
        <hr className="mb-3" />
        <button
          onClick={handleLogout}
          className="text-white bg-red-500 font-medium px-5 py-2.5 hover:bg-red-600 transition-all duration-200 rounded-md"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
