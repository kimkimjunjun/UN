import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  initializeAuth,
  kakaoLogin,
  googleLogin,
  appleLogin,
} from "../services/socialAuth";
import { useAuth } from "../hooks/useAuth";
import LoginButton from "../components/LoginButton";
import { useDeviceId } from "@/hooks/useDeviceId";
import { Stack, Box, Typography, Grid2 } from "@mui/material";
import { Icon } from "@/components";
import Sidebar from "@/components/layout/Sidebar";

const Login: React.FC = () => {
  const { handleLogin } = useAuth();

  const deviceId = useDeviceId();

  useEffect(() => {
    initializeAuth();
  }, []);

  return (
    <Grid2
      container
      size="grow"
      direction="column"
      sx={{
        justifyContent: "center",
        alignItems: "center",
      }}
      spacing={5}
      px={3}
      py={4}
    >
      <Stack direction="column" spacing={3.75}>
        <Box
          sx={{
            width: "250px",
            height: "138px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          <img
            src="imgs/logo/logo_symbol1.png"
            alt="Un:Retired"
            className="main-page-logo"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </Box>
        <Typography variant="title-S" color="white" align="center">
          강사센터에 오신 것을 환영합니다.
          <br />
          로그인 후 이용해주세요.
        </Typography>
      </Stack>
      <Stack
        direction="column"
        spacing={2}
        alignItems="center"
        width="fit-content"
      >
        <Typography variant="title-S" color="white">
          SNS로 간편하게 로그인하기
        </Typography>
        <Stack direction="column" spacing={2} alignItems="center" width="388px">
          <Box
            sx={{
              borderRadius: "100px 100px 0px 100px", // 왼쪽 위/아래, 오른쪽 위: 100px, 오른쪽 아래: 0px
              padding: "12px 16px", // 수직 12px, 수평 16px
              display: "flex",
              justifyContent: "center", // 가로 정렬 (가운데 정렬)
              alignItems: "center", // 세로 정렬 (가운데 정렬)
              textAlign: "center", // 텍스트 자체도 중앙 정렬
              bgcolor: "grey-3", // 배경색 (MUI theme 적용 가능)
              color: "white", // 글자색
              width: "fit-content", // 내용에 맞는 크기로 조정
            }}
          >
            <Typography variant="body-M">
              10초만에 간편하게 로그인하기
            </Typography>
          </Box>
          <Stack
            direction="column"
            spacing={1.5}
            alignItems="center"
            width="100%"
          >
            <LoginButton
              onClick={() =>
                kakaoLogin().then(
                  (idToken) =>
                    idToken && handleLogin("KAKAO", idToken, deviceId)
                )
              }
              icon={<Icon size={20} name="kakao_icon" />}
              color="kakao"
            >
              카카오 로그인
            </LoginButton>
            <LoginButton
              onClick={() =>
                googleLogin().then(
                  (idToken) =>
                    idToken && handleLogin("GOOGLE", idToken, deviceId)
                )
              }
              icon={<Icon size={20} name="google_icon" />}
              color="google"
            >
              구글 로그인
            </LoginButton>
            <LoginButton
              onClick={() =>
                appleLogin().then(
                  (idToken) =>
                    idToken && handleLogin("APPLE", idToken, deviceId)
                )
              }
              icon={<Icon size={20} name="apple_icon" />}
              color="apple"
            >
              애플 로그인
            </LoginButton>
          </Stack>
        </Stack>
      </Stack>
    </Grid2>
  );
};

export default Login;
