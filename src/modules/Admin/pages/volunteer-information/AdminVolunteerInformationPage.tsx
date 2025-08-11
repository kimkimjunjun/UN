import { UrAdminSideBar } from '@/components/unretired/UrAdminSideBar'
import { UrPagination } from '@/components/unretired/UrPagination'
import { UrText } from '@/components/unretired/UrText'
import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { UrTextField } from '@/components/unretired/UrTextField'
import UrIcon from '@/components/unretired/UrIcon'
import useClickOutside from '../../hooks/useClickOutside'
import useGetVolunteerList from '../../services/useGetVolunteerList'
import useGetVolunteerSearch from '../../services/useGetVolunteerSearch'
import useSearch from '../../hooks/useSearch'
import UrSearchHistoryList from '../../components/UrSearchHistoryList'
import { dateFormat } from '../../hooks/useDateFormat'

/** 관리자 센터의 지원자 정보 열람 page */
const AdminVolunteerInformationPage = () => {
    const [query] = useSearchParams()

    const [currentTab, setCurrentTab] = useState('강사 지원자')
    const menuTabArray = ['강사 지원자', '강연 지원자', '강의 지원자'] as const
    const handleTabChange = (tab: string) => {
        setCurrentTab(tab)
        setCurrentPage(1) // 탭 변경 시 페이지를 1로 초기화
        setSearchQuery('') // 탭 변경 시 검색어 초기화
    }

    const [currentPage, setCurrentPage] = useState(() => {
        const pageNum = query.get('page') || '1'
        return parseInt(pageNum)
    })

    const {
        text,
        setText,
        searchQuery,
        setSearchQuery,
        isFocused,
        setIsFocused,
        onKeyDown
    } = useSearch({
        setCurrentPage,
        setCurrentTab
    })

    const { data: searchResult, refetch: SearchReFetch } =
        useGetVolunteerSearch({
            page: currentPage - 1,
            size: 8,
            sort: '',
            name: searchQuery,
            enabled: false
        })

    useEffect(() => {
        if (searchQuery) {
            SearchReFetch()
        }
    }, [searchQuery, SearchReFetch])

    const courseType =
        currentTab === '강사 지원자'
            ? ''
            : currentTab === '강의 지원자'
              ? 'LECTURE'
              : 'SPEECH'
    // 카테고리에 따른 지원자 목록 조회
    const { data: volunteerList } = useGetVolunteerList({
        page: currentPage - 1,
        size: 8,
        sort: '',
        courseType: courseType
    })

    // 외부 클릭 시 검색창 포커스 해제
    const searchSectionRef = useRef<HTMLDivElement>(null)
    useClickOutside(searchSectionRef, () => {
        setIsFocused(false)
    })

    const dataList = searchQuery
        ? searchResult?.content
        : volunteerList?.content

    const totalPages =
        (searchQuery
            ? searchResult?.page.totalPages
            : volunteerList?.page.totalPages) || 1

    return (
        <div className="flex w-full flex-row">
            <UrAdminSideBar />

            <div className="flex flex-1 flex-col overflow-x-auto px-[110px] py-6">
                <div className="min-w-fit">
                    <div className="flex flex-col gap-3">
                        <div
                            className={`flex flex-wrap justify-between`}
                            ref={searchSectionRef}
                        >
                            <UrText text="지원자 정보 열람" variant="title-l" />

                            {/* 검색창 */}
                            <div className={'relative w-[480px] max-w-[480px]'}>
                                <UrTextField
                                    placeholder={'검색어를 입력해주세요.'}
                                    placeholderStyle="text-ur-grey-2"
                                    value={text}
                                    type="text"
                                    onKeyDown={onKeyDown}
                                    onFocus={() => setIsFocused(true)}
                                    onChange={(value) => setText(value)}
                                    trailing={
                                        <UrIcon
                                            name={'search_icon'}
                                            color="#AAAAAA"
                                            forceReact={true}
                                        />
                                    }
                                    className={'w-full'}
                                />

                                {/* 검색어 히스토리 리스트 */}
                                {isFocused && (
                                    <UrSearchHistoryList
                                        setSearchQuery={setSearchQuery}
                                        setText={setText}
                                        setIsFocused={setIsFocused}
                                    />
                                )}
                            </div>
                        </div>

                        {/* 지원자 카테고리 선택 Tab */}
                        <div className="border-ur-gray-scale-300 mb-10 flex border-b-2">
                            {menuTabArray.map((tab) => (
                                <div
                                    key={tab}
                                    className={`-m-[1.5px] flex h-12 w-[125px] items-center justify-center ${currentTab === tab ? 'border-ur-primary border-b-2' : ''}`}
                                    onClick={() => handleTabChange(tab)}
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

                    {/* 지원자 정보 테이블 */}
                    <div className="inline-block min-w-full">
                        <div className="border-ur-gray-scale-500 mb-10 inline-block min-w-full rounded-sm border">
                            {/* 헤더 */}
                            <div className="bg-ur-gray-scale-200 border-ur-gray-scale-500 flex h-[56px] rounded-tl-sm rounded-tr-sm border-b">
                                <div className="flex min-w-[200px] flex-1 items-center truncate px-4">
                                    <UrText text="지원자" variant="title-xs" />
                                </div>
                                <div className="border-ur-gray-scale-300 flex min-w-[200px] items-center border-r border-l px-4">
                                    <UrText
                                        text="지원 상태"
                                        variant="title-xs"
                                    />
                                </div>
                                <div className="flex min-w-[200px] items-center px-4">
                                    <UrText
                                        text="지원 일시"
                                        variant="title-xs"
                                    />
                                </div>
                            </div>

                            {/* 지원자 정보 행 */}
                            {dataList?.map((instructor, index) => (
                                <div
                                    key={index}
                                    className="border-ur-gray-scale-300 flex h-[56px] border-b"
                                >
                                    {/* 지원자 이름 */}
                                    <div className="text-ur-gray-scale-900 flex min-w-[200px] flex-1 items-center px-4">
                                        <Link
                                            to={`/admin/volunteer-instructor-detail/${instructor.creatorId}`}
                                        >
                                            <UrText
                                                text={
                                                    currentTab === '강사 지원자'
                                                        ? `${instructor.name} 강사 지원서 열람`
                                                        : currentTab ===
                                                            `강연 지원자`
                                                          ? `${instructor.name} 강연 지원서 열람`
                                                          : `${instructor.name} 강의 지원서 열람`
                                                }
                                                variant="title-xs"
                                                className="cursor-pointer"
                                            />
                                        </Link>
                                    </div>

                                    {/* 지원 상태 */}
                                    <div className="text-ur-gray-scale-900 border-ur-gray-scale-300 flex min-w-[200px] items-center border-r border-l px-4">
                                        <UrText
                                            text={
                                                instructor.status === 'GRANTED'
                                                    ? '합격'
                                                    : instructor.status ===
                                                        'REJECTED'
                                                      ? '불합격'
                                                      : '미검토'
                                            }
                                            variant="body-l"
                                        />
                                    </div>

                                    {/* 지원 일시 */}
                                    <div className="text-ur-gray-scale-900 flex min-w-[200px] items-center px-4">
                                        <UrText
                                            text={dateFormat({
                                                date: instructor.createdAt,
                                                dateFormat: 'yy . MM . dd HH:mm'
                                            })}
                                            variant="body-l"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* 페이지네이션 */}
                        <UrPagination
                            setCurrentPage={setCurrentPage}
                            currentPage={currentPage}
                            TOTAL_PAGES={totalPages}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminVolunteerInformationPage
