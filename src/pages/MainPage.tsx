import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "@/components";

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

  const goToWriteNoticePage = () => {
    console.log("공지사항 작성 페이지로 이동");
    navigate("/admin/notice/new");
  };

  const maxLength = 10;

  return (
    <>
      <div className="h-auto">
        <div className="grid grid-cols-6 gap-8 mt-10">
          {/* 왼쪽 여백 */}
          <div className="col-span-2 col-start-1 mt-20 flex justify-center">
            <div className=" text-[32px] fontFamily-pretendard font-bold">
              공지사항
            </div>
          </div>

          {/* 공지사항 컨텐츠 */}
          <div className="col-span-4 col-start-3 p-8">
            {/* 오늘/이전 알림 섹션 */}
            <div className="space-y-6">
              {/* 오늘 받은 알림 */}
              <div>
                <h2 className="text-[34px] fontFamily-pretendard font-bold mb-3 text-start">
                  공지사항
                </h2>
                <div className="space-y-2">
                  {notices
                    .slice(
                      currentPage * maxLength,
                      (currentPage + 1) * maxLength
                    )
                    .map((notice, index) => (
                      <div
                        key={`today-${index}`}
                        className="flex justify-between items-center p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <span className="text-[14px]">{notice.title}</span>
                        <span className="text-[13px] text-white/50">
                          {notice.date}
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              {/* 이전 알림 */}
              {isAdminUser && (
                <button
                  onClick={goToWriteNoticePage}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg"
                >
                  <Icon name="plus" size={16} />
                  공지사항 작성하기
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-4">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 0))}
          disabled={currentPage === 0}
          className="px-4 py-2 bg-gray-300 rounded-lg mr-2"
        >
          이전
        </button>
        <button
          onClick={() =>
            setCurrentPage((prev) =>
              Math.min(prev + 1, Math.ceil(notices.length / maxLength) - 1)
            )
          }
          disabled={(currentPage + 1) * maxLength >= notices.length}
          className="px-4 py-2 bg-gray-300 rounded-lg"
        >
          다음
        </button>
      </div>
    </>
  );
};

export default MainPage;
