import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme";
import AppRoutes from "./routes/routes";
import { useAuthStore } from "./store/authStore"; // Zustand 상태 관리

const App: React.FC = () => {
  const { login } = useAuthStore(); // Zustand 사용

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* MUI 기본 스타일 리셋 */}
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
};

export default App;
