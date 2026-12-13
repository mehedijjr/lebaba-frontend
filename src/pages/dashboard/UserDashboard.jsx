import { Link, NavLink, useNavigate } from "react-router-dom";
import { useLogoutUserMutation } from "../../redux/features/auth/authApi";
import { useDispatch } from "react-redux";
import { logOut } from "../../redux/features/auth/authSlice";
import { setLoggingOut } from "../../utils/logoutFlag";

const navItems = [
  {
    path: "/dashboard",
    label: "Dashboard",
  },
  {
    path: "/dashboard/orders",
    label: "Orders",
  },
  {
    path: "/dashboard/payments",
    label: "Payments",
  },
  {
    path: "/dashboard/profile",
    label: "Profile",
  },
  {
    path: "/dashboard/reviews",
    label: "Reviews",
  },
];

const UserDashboard = () => {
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
            <p className="text-xs italic">User dashboard</p>
          </Link>
        </div>

        <hr className="mt-5" />

        <ul className="space-y-5 pt-5">
          {navItems.map((item, i) => (
            <li key={i}>
              <NavLink
                to={item.path}
                end={item.path === "/dashboard"}
                className={({ isActive }) =>
                  isActive ? "text-blue-500 font-semibold" : ""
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
          className="text-white bg-blue-500 font-medium px-5 py-2.5 hover:bg-blue-600 transition-all duration-200 rounded-md"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default UserDashboard;
