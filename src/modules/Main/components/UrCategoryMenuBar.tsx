import React, { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchCourseSubCategories } from '@/modules/Main/services/mainService'
import { useMainHomePage } from '../pages/home/hooks/useMainHomePage'
import {
    UrSubCategory,
    UrCategory as MainCategoryFromApi
} from '@/modules/Main/services/mainService'

// 하위 카테고리 데이터 타입 (mainCategoryId 포함 필요)
type SubCategory = UrSubCategory & { mainCategoryId: number }

// 카테고리 메뉴 데이터 타입
type CategoryMenuItem = {
    mainCategoryId: number
    name: string
    imageUrl: string
    subCategories: SubCategory[]
}

export const UrCategoryMenuBar = () => {
    // useMainHomePage 훅에서 카테고리 데이터 가져오기
    const { categories: mainCategories } = useMainHomePage()
    // 현재 마우스 오버된 메인 카테고리 ID state
    const [hoveredId, setHoveredId] = useState<number | null>(null)
    // 카테고리 메뉴에 표시될 데이터 state (하위 카테고리 포함)
    const [categories, setCategories] = useState<CategoryMenuItem[]>([])

    // 모든 하위 카테고리 데이터 가져오기
    const mainCategoryIds =
        mainCategories?.map((cat) => cat.mainCategoryId) || []
    const { data: allSubCategories, isLoading: isSubCategoriesLoading } =
        useQuery({
            queryKey: ['subCategories', mainCategoryIds],
            queryFn: () => fetchCourseSubCategories(mainCategoryIds),
            enabled: mainCategoryIds.length > 0
        })

    // mainCategories와 allSubCategories가 로드되면 categories state 업데이트
    useEffect(() => {
        if (mainCategories && Array.isArray(allSubCategories)) {
            const menuItems: CategoryMenuItem[] = mainCategories.map(
                (mainCat: MainCategoryFromApi) => ({
                    mainCategoryId: mainCat.mainCategoryId,
                    name: mainCat.name,
                    imageUrl: mainCat.imageUrl,
                    subCategories: allSubCategories.filter(
                        (subCat: UrSubCategory) =>
                            subCat.mainCategoryId === mainCat.mainCategoryId
                    ) as SubCategory[]
                })
            )
            setCategories(menuItems)
        } else {
            setCategories([])
        }
    }, [mainCategories, allSubCategories])

    // 하위 카테고리 클릭 핸들러
    const handleSubCategoryClick = (subCategory: SubCategory) => {
        console.log('Clicked SubCategory:', subCategory)
        // TODO: 하위 카테고리 클릭 시 원하는 라우팅 또는 동작 추가
        // 예: navigate(`/main/courses?subCategoryId=${subCategory.subCategoryId}`);
    }

    // 로딩 상태 처리
    if (isSubCategoriesLoading) {
        return <div>로딩 중...</div>
    }

    // categories 상태가 비어 있으면 메뉴를 렌더링하지 않음
    if (categories.length === 0) {
        return null
    }

    return (
        // 임시 스타일 추가: 배경색과 테두리로 메뉴 영역 시각화
        <div className="bg-ur-gray-scale-100 relative right-0 left-0 z-10 flex w-screen justify-center p-4">
            <ul className="flex gap-12 py-4">
                {categories.map((cat) => (
                    <li
                        key={cat.mainCategoryId}
                        className="relative flex flex-col items-center"
                        onMouseEnter={() => setHoveredId(cat.mainCategoryId)}
                        onMouseLeave={() => setHoveredId(null)}
                    >
                        <button className="flex items-center gap-2 font-medium text-black">
                            {/* <img src={cat.imageUrl} alt={cat.name} className="w-5 h-5" /> */}
                            {cat.name}
                        </button>
                        {hoveredId === cat.mainCategoryId &&
                            cat.subCategories.length > 0 && (
                                <div
                                    className="absolute top-full left-1/2 z-20 mt-2 w-40 -translate-x-1/2 rounded-md border border-gray-200 bg-white p-2 shadow-lg"
                                    onMouseEnter={() =>
                                        setHoveredId(cat.mainCategoryId)
                                    }
                                    onMouseLeave={() => setHoveredId(null)}
                                >
                                    <ul>
                                        {cat.subCategories.map((sub) => (
                                            <li
                                                key={sub.subCategoryId}
                                                className="cursor-pointer px-4 py-2 text-center hover:bg-gray-100"
                                                onClick={() =>
                                                    handleSubCategoryClick(sub)
                                                }
                                            >
                                                {sub.name}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                    </li>
                ))}
            </ul>
        </div>
    )
}
