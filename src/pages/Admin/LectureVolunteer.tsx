import React, { useState } from 'react'
import { ChevronLeft, ChevronRight, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'

const LectureVolunteer: React.FC = () => {
    // 현재 페이지 상태 관리
    const [currentPage, setCurrentPage] = useState(1)

    // 임시 공지사항 데이터
    const notices = Array(8).fill({
        title: '지원자 정보 열람하기',
        date: '2024. 09. 29'
    })

    // 페이지 변경 핸들러
    const handlePageChange = (page: number) => {
        setCurrentPage(page)
    }

    // 이전 페이지 핸들러
    const handlePrevPage = () => {
        if (currentPage > 1) {
            setCurrentPage((prev) => prev - 1)
        }
    }

    // 다음 페이지 핸들러
    const handleNextPage = () => {
        if (currentPage < 5) {
            setCurrentPage((prev) => prev + 1)
        }
    }

    return (
        <div className="flex h-auto flex-col">
            {/* 메인 컨텐츠 */}
            <div className="flex-1 p-8">
                <div className="grid grid-cols-6 gap-8">
                    {/* 왼쪽 섹션 */}
                    <div className="col-span-2 mt-[80px] ml-[45px] flex items-start justify-start">
                        <div className="mb-[350px] text-start">
                            <h1 className="fontFamily-pretendard mb-2 text-[42px] font-bold">
                                강의 지원자
                            </h1>
                        </div>
                    </div>

                    {/* 오른쪽 섹션 */}
                    <div className="col-span-4">
                        {/* 검색 입력창 */}
                        <div className="relative mt-[70px] mb-6">
                            <Input
                                type="text"
                                placeholder="검색어를 입력하세요."
                                className="h-[45px] w-full border-white/10 bg-white/5 text-white placeholder:text-white/50"
                            />
                            <Search className="absolute top-1/2 right-3 h-5 w-5 -translate-y-1/2 transform text-white/50" />
                        </div>

                        {/* 공지사항 목록 */}
                        <div className="mb-8 space-y-4">
                            {notices.map((notice, index) => (
                                <div
                                    key={index}
                                    className="flex cursor-pointer items-center justify-between rounded-lg bg-transparent p-4 transition-colors hover:bg-white/10"
                                >
                                    <span className="text-[16px]">
                                        {notice.title}
                                    </span>
                                    <span className="text-[14px] text-white/50">
                                        {notice.date}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* 페이지네이션 */}
                        <div className="flex items-center justify-end gap-2">
                            <button
                                onClick={handlePrevPage}
                                className="bg-black p-2 text-white/50 transition-colors hover:text-white"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </button>
                            {[1, 2, 3, 4, 5].map((page) => (
                                <button
                                    key={page}
                                    onClick={() => handlePageChange(page)}
                                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                                        currentPage === page
                                            ? 'bg-brand-yellow text-black'
                                            : 'bg-black text-white/50 hover:text-white'
                                    }`}
                                >
                                    {page}
                                </button>
                            ))}
                            <button
                                onClick={handleNextPage}
                                className="bg-black p-2 text-white/50 transition-colors hover:text-white"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LectureVolunteer
