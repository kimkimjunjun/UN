import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

const MainPage: React.FC = () => {
  // 현재 페이지 상태 관리
  const [currentPage, setCurrentPage] = useState(1)
  
  // 임시 공지사항 데이터
  const notices = Array(8).fill({
    title: '공지사항 제목',
    date: '2024. 09. 29'
  })

  // 페이지 변경 핸들러
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  // 이전 페이지 핸들러
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1)
    }
  }

  // 다음 페이지 핸들러
  const handleNextPage = () => {
    if (currentPage < 5) {
      setCurrentPage(prev => prev + 1)
    }
  }

  return (
    <div className="h-auto flex flex-col">
      {/* 메인 컨텐츠 */}
      <div className="flex-1 p-8">
        <div className="grid grid-cols-6 gap-8">
          {/* 왼쪽 섹션 */}
          <div className="col-span-2 flex items-center justify-center">
            <div className="mb-[350px] text-start">
              <h1 className="text-[42px] fontFamily-pretendard font-bold mb-2">안녕하세요,</h1>
              <h2 className="text-[42px] fontFamily-pretendard font-bold mb-4">지원자님.</h2>
              <p className="text-[20px] fontFamily-pretendard text-white">
                좌측 강연・강의를 눌러 
              </p>
              <p className="text-[20px] fontFamily-pretendard text-white">
                기본정보를 작성해주세요.
              </p>
            </div>
          </div>

          {/* 오른쪽 섹션 */}
          <div className="col-span-4">
            {/* 검색 입력창 */}
            <div className="relative mb-6 mt-[70px]">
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
                  <span className="text-[14px] text-white/50">{notice.date}</span>
                </div>
              ))}
            </div>

            {/* 페이지네이션 */}
            <div className="flex justify-end items-center gap-2">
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
                    ${currentPage === page 
                      ? 'bg-brand-yellow text-black' 
                      : 'bg-black text-white/50 hover:text-white'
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

      {/* 푸터 */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex justify-between py-2">
            <div className="text-13 text-white/50">
              <span>Un:Retired</span>
              <span className="ml-2">text</span>
            </div>
            <div className="flex gap-4 text-13 text-white/50">
              <a href="#" className="hover:text-white">크리에이터 이용 약관</a>
              <span>|</span>
              <a href="#" className="hover:text-white">채용 및 대외 협력</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MainPage