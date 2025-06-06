import React, { useEffect, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
    fetchCourseCategories,
    fetchCourseSubCategories,
    UrCategory as MainCategoryFromApi
} from '@/modules/Main/services/mainService'
import { useMainHomePage } from '../pages/home/hooks/useMainHomePage'

// 하위 카테고리 데이터 타입 (mainCategoryId 포함 필요)
type SubCategory = {
    subCategoryId: number
    name: string
    mainCategoryId: number
}

// 카테고리 메뉴 데이터 타입
type CategoryMenuItem = {
    mainCategoryId: number
    name: string
    imageUrl: string
    subCategories: SubCategory[]
}

export const UrCategoryMenuBar = () => {
    const { categories: mainCategories, useSubCategories } = useMainHomePage()
    const [categories, setCategories] = useState<CategoryMenuItem[]>([])
    const [hoveredId, setHoveredId] = useState<number | null>(null)
    const { data: allSubCategories } = useSubCategories(
        mainCategories?.map((cat) => cat.mainCategoryId) || [
            0, 1, 2, 3, 4, 5, 6, 7
        ]
    )
    // 3. 상위/하위 카테고리 매칭해서 state에 저장
    useEffect(() => {
        if (mainCategories && allSubCategories) {
        }
    }, [mainCategories, allSubCategories])

    const handleSubCategoryClick = (
        mainCategoryId: number,
        subCategory: SubCategory
    ) => {
        console.log(
            `Clicked: mainCategoryId=${mainCategoryId}, subCategory=`,
            subCategory
        )
        // TODO: 라우팅 등 원하는 동작 추가
    }

    return (
        <nav className="relative z-10 flex w-full justify-center border-b border-gray-200 bg-white">
            <ul className="flex gap-12 py-4">
                {categories.map((cat /* cat은 CategoryMenuItem 타입 */) => (
                    <li
                        key={cat.mainCategoryId}
                        className="relative flex flex-col items-center"
                        onMouseEnter={() => setHoveredId(cat.mainCategoryId)}
                        onMouseLeave={() => setHoveredId(null)}
                    >
                        <button className="flex items-center gap-2 font-medium text-black">
                            {/* <img src={cat.imageUrl} alt={cat.name} className="w-5 h-5" /> */}{' '}
                            {/* 이미지 아이콘 필요시 주석 해제 */}
                            {cat.name}
                        </button>
                        {hoveredId === cat.mainCategoryId && (
                            <div
                                className="absolute top-full left-1/2 z-20 mt-2 w-40 -translate-x-1/2 rounded-md border bg-white shadow-lg"
                                onMouseEnter={() =>
                                    setHoveredId(cat.mainCategoryId)
                                }
                                onMouseLeave={() => setHoveredId(null)}
                            >
                                <ul>
                                    {/* 서브 카테고리는 이미 로드되어 있으므로 로딩 스피너 필요 없음 */}
                                    {cat.subCategories.length === 0 && (
                                        <li className="px-4 py-2 text-center text-gray-400">
                                            하위 카테고리 없음
                                        </li>
                                    )}
                                    {cat.subCategories.map(
                                        (sub /* sub는 SubCategory 타입 */) => (
                                            <li
                                                key={sub.subCategoryId}
                                                className="cursor-pointer px-4 py-2 text-center hover:bg-gray-100"
                                                onClick={() =>
                                                    handleSubCategoryClick(
                                                        cat.mainCategoryId,
                                                        sub
                                                    )
                                                }
                                            >
                                                {sub.name}
                                            </li>
                                        )
                                    )}
                                </ul>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </nav>
    )
}
