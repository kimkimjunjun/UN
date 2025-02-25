import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/routes";
import { useAuthStore } from "./store/authStore";

const App: React.FC = () => {
  const { login } = useAuthStore(); // Zustand 사용

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
};

export default App;
