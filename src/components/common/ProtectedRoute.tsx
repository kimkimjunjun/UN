// 로그인된 유저만 접근 가능하게 처리
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

interface ProtectedRouteProps {
  element: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ element }) => {
  const { isLoggedIn } = useAuthStore();
  return isLoggedIn ? element : <Navigate to="/" replace />;
};

export default ProtectedRoute;
