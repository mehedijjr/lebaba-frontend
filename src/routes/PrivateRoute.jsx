import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const PrivateRoute = ({ children, role }) => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const isAuthorized = Boolean(user && (!role || user.role === role));

  useEffect(() => {
    if (!user) {
      Swal.fire({
        title: "You must be Logged in!",
      }).then(() => navigate("/login", { replace: true }));
      return;
    }

    if (role && user.role !== role) {
      Swal.fire({
        title: "Access denied! only admin can access",
        icon: "error",
      }).then(() => navigate("/login", { replace: true }));
    }
  }, [navigate, role, user]);

  return isAuthorized ? children : null;
};

export default PrivateRoute;
