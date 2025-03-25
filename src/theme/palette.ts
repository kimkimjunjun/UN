import { PaletteOptions } from "@mui/material/styles";

interface CustomPalette extends PaletteOptions {
  white: string;
  "orange-1": string;
  "orange-2": string;
  "blue-1": string;
  "blue-2": string;
  "grey-1": string;
  "grey-2": string;
  "grey-3": string;
  kakao: {
    main: string;
    dark: string;
    text: string;
  };
  google: {
    main: string;
    dark: string;
    text: string;
  };
  apple: {
    main: string;
    dark: string;
    text: string;
  };
}

const palette: CustomPalette = {
  primary: {
    main: "#0000ff",
    light: "#63a4ff",
    dark: "#004ba0",
  },
  secondary: {
    main: "#ffffff",
  },
  error: {
    main: "#d32f2f",
  },
  background: {
    default: "#000000",
  },
  white: "#F8F8F8",
  "orange-1": "#FF9800", // 추가: 오렌지1
  "orange-2": "#E87D12",
  "blue-1": "#1976d2", // 추가: 블루1
  "blue-2": "#3348CB",
  "grey-1": "#B2B1B1",
  "grey-2": "#828282",
  "grey-3": "#242323",
  // SNS 로그인 버튼 색상
  kakao: {
    main: "#fee500",
    dark: "#e5d200E6",
    text: "#000000D9",
  },
  google: {
    main: "#F8F8F8",
    dark: "#F8F8F8E6",
    text: "#000000D9",
  },
  apple: {
    main: "#F8F8F8",
    dark: "#F8F8F8E6",
    text: "#000000D9",
  },
};

export default palette;
