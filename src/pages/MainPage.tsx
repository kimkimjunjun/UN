import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import Footer from "../components/layout/Footer";
import { useNavigate } from "react-router-dom";
import { Stack, Pagination } from "@mui/material";

const MainPage: React.FC = () => {
  const navigate = useNavigate();
  // 현재 페이지 상태 관리
  const [currentPage, setCurrentPage] = useState(0);

  // 관리자 유저 여부
  const isAdminUser = true;

  // 임시 공지사항 데이터
  const notices = Array.from({ length: 87 }, (_, index) => ({
    title: index + 1 + ". 공지사항 제목 ",
    date: "2024. 09. 29",
  }));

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

  const goToWriteNoticePage = () => {
    console.log("공지사항 작성 페이지로 이동");
    navigate("/admin/notice/new");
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
              {notices
                .slice(currentPage * 10, (currentPage + 1) * 10)
                .map((notice, index) => (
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

            {isAdminUser && (
              <div className="flex flex-row justify-end">
                <button
                  className="bg-blue-1 py-[13px] px-[30px] title-XS text-white-100 rounded-[10px] w-[200px] h-[50px]"
                  onClick={goToWriteNoticePage}
                >
                  공지사항 작성
                </button>
              </div>
            )}

            {/* 페이지네이션 */}
            <Stack spacing={2}>
              <Pagination count={10} />
            </Stack>
            {/* <div className="flex flex-row justify-center items-center"></div>
            <div className="flex justify-center items-center gap-2">
              <div className="flex flex-row">
                <div onClick={handlePrevPage}>
                  <img
                    src="imgs/Icon/left_arrow_icon.svg"
                    alt="이전"
                    className="w-[24px] h-[24px] cursor-pointer"
                  />
                </div>
              </div>
              {Array.from(
                { length: notices.length / 10 },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-[36px] h-[36px] rounded-full flex items-center justify-center transition-colors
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
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainPage;
