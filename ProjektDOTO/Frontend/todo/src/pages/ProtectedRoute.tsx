import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/UserContext";
import { useRoleChecker } from "../hooks/useRoleChecker";

const ProtectedRoute = ({
  children,
  roles,
}: {
  children: any;
  roles?: string[];
}) => {
  const { isLoggedIn } = useAuth();
  const { hasRole } = useRoleChecker();
  const navigate = useNavigate();
  console.log(isLoggedIn);
  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }

  if (roles && !roles.some((role) => hasRole(role))) {
    return <Navigate to="/" />;
  }

  return children;
};

export default ProtectedRoute;
