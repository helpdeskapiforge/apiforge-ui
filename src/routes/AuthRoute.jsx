import { Navigate, Outlet } from "react-router-dom";

export default function AuthRoute() {
  const token = localStorage.getItem("token");

  // Already logged in → go to app
  if (token) {
    return <Navigate to="/request-hub" replace />;
  }

  return <Outlet />;
}
