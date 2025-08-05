import { UrAdminSideBar } from '@/components/unretired/UrAdminSideBar'
import { UrPagination } from '@/components/unretired/UrPagination'
import { UrText } from '@/components/unretired/UrText'
import React, { useState } from 'react'

const AdminApplicantInformationPage = () => {
    const [currentTab, setCurrentTab] = useState('강사 지원자')
    const menuTabArray = ['강사 지원자', '강연 지원자', '강의 지원자']
    return (
        <div className="flex w-full flex-row">
            <UrAdminSideBar />

            <div className="flex w-full flex-1 flex-col overflow-x-hidden px-10 pt-6">
                <div className="flex flex-col gap-3">
                    <UrText text="지원자 정보 열람" variant="title-l" />

                    <div className="border-ur-gray-scale-300 mb-10 flex border-b-2">
                        {menuTabArray.map((tab) => (
                            <div
                                key={tab}
                                className={`-m-[1.5px] flex h-12 w-[125px] items-center justify-center ${currentTab === tab ? 'border-ur-primary border-b-2' : ''}`}
                            >
                                <UrText
                                    text={tab}
                                    variant="title-xs"
                                    className={`hover:text-ur-primary-1 cursor-pointer ${currentTab === tab ? 'text-ur-gray-scale-900' : 'text-ur-gray-scale-500'}`}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <div className="border-ur-gray-scale-500 mb-10 inline-block rounded-sm border">
                        {/* 헤더 */}
                        <div className="border-ur-gray-scale-500 flex h-[56px] rounded-tl-sm rounded-tr-sm border-b">
                            <div className="flex min-w-[200px] flex-1 items-center truncate px-4">
                                <UrText text="지원자" variant="title-xs" />
                            </div>
                            <div className="border-ur-gray-scale-300 flex min-w-[200px] items-center border-r border-l px-4">
                                <UrText text="지원 상태" variant="title-xs" />
                            </div>
                            <div className="flex min-w-[200px] items-center px-4">
                                <UrText text="지원 일시" variant="title-xs" />
                            </div>
                        </div>

                        {/* 행 1 */}
                        <div className="border-ur-gray-scale-300 flex h-[56px] border-b">
                            <div className="text-ur-gray-scale-900 flex min-w-[200px] flex-1 items-center px-4">
                                <UrText text="김태욱" variant="title-xs" />
                            </div>
                            <div className="text-ur-gray-scale-900 border-ur-gray-scale-300 flex min-w-[200px] items-center border-r border-l px-4">
                                <UrText text="미검토" variant="body-l" />
                            </div>
                            <div className="text-ur-gray-scale-900 flex min-w-[200px] items-center px-4">
                                <UrText
                                    text="25.03.28 17:30"
                                    variant="body-l"
                                />
                            </div>
                        </div>

                        {/* 행 2 */}
                        <div className="border-ur-gray-scale-300 flex h-[56px] border-b">
                            <div className="text-ur-gray-scale-900 flex min-w-[200px] flex-1 items-center px-4">
                                <UrText text="김태욱" variant="body-l" />
                            </div>
                            <div className="text-ur-gray-scale-900 border-ur-gray-scale-300 flex min-w-[200px] items-center border-r border-l px-4">
                                <UrText text="미검토" variant="body-l" />
                            </div>
                            <div className="text-ur-gray-scale-900 flex min-w-[200px] items-center px-4">
                                <UrText
                                    text="25.03.28 17:30"
                                    variant="body-l"
                                />
                            </div>
                        </div>
                    </div>

                    {/* 페이지네이션 */}
                    <UrPagination />
                </div>
            </div>
        </div>
    )
}

export default AdminApplicantInformationPage
