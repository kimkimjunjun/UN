import React from "react";
import Footer from "../layout/Footer";

const NotFountPage: React.FC = () => {
  return (
    <div className="mt-[64px] w-full h-full flex flex-row py-[252px] px-[24px]">
      <div className="w-full h-full flex flex-col justify-center items-center gap-[24px]">
        <img
          src="imgs/logo/not_found.png"
          alt="logo"
          className="w-[200px] h-[200px]"
        />
        <div className="title-L text-white-100">
          서비스 준비중입니다.
          <br />곧 만나뵈요!
        </div>
      </div>
    </div>
  );
};

export default NotFountPage;
