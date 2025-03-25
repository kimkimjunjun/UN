import React from "react";
import { Button, ButtonProps, Typography, useTheme } from "@mui/material";
import { Box } from "@mui/system";

interface LoginButtonProps extends ButtonProps {
  icon?: React.ReactNode;
  children: React.ReactNode;
  color?: "kakao" | "google" | "apple";
}

const LoginButton: React.FC<LoginButtonProps> = ({
  icon,
  children,
  color = "primary", // ✅ 기본값 설정
  ...props
}) => {
  const theme = useTheme();

  return (
    <Button
      fullWidth
      disableElevation
      variant="contained"
      sx={{
        height: "55px", // 고정 높이
        borderRadius: "10px", // 테두리 radius
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        fontSize: "16px",
        fontWeight: "bold",
        textTransform: "none", // 대문자 변환 방지
        bgcolor: theme.palette[color].main, // ✅ 동적 컬러 적용
        "&:hover": {
          bgcolor: theme.palette[color].dark, // ✅ 호버 시 더 어두운 색상 적용
        },
        color: theme.palette[color].text, // ✅ 텍스트 색상 적용
      }}
      {...props}
    >
      {/* 아이콘을 왼쪽 36px 위치에 배치 */}
      {icon && (
        <Box
          sx={{
            position: "absolute",
            left: "36px",
            width: "20px",
            height: "20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon}
        </Box>
      )}
      <Typography variant="title-XS">{children}</Typography>
    </Button>
  );
};

export default LoginButton;
