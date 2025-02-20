import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import Footer from "../Layout/Footer";

const MainPage: React.FC = () => {
  // 현재 페이지 상태 관리
  const [currentPage, setCurrentPage] = useState(1);

  // 임시 공지사항 데이터
  const notices = Array(8).fill({
    title: "공지사항 제목",
    date: "2024. 09. 29",
  });

  // 페이지 변경 핸들러
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // 이전 페이지 핸들러
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  // 다음 페이지 핸들러
  const handleNextPage = () => {
    if (currentPage < 5) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <div className="mt-[78px] w-full h-auto flex flex-col">
      {/* 메인 컨텐츠 */}
      <div className="flex flex-col w-full">
        <div className="flex flex-col md:flex-row md:items-start">
          {/* 왼쪽 섹션 */}
          <div className="flex  items-center justify-start">
            <div className="text-start flex flex-col gap-[24px] py-[32px] px-[24px] w-[286px]">
              <div className="w-full heading-L text-white-100">
                안녕하세요,
                <br />
                지원자님.
              </div>
              <div className="title-M text-white-100">
                좌측 강연・강의를 눌러
                <br />
                기본정보를 작성해주세요.
              </div>
            </div>
          </div>

          {/* 오른쪽 섹션 */}
          <div className="w-full flex flex-grow-1 flex-col py-[32px] px-[24px] gap-[12px]">
            {/* 검색 입력창 */}
            <div className="relative">
              <input
                type="text"
                placeholder="검색어를 입력하세요."
                className="w-full bg-grey-3 rounded-[10px] py-[12px] pl-[16px] pr-[61px] placeholder:body-L placeholder:text-grey-2"
              />
              <img
                src="imgs/Icon/search_icon.svg"
                alt="검색"
                className="absolute w-[24px] h-[24px] top-[12px] bottom-[12px] right-[16px]"
              />
            </div>

            {/* 공지사항 목록 */}
            <div className="flex flex-col">
              {notices.map((notice, index) => (
                <div
                  key={index}
                  className="flex flex-row p-[16px] hover:bg-white/10 rounded-[10px] transition-colors cursor-pointer justify-between items-center"
                >
                  <span className="title-XS text-white-100">
                    {notice.title}
                  </span>
                  <span className="body-L text-grey-1">{notice.date}</span>
                </div>
              ))}
            </div>

            {/* 페이지네이션 */}
            <div className="flex justify-center items-center gap-2">
              <button
                onClick={handlePrevPage}
                className="p-2 text-white/50 bg-black hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {[1, 2, 3, 4, 5].map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors
                    ${
                      currentPage === page
                        ? "bg-brand-yellow text-black"
                        : "bg-black text-white/50 hover:text-white"
                    }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={handleNextPage}
                className="p-2 text-white/50 bg-black hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
