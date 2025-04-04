import React, { useState } from 'react'

const Alarm: React.FC = () => {
    const [currentPage, setCurrentPage] = useState(1)
    const [activeTab, setActiveTab] = useState('전체')

    // 임시 알림 데이터
    const alarms = Array(5).fill({
        title: '알림 제목',
        date: '2024. 09. 29'
    })

    // 탭 메뉴 데이터
    const tabs = ['전체', '공지사항', '공지확인', '후원 예정']

    return (
        <div className="h-auto">
            <div className="mt-10 grid grid-cols-6 gap-8">
                {/* 왼쪽 여백 */}
                <div className="col-span-2 col-start-1 mt-20 flex justify-center">
                    <div className="fontFamily-pretendard text-[32px] font-bold">
                        알림
                    </div>
                </div>

                {/* 알림 컨텐츠 */}
                <div className="col-span-4 col-start-3 p-8">
                    {/* 오늘/이전 알림 섹션 */}
                    <div className="space-y-6">
                        {/* 오늘 받은 알림 */}
                        <div>
                            <h2 className="fontFamily-pretendard mb-3 text-start text-[34px] font-bold">
                                오늘 받은 알림
                            </h2>
                            <div className="space-y-2">
                                {alarms.map((alarm, index) => (
                                    <div
                                        key={`today-${index}`}
                                        className="flex cursor-pointer items-center justify-between rounded-lg bg-white/5 p-3 transition-colors hover:bg-white/10"
                                    >
                                        <span className="text-[14px]">
                                            {alarm.title}
                                        </span>
                                        <span className="text-[13px] text-white/50">
                                            {alarm.date}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* 이전 알림 */}
                        <div>
                            <div className="mb-3 flex flex-col items-start gap-3">
                                <h2 className="fontFamily-pretendard text-[34px] font-bold">
                                    이전 알림
                                </h2>
                                <div className="flex gap-2">
                                    {tabs.map((tab) => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveTab(tab)}
                                            className={`rounded-full px-3 py-1 text-[13px] transition-colors ${
                                                activeTab === tab
                                                    ? 'bg-brand-yellow text-black'
                                                    : 'bg-white/5 text-white/50 hover:text-white'
                                            }`}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-2">
                                {alarms.map((alarm, index) => (
                                    <div
                                        key={`previous-${index}`}
                                        className="flex cursor-pointer items-center justify-between rounded-lg bg-white/5 p-3 transition-colors hover:bg-white/10"
                                    >
                                        <span className="text-[14px]">
                                            {alarm.title}
                                        </span>
                                        <span className="text-[13px] text-white/50">
                                            {alarm.date}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 페이지네이션 */}
                    <div className="mt-8 flex items-center justify-end gap-2">
                        <button
                            onClick={() =>
                                setCurrentPage((prev) => Math.max(1, prev - 1))
                            }
                            className="bg-black p-2 text-white/50 transition-colors hover:text-white"
                        >
                            왼쪽 화살표 아이콘
                        </button>
                        {[1, 2, 3, 4, 5].map((page) => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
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
                            onClick={() =>
                                setCurrentPage((prev) => Math.min(5, prev + 1))
                            }
                            className="bg-black p-2 text-white/50 transition-colors hover:text-white"
                        >
                            오른쪽 화살표 아이콘
                        </button>
                    </div>
                </div>

                {/* 오른쪽 여백 */}
                <div className="col-span-2" />
            </div>
        </div>
    )
}

export default Alarm
