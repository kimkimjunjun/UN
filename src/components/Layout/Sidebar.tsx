import React, { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import NotSaveModal from "../Modal/NotSaveModal";
import useSaveStore from "../../store/useSaveStore";

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState("");
  const [isNotSaveModalOpen, setIsNotSaveModalOpen] = useState(false);
  const [nextMenu, setNextMenu] = useState<string | null>(null);
  const { isSaved } = useSaveStore();

  const handleMenuClick = (menu: string) => {
    if (!isSaved) {
      setNextMenu(menu);
      setIsNotSaveModalOpen(true);
    } else {
      setActiveMenu(menu);
      navigate(`/${menu}`);
    }
  };

  const handleConfirmMenuChange = () => {
    if (nextMenu) {
      setActiveMenu(nextMenu);
      navigate(`/${nextMenu}`);
      setNextMenu(null);
    }
    setIsNotSaveModalOpen(false);
  };

  useEffect(() => {
    const path = location.pathname.split("/")[1];
    setActiveMenu(path);
  }, [location.pathname]);

  return (
    <aside className="">
      {/* 메뉴 영역 */}
      <div
        className={`mt-[78px] left-0 h-full bg-transparent text-white w-[360px] hidden xl:flex`}
      >
        <div className="w-full h-full flex flex-col">
          {/* 메뉴 목록 */}
          <div className="flex flex-col gap-[49px]">
            <div className="w-full flex flex-col">
              <div
                className={`w-full p-[16px] flex justify-between ${
                  activeMenu === "main" ? "bg-blue-2" : "hover:bg-white/5"
                }`}
                onClick={() => handleMenuClick("main")}
              >
                <div className="title-XS text-white-100">메인 페이지</div>
              </div>
            </div>
            <div className="w-full flex flex-col">
              <div
                className={`w-full p-[16px] flex justify-between ${
                  activeMenu === "lecture" ? "bg-blue-2" : "hover:bg-white/5"
                }`}
                onClick={() => handleMenuClick("lecture")}
              >
                <div className="title-XS text-white-100">강연 강의</div>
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
                <div className="title-XS text-white-100">성과 분석(준비중)</div>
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
                <div className="title-XS text-white-100">Un:retired 초대</div>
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
                <div className="title-XS text-white-100">파일 요청 내역</div>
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
                <div className="title-XS text-white-100">
                  주문 및 배송 (준비중)
                </div>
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
                <div className="title-XS text-white-100">
                  클래스 정산 (준비중)
                </div>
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
                <div className="title-XS text-white-100">강사 고객 센터</div>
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
                <div className="title-XS text-white-100">관리자 페이지</div>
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

      <NotSaveModal
        isOpen={isNotSaveModalOpen}
        onClose={() => setIsNotSaveModalOpen(false)}
        onConfirm={handleConfirmMenuChange}
      />
    </aside>
  );
};

export default Sidebar;
