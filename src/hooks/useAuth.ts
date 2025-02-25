// src/hooks/useAuth.ts
import { useAuthStore } from "../store/authStore";
import { loginRequest } from "../services/authService";

export const useAuth = () => {
  const { login } = useAuthStore();

  const handleLogin = async (loginType: string, idToken: string) => {
    const userData = await loginRequest(loginType, idToken);
    console.log("userData :", userData);
    if (userData) {
      login(userData.user, userData.accessToken);
    }
  };

  return { handleLogin };
};
