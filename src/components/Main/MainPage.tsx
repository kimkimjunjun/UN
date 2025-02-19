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
          <div className="w-full flex flex-grow-1 flex-col py-[32px] px-[24px]">
            {/* 검색 입력창 */}
            <div className="relative">
              <Input
                type="text"
                placeholder="검색어를 입력하세요."
                className="w-full bg-white/5 h-[45px] border-white/10 text-white placeholder:text-white/50"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
            </div>

            {/* 공지사항 목록 */}
            <div className="space-y-4 mb-8">
              {notices.map((notice, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-4 bg-transparent rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="text-[16px]">{notice.title}</span>
                  <span className="text-[14px] text-white/50">
                    {notice.date}
                  </span>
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
