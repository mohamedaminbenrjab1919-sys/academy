import { Navigate } from "react-router-dom";

// ProtectedRoute component
const ProtectedRoute = ({ children, roles }) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // تحقق من الدور من JWT (اختياري)
  try {
    const payload = JSON.parse(atob(token.split(".")[1])); // decode JWT
    if (roles && !roles.includes(payload.role)) {
      return <Navigate to="/" replace />;
    }
  } catch (error) {
    console.error("JWT invalide", error);
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
