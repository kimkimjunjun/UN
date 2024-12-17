import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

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
        <div className="min-h-screen">
            <div className="grid grid-cols-6 gap-8 mt-10">
                {/* 왼쪽 여백 */}
                <div className="col-span-2 col-start-1 mt-20 flex justify-center">
                    <div className=" text-[32px] fontFamily-pretendard font-bold">
                        알림
                    </div>
                </div>

                {/* 알림 컨텐츠 */}
                <div className="col-span-4 col-start-3 p-8">
                    {/* 오늘/이전 알림 섹션 */}
                    <div className="space-y-6">
                        {/* 오늘 받은 알림 */}
                        <div>
                            <h2 className="text-[34px] fontFamily-pretendard font-bold mb-3 text-start">오늘 받은 알림</h2>
                            <div className="space-y-2">
                                {alarms.map((alarm, index) => (
                                    <div
                                        key={`today-${index}`}
                                        className="flex justify-between items-center p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                                    >
                                        <span className="text-[14px]">{alarm.title}</span>
                                        <span className="text-[13px] text-white/50">{alarm.date}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* 이전 알림 */}
                        <div>
                            <div className="flex items-start gap-3 mb-3 flex-col">
                                <h2 className="text-[34px] fontFamily-pretendard font-bold">이전 알림</h2>
                                <div className="flex gap-2">
                                    {tabs.map((tab) => (
                                        <button
                                            key={tab}
                                            onClick={() => setActiveTab(tab)}
                                            className={`px-3 py-1 rounded-full text-[13px] transition-colors
                      ${activeTab === tab
                                                    ? 'bg-brand-yellow text-black'
                                                    : 'bg-white/5 text-white/50 hover:text-white'}`}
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
                                        className="flex justify-between items-center p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                                    >
                                        <span className="text-[14px]">{alarm.title}</span>
                                        <span className="text-[13px] text-white/50">{alarm.date}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 페이지네이션 */}
                    <div className="flex justify-end items-center gap-2 mt-8">
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            className="p-2 text-white/50 bg-black hover:text-white transition-colors"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        {[1, 2, 3, 4, 5].map((page) => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors
                ${currentPage === page
                                        ? 'bg-brand-yellow text-black'
                                        : 'bg-black text-white/50 hover:text-white'}`}
                            >
                                {page}
                            </button>
                        ))}
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(5, prev + 1))}
                            className="p-2 text-white/50 bg-black hover:text-white transition-colors"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* 오른쪽 여백 */}
                <div className="col-span-2" />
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

export default Alarm 