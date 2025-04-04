import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icon } from '@/components'

const MainPage: React.FC = () => {
    const navigate = useNavigate()
    // 현재 페이지 상태 관리
    const [currentPage, setCurrentPage] = useState(0)

    // 관리자 유저 여부
    const isAdminUser = true

    // 임시 공지사항 데이터
    const notices = Array.from({ length: 87 }, (_, index) => ({
        title: index + 1 + '. 공지사항 제목 ',
        date: '2024. 09. 29'
    }))

    const goToWriteNoticePage = () => {
        console.log('공지사항 작성 페이지로 이동')
        navigate('/admin/notice/new')
    }

    const maxLength = 10

    return (
        <>
            <div className="h-auto">
                <div className="mt-10 grid grid-cols-6 gap-8">
                    {/* 왼쪽 여백 */}
                    <div className="col-span-2 col-start-1 mt-20 flex justify-center">
                        <div className="fontFamily-pretendard text-[32px] font-bold">
                            공지사항
                        </div>
                    </div>

                    {/* 공지사항 컨텐츠 */}
                    <div className="col-span-4 col-start-3 p-8">
                        {/* 오늘/이전 알림 섹션 */}
                        <div className="space-y-6">
                            {/* 오늘 받은 알림 */}
                            <div>
                                <h2 className="fontFamily-pretendard mb-3 text-start text-[34px] font-bold">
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
                                                className="flex cursor-pointer items-center justify-between rounded-lg bg-white/5 p-3 transition-colors hover:bg-white/10"
                                            >
                                                <span className="text-[14px]">
                                                    {notice.title}
                                                </span>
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
                                    className="flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2 text-white"
                                >
                                    <Icon name="plus" size={16} />
                                    공지사항 작성하기
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-4 flex justify-center">
                <button
                    onClick={() =>
                        setCurrentPage((prev) => Math.max(prev - 1, 0))
                    }
                    disabled={currentPage === 0}
                    className="mr-2 rounded-lg bg-gray-300 px-4 py-2"
                >
                    이전
                </button>
                <button
                    onClick={() =>
                        setCurrentPage((prev) =>
                            Math.min(
                                prev + 1,
                                Math.ceil(notices.length / maxLength) - 1
                            )
                        )
                    }
                    disabled={(currentPage + 1) * maxLength >= notices.length}
                    className="rounded-lg bg-gray-300 px-4 py-2"
                >
                    다음
                </button>
            </div>
        </>
    )
}

export default MainPage
