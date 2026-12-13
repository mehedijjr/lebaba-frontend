import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import avaterImg from "../assets/avatar.png";
import { useState } from "react";
import { logOut } from "../redux/features/auth/authSlice";
import { useLogoutUserMutation } from "../redux/features/auth/authApi";
import CartModal from "../pages/shop/CartModal";

const Navbar = () => {
  const products = useSelector((state) => state.cart.products);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const handleCartToggle = () => {
    setIsCartOpen(!isCartOpen);
  };

  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const handleDropDownToggle = () => {
    setIsDropDownOpen(!isDropDownOpen);
  };

  const userDropdownMenus = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Profile", path: "/dashboard/profile" },
    { label: "Payments", path: "/dashboard/payments" },
    { label: "Orders", path: "/dashboard/orders" },
  ];

  const adminDropdownMenus = [
    { label: "Dashboard", path: "/dashboard/admin" },
    { label: "Manage Items", path: "/dashboard/manage-products" },
    { label: "All Orders", path: "/dashboard/manage-orders" },
    { label: "Add Product", path: "/dashboard/add-product" },
  ];

  // role based dropdown shadow
  const dropDownMenus =
    user?.role === "admin" ? [...adminDropdownMenus] : [...userDropdownMenus];

  const [logoutUser] = useLogoutUserMutation();
  const handleLogOut = async () => {
    try {
      await logoutUser().unwrap();
      dispatch(logOut());
      alert("Logout successful");
      navigate("/");
    } catch (error) {
      console.error("Log Out failed", error);
    }
  };

  return (
    <header className="fixed-nav-bar w-nav">
      <nav className="max-w-screen-2xl mx-auto px-4 flex justify-between items-center">
        <ul className="nav__links">
          <li className="link">
            <NavLink
              className={({ isActive, isPending }) =>
                isActive ? "active" : ""
              }
              to="/"
            >
              Home
            </NavLink>
          </li>
          <li className="link">
            <NavLink
              className={({ isActive, isPending }) =>
                isActive ? "active" : ""
              }
              to="/shop"
            >
              Shop
            </NavLink>
          </li>
          <li className="link">
            <NavLink
              className={({ isActive, isPending }) =>
                isActive ? "active" : ""
              }
              to="/pages"
            >
              Pages
            </NavLink>
          </li>
          <li className="link">
            <NavLink
              className={({ isActive, isPending }) =>
                isActive ? "active" : ""
              }
              to="/contact"
            >
              Contact
            </NavLink>
          </li>
        </ul>
        <div className="nav__logo">
          <Link to="/">
            Lebaba<span>.</span>
          </Link>
        </div>
        <div className="nav__icons relative">
          <span>
            <Link to="/search">
              <i className="ri-search-line"></i>
            </Link>
          </span>
          <span>
            <button onClick={handleCartToggle} className="hover:text-primary cursor-pointer">
              <i className="ri-shopping-bag-line"></i>
              <sup className="text-sm inline-block px-1.5 text-white rounded-full bg-primary text-center">
                {products.length}
              </sup>
            </button>
          </span>
          <span>
            {user ? (
              <>
                <img
                  onClick={handleDropDownToggle}
                  src={user?.profileImage || avaterImg}
                  alt=""
                  className="size-6 rounded-full cursor-pointer"
                />

                {isDropDownOpen && (
                  <div className="absolute right-0 mt-3 p-4 w-48 bg-white shadow-md border border-gray-200 rounded-lg z-50">
                    <ul className="font-medium space-y-4 p-2">
                      {dropDownMenus.map((menu, i) => (
                        <li key={i}>
                          <Link
                            onClick={handleDropDownToggle}
                            to={menu.path}
                            className="dropdown-items"
                          >
                            {menu.label}
                          </Link>
                        </li>
                      ))}

                      <li>
                        <button
                          type="button"
                          onClick={handleLogOut}
                          className="dropdown-items cursor-pointer"
                        >
                          Log Out
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <Link to="/login">
                <i className="ri-user-line rounded-full cursor-pointer"></i>
              </Link>
            )}
          </span>
        </div>
      </nav>

      {/* cart model */}
      {
        isCartOpen && <CartModal products={products} isOpen={isCartOpen} onClose={handleCartToggle} />
      }
    </header>
  );
};

export default Navbar;
