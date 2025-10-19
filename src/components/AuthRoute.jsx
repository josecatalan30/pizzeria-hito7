import { useUser } from "../context/UserContext";
import { Navigate } from "react-router-dom";

export default function AuthRoute({
  children,
  type = "protected",
  redirectTo = "/"
}) {
  const { token } = useUser();

  if (type === "protected") {
    return token ? children : <Navigate to="/login" replace />;
  }

  if (type === "public-only") {
    return !token ? children : <Navigate to={redirectTo} replace />;
  }

  return children;
}