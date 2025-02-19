import React, { useState, useEffect } from "react";
import { User } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import useSaveStore from "../../store/useSaveStore";

const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAlarmActive, setIsAlarmActive] = useState(false);
  const [isUserActive, setIsUserActive] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("");
  const [isNotSaveModalOpen, setIsNotSaveModalOpen] = useState(false);
  const [nextMenu, setNextMenu] = useState<string | null>(null);
  const { isSaved } = useSaveStore();

  const handleAlarmClick = () => {
    setIsAlarmActive(!isAlarmActive);
    if (location.pathname !== "/alarm") {
      navigate("/alarm");
    } else {
      navigate("/main");
    }
  };

  const handleUserClick = () => {
    setIsUserActive(!isUserActive);
    if (location.pathname !== "/mypage") {
      navigate("/mypage");
    } else {
      navigate("/main");
    }
  };

  const handleMenuClick = (menu: string) => {
    if (!isSaved) {
      setNextMenu(menu);
      setIsNotSaveModalOpen(true);
    } else {
      setActiveMenu(menu);
      navigate(`/${menu}`);
    }
  };

  // 페이지가 /alarm일 때 자동으로 알람 활성화
  useEffect(() => {
    setIsAlarmActive(location.pathname === "/alarm");
  }, [location.pathname]);

  useEffect(() => {
    const path = location.pathname.split("/")[1];
    setActiveMenu(path);
  }, [location.pathname]);

  return (
    <div>
      <header className="fixed top-0 right-0 left-[240px] h-16 bg-neutral-black border-b border-white/10 px-4 flex items-center justify-end overflow-hidden z-50">
        <div className="flex items-center gap-4 hidden xl:flex">
          <button
            className="p-2 bg-transparent rounded-full transition-colors"
            onClick={handleAlarmClick}
          >
            <img
              src="/imgs/Icon/알림.svg"
              alt="알람"
              className={`w-5 h-5 ${
                isAlarmActive ? "brightness-200" : "brightness-50"
              } transition-all`}
            />
          </button>
          <button
            className="p-2 bg-transparent rounded-full transition-colors"
            onClick={handleUserClick}
          >
            <User
              className={`w-5 h-5 ${
                isUserActive ? "text-[#f8f8f8]" : "text-[#828282]"
              } transition-colors`}
            />
          </button>
        </div>
        <div className="flex xl:hidden">
          <div onClick={() => setIsMenuOpen(true)}>
            <img
              src="/imgs/Icon/hamburger_icon.svg"
              alt="메뉴"
              className="w-[24px] h-[24px] text-white-100"
            />
          </div>
        </div>
      </header>
      <div
        className={`absolute top-[64px] right-0 h-full bg-grey-3 text-white w-[360px] transition-transform transform ${
          isMenuOpen ? "translate-x-0 flex xl:hidden" : "translate-x-full"
        } z-40`}
      >
        <div className="w-full h-full flex flex-col">
          {/* 메뉴 헤더 */}
          <div className="w-full h-[56px] px-[16px] flex flex-row justify-end items-center">
            <div className="flex flex-row gap-[16px]">
              <div onClick={handleAlarmClick}>
                <img
                  src="/imgs/Icon/alarm_icon.svg"
                  alt="알람"
                  className="w-[24px] h-[24px] text-white-100"
                />
              </div>
              <div onClick={handleUserClick}>
                <img
                  src="/imgs/Icon/person_icon.svg"
                  alt="프로필"
                  className="w-[24px] h-[24px] text-white-100"
                />
              </div>
            </div>
          </div>
          {/* 메뉴 목록 */}
          <div className="flex flex-col gap-[49px]">
            <div className="w-full flex flex-col">
              <div
                className={`w-full p-[16px] flex justify-between ${
                  activeMenu === "main" ? "bg-blue-2" : "hover:bg-white/5"
                }`}
                onClick={() => handleMenuClick("main")}
              >
                <div>메인 페이지</div>
              </div>
            </div>
            <div className="w-full flex flex-col">
              <div
                className={`w-full p-[16px] flex justify-between ${
                  activeMenu === "lecture" ? "bg-blue-2" : "hover:bg-white/5"
                }`}
                onClick={() => handleMenuClick("lecture")}
              >
                <div>강연 강의</div>
                <div>
                  <img
                    src="/imgs/Icon/right_arrow_icon.svg"
                    alt="들어가기"
                    className="w-[24px] h-[24px] text-white-100"
                  />
                </div>
              </div>
              <div
                className={`w-full p-[16px] flex justify-between ${
                  activeMenu === "performance"
                    ? "bg-blue-2"
                    : "hover:bg-white/5"
                }`}
                onClick={() => handleMenuClick("performance")}
              >
                <div>성과 분석(준비중)</div>
                <div>
                  <img
                    src="/imgs/Icon/right_arrow_icon.svg"
                    alt="들어가기"
                    className="w-[24px] h-[24px] text-white-100"
                  />
                </div>
              </div>
              <div
                className={`w-full p-[16px] flex justify-between ${
                  activeMenu === "invite" ? "bg-blue-2" : "hover:bg-white/5"
                }`}
                onClick={() => handleMenuClick("invite")}
              >
                <div>Un:retired 초대</div>
                <div>
                  <img
                    src="/imgs/Icon/right_arrow_icon.svg"
                    alt="들어가기"
                    className="w-[24px] h-[24px] text-white-100"
                  />
                </div>
              </div>
            </div>
            <div>
              <div
                className={`w-full p-[16px] flex justify-between ${
                  activeMenu === "request-file-history"
                    ? "bg-blue-2"
                    : "hover:bg-white/5"
                }`}
                onClick={() => handleMenuClick("request-file-history")}
              >
                <div>파일 요청 내역</div>
                <div>
                  <img
                    src="/imgs/Icon/right_arrow_icon.svg"
                    alt="들어가기"
                    className="w-[24px] h-[24px] text-white-100"
                  />
                </div>
              </div>
              <div
                className={`w-full p-[16px] flex justify-between ${
                  activeMenu === "purchase-delivery"
                    ? "bg-blue-2"
                    : "hover:bg-white/5"
                }`}
                onClick={() => handleMenuClick("purchase-delivery")}
              >
                <div>주문 및 배송 (준비중)</div>
                <div>
                  <img
                    src="/imgs/Icon/right_arrow_icon.svg"
                    alt="들어가기"
                    className="w-[24px] h-[24px] text-white-100"
                  />
                </div>
              </div>
              <div
                className={`w-full p-[16px] flex justify-between ${
                  activeMenu === "class-settlement"
                    ? "bg-blue-2"
                    : "hover:bg-white/5"
                }`}
                onClick={() => handleMenuClick("class-settlement")}
              >
                <div>클래스 정산 (준비중)</div>
                <div>
                  <img
                    src="/imgs/Icon/right_arrow_icon.svg"
                    alt="들어가기"
                    className="w-[24px] h-[24px] text-white-100"
                  />
                </div>
              </div>
            </div>
            <div>
              <div
                className={`w-full p-[16px] flex justify-between ${
                  activeMenu === "teacher-customer-center"
                    ? "bg-blue-2"
                    : "hover:bg-white/5"
                }`}
                onClick={() => handleMenuClick("teacher-customer-center")}
              >
                <div>강사 고객 센터</div>
                <div>
                  <img
                    src="/imgs/Icon/right_arrow_icon.svg"
                    alt="들어가기"
                    className="w-[24px] h-[24px] text-white-100"
                  />
                </div>
              </div>
              <div
                className={`w-full p-[16px] flex justify-between ${
                  activeMenu === "admin" ? "bg-blue-2" : "hover:bg-white/5"
                }`}
                onClick={() => handleMenuClick("admin")}
              >
                <div>관리자 페이지</div>
                <div>
                  <img
                    src="/imgs/Icon/right_arrow_icon.svg"
                    alt="들어가기"
                    className="w-[24px] h-[24px] text-white-100"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div
          className={`fixed inset-0 bg-black bg-opacity-50 z-30 ${
            isMenuOpen ? "flex xl:hidden" : ""
          }`}
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default Header;
