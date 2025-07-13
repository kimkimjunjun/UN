import { UrText } from '@/components/unretired/UrText'
import { useMainHomePage } from '../pages/home/hooks/useMainHomePage'
import { UrCategory, UrSubCategory } from '@/modules/Main/services/mainService'
import { twMerge } from 'tailwind-merge'
import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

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
    const { categories } = useMainHomePage()
    const navigate = useNavigate()

    const handleClick = useCallback(
        (category: UrCategory) => {
            navigate(`/main/category/${category.mainCategoryId}`)
        },
        [navigate]
    )

    if (!categories) {
        return <>카테고리를 불러오지 못했습니다.</>
    }

    return (
        // 임시 스타일 추가: 배경색과 테두리로 메뉴 영역 시각화
        <div className="bg-ur-gray-scale-100 relative right-0 left-0 z-10 flex w-full justify-center shadow-[0px_4px_10px_rgba(0,0,0,0.05)]">
            <ul className="flex w-[1460px] flex-row justify-between p-[24px]">
                {categories.map((cat) => (
                    <li
                        key={cat.mainCategoryId}
                        className="relative flex flex-1 cursor-pointer flex-col items-center"
                        onClick={() => {
                            handleClick(cat)
                        }}
                    >
                        <div className="flex w-full items-center justify-center gap-2 font-medium text-black">
                            <div
                                className={twMerge(
                                    'bg-ur-gray-scale-900 h-[24px] w-[24px]'
                                )}
                                style={{
                                    WebkitMaskImage: `url(${cat.imageUrl})`,
                                    WebkitMaskRepeat: 'no-repeat',
                                    WebkitMaskSize: '100% 100%'
                                }}
                            />
                            <UrText
                                text={cat.name}
                                variant="title-xs"
                                className="text-ur-gray-scale-900"
                            />
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
