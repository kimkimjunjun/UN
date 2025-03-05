import { createTheme } from "@mui/material/styles";
import palette from "./palette";
import typography from "./typography";
import components from "./components";

const theme = createTheme({
  palette, // 색상 테마 적용
  typography, // 폰트 설정 적용
  components, // 커스텀 MUI 컴포넌트 설정
});

export default theme;
