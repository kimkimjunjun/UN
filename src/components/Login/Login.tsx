import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!window.Kakao.isInitialized()) {
      window.Kakao.init("d855512c435ff17811132ef4087bd8a9");
    }

    window.gapi.load("auth2", () => {
      window.gapi.auth2.init({
        client_id:
          "244403255921-4r0gb3spmgcd216noq6oegobk7lkp9dc.apps.googleusercontent.com",
      });
    });

    window.AppleID.auth.init({
      clientId: "com.example.web",
      scope: "name email",
      redirectURI: "https://example.com/callback",
      usePopup: true,
    });
  }, []);

  const handleKakaoLogin = () => {
    // window.Kakao.Auth.login({
    //   success: async (authObj) => {
    //     console.log(authObj.access_token);
    //     const res = await fetch(
    //       "https://un-retired-2zsuqzwiha-du.a.run.app/api/auth/signin/open-id",
    //       {
    //         method: "POST",
    //         headers: {
    //           "Content-Type": "application/json",
    //         },
    //         body: JSON.stringify({
    //           loginType: "KAKAO",
    //           idToken: authObj.access_token,
    //         }),
    //       }
    //     );
    //     console.log("response :", res);
    //     // .then((res) => res.json())
    //     // .then((data) => {
    //     //   console.log("data :", data);
    //     //   onLogin();
    //     //   navigate("/main");
    //     // })
    //     // .catch((error) => {
    //     //   console.error("Error:", error);
    //     // });
    //   },
    //   fail: (err) => {
    //     console.error("Kakao login failed:", err);
    //   },
    // });
    onLogin();
    navigate("/main");
  };

  const handleGoogleLogin = () => {
    const auth2 = window.gapi.auth2.getAuthInstance();
    auth2
      .signIn()
      .then((googleUser) => {
        const idToken = googleUser.getAuthResponse().id_token;
        fetch("/api/auth/signin/open-id", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            loginType: "GOOGLE",
            idToken: idToken,
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            onLogin();
            navigate("/main");
          })
          .catch((error) => {
            console.error("Error:", error);
          });
      })
      .catch((error) => {
        if (error.error === "popup_closed_by_user") {
          console.error("Google login popup closed by user");
        } else {
          console.error("Google login failed:", error);
        }
      });
  };

  const handleAppleLogin = () => {
    window.AppleID.auth
      .signIn()
      .then((response) => {
        const idToken = response.authorization.id_token;
        fetch("/api/auth/signin/open-id", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            loginType: "APPLE",
            idToken: idToken,
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            navigate("/main");
          })
          .catch((error) => {
            console.error("Error:", error);
          });
      })
      .catch((error) => {
        console.error("Apple login failed:", error);
      });
  };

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
          <div className="flex flex-col items-center text-white-100 heading-S">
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
              {/* <div
                className='login-btn text-white-100 bg-naver'
                onClick={handleNaverLogin}>
                <img
                  src='imgs/Icon/naver_icon.svg'
                  alt='네이버'
                  className='login-btn-icon'
                />
                <div className='login-btn-text'>네이버 로그인</div>
              </div>*/}
              <div
                className="login-btn text-black-85 bg-kakao"
                onClick={handleKakaoLogin}
              >
                <img
                  src="imgs/Icon/kakao_icon.svg"
                  alt="카카오"
                  className="login-btn-icon"
                />
                <div className="login-btn-text">카카오 로그인</div>
              </div>
              <div
                className="login-btn text-black-85 bg-google"
                onClick={handleGoogleLogin}
              >
                <img
                  src="imgs/Icon/google_icon.svg"
                  alt="구글"
                  className="login-btn-icon"
                />
                <div className="login-btn-text">구글 로그인</div>
              </div>
              <div
                className="login-btn text-black-85 bg-apple"
                onClick={handleAppleLogin}
              >
                <img
                  src="imgs/Icon/apple_icon.svg"
                  alt="애플"
                  className="login-btn-icon"
                />
                <div className="login-btn-text">애플 로그인</div>
              </div>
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
