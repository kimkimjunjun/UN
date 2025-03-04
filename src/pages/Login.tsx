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

const Login: React.FC = () => {
  const { handleLogin } = useAuth();

  const deviceId = useDeviceId();

  useEffect(() => {
    initializeAuth();
  }, []);

  return (
    <div className="flex flex-col justify-center w-full">
      {/* 메인 컨텐츠 영역 */}
      <div className="flex flex-col items-center justify-center flex-1 gap-[40px] mt-[78px] py-[32px] px-[24px]">
        {/* 로고 및 환영 메시지 */}
        <div className="flex flex-col items-center gap-[30px]">
          <img
            src="imgs/logo/logo_symbol1.png"
            alt="Un:Retired"
            className="main-page-logo"
          />
          <div className="flex flex-col justify-center items-center text-center text-white-100 heading-S">
            강사센터에 오신 것을 환영합니다.
            <br />
            로그인 후 이용해주세요.
          </div>
        </div>

        {/* SNS로 간편하게 로그인 버튼 */}
        <div className="flex flex-col items-center w-full gap-[15px]">
          <p className="text-white-100 title-S">SNS로 간편하게 로그인하기</p>
          <div className="flex flex-col items-center w-[388px] gap-[16px]">
            <span className="text-white-100 body-M py-[12px] px-[16px] w-fit bg-grey-3 border-radius-sns-login">
              10초만에 간편하게 로그인하기
            </span>
            <div className="flex flex-col w-full gap-[12px]">
              <LoginButton
                onClick={() =>
                  kakaoLogin().then(
                    (idToken) =>
                      idToken && handleLogin("KAKAO", idToken, deviceId)
                  )
                }
                icon="kakao_icon.svg"
                text="카카오 로그인"
                bgColor="bg-kakao"
              />
              <LoginButton
                onClick={() =>
                  googleLogin().then(
                    (idToken) =>
                      idToken && handleLogin("GOOGLE", idToken, deviceId)
                  )
                }
                icon="google_icon.svg"
                text="구글 로그인"
                bgColor="bg-google"
              />
              <LoginButton
                onClick={() =>
                  appleLogin().then(
                    (idToken) =>
                      idToken && handleLogin("APPLE", idToken, deviceId)
                  )
                }
                icon="apple_icon.svg"
                text="애플 로그인"
                bgColor="bg-apple"
              />
            </div>
          </div>
        </div>

        {/* 회원가입 링크 */}
        {/* <div className="flex flex-col items-center gap-2">
          <p className="body-M text-white-100">
            아직 Un:Retired의 회원이 아니라면?
          </p>
          <a href="#" className="underline body-M text-white-100">
            이메일로 회원가입하기
          </a>
        </div>*/}
      </div>
    </div>
  );
};

export default Login;
