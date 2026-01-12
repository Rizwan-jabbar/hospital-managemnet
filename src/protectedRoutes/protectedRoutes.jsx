import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoutes() {
  const isLogin = localStorage.getItem("loginUser")
    ? JSON.parse(localStorage.getItem("loginUser"))
    : null;

  // Agar user login nahi hai, redirect to login page
  if (!isLogin) return <Navigate to="/login" replace />;

  // Agar login hai, Outlet render kare
  return <Outlet />;
}

export default ProtectedRoutes;
