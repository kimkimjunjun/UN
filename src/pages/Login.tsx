import React, { useEffect } from "react";
import { initializeAuth } from "../services/socialAuth";

const Login: React.FC = () => {
  useEffect(() => {
    initializeAuth();
  }, []);

  return (
    <>
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
        <h1 className="text-4xl font-bold mb-8">로그인</h1>
        <div className="flex flex-col space-y-4"></div>
      </div>
      <div className="flex justify-center mt-4">
        <span className="text-gray-500">회원가입이 필요하신가요?</span>
        <button className="text-blue-500 ml-2">회원가입</button>
      </div>
      <div className="flex justify-center mt-4">
        <span className="text-gray-500">비밀번호를 잊으셨나요?</span>
        <button className="text-blue-500 ml-2">비밀번호 찾기</button>
      </div>
      <div className="flex justify-center mt-4">
        <span className="text-gray-500">
          소셜 로그인으로 간편하게 시작하세요!
        </span>
      </div>
    </>
  );
};

export default Login;
