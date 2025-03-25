import { Components, Theme } from "@mui/material/styles";
import palette from "./palette";

const components: Components<Omit<Theme, "components">> = {
  MuiButton: {
    styleOverrides: {
      root: {},
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {},
    },
  },
  MuiPaginationItem: {
    styleOverrides: {
      root: {
        color: palette["grey-1"],
        width: "36px",
        height: "36px",
        padding: "10px",
        margin: 0,
        borderRadius: "100px",
        "&.Mui-selected": {
          backgroundColor: palette["orange-2"],
          color: palette.white,
          "&:hover": {
            backgroundColor: "#E87D12E6",
          },
        },
        "&:hover": {
          backgroundColor: "#E87D1280",
        },
      },
    },
  },
};

export default components;
