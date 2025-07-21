import api from '@/lib/api'
import { useEffect, useState } from 'react'
import { UrCategory } from '../../services/mainService'
import { UrText } from '@/components/unretired/UrText'
import { UrButton } from '@/components/unretired/UrButton'
import { twMerge } from 'tailwind-merge'
import { useBreakpoint } from '@/hooks/useBreakpoint'

type MainPreferencePanelProps = {
    handleNextClick: (selectedCategoryIds: number[]) => void
}

export const MainPreferencePanel = ({
    handleNextClick
}: MainPreferencePanelProps) => {
    const breakpoint = useBreakpoint()
    const [mainCategories, setMainCategories] = useState<UrCategory[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>([])

    const fetchMainCategories = async () => {
        try {
            setIsLoading(true)
            const response = await api.get('/api/categories/main')
            setMainCategories(response.data.mainCategories)
            setError(null)
        } catch (err) {
            setError('카테고리를 불러오는데 실패했습니다.')
            console.error('Failed to fetch main categories:', err)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchMainCategories()
    }, [])

    const handleCategoryClick = (categoryId: number) => {
        setSelectedCategoryIds((prevSelectedIds) => {
            if (prevSelectedIds.includes(categoryId)) {
                // Deselect
                return prevSelectedIds.filter((id) => id !== categoryId)
            } else {
                // Select, if less than 3 already selected
                if (prevSelectedIds.length < 3) {
                    return [...prevSelectedIds, categoryId]
                } else {
                    // Do nothing if 3 are already selected
                    return prevSelectedIds
                }
            }
        })
    }

    if (isLoading) {
        return <div>로딩 중...</div>
    }

    if (error) {
        return <div>{error}</div>
    }

    return (
        <div className="bg-ur-gray-scale-150 flex h-[740px] w-full max-w-[460px] flex-col gap-[24px] rounded-[12px] px-[32px] py-[24px]">
            <div className="flex h-[16px] w-full flex-row items-center justify-start">
                <div className="bg-ur-primary h-[4px] w-1/2 rounded-[10px]" />
            </div>
            <div className="flex flex-col">
                <UrText
                    text={'Un:Retired님의 관심사를\n알려주세요!'}
                    variant={breakpoint === 'mobile' ? 'title-s' : 'title-m'}
                    className={`text-ur-gray-scale-900 h-[72px] w-full whitespace-pre-line`}
                />
                <UrText
                    text={'최대 3개까지 선택 가능해요!'}
                    variant={'body-m'}
                    className={`text-ur-gray-scale-900 h-[21px] w-full`}
                />
            </div>

            <div className="flex-1">
                <div className="grid grid-cols-2 gap-x-[12px] gap-y-[16px]">
                    {mainCategories.map((category) => (
                        <UrButton
                            key={category.mainCategoryId}
                            text={category.name}
                            textVariant="title-xs"
                            className={twMerge(
                                'text-ur-gray-scale-100 h-[52px] rounded-[100px] px-[24px] py-[12px] focus:border-none',
                                selectedCategoryIds.includes(
                                    category.mainCategoryId
                                )
                                    ? 'bg-ur-primary'
                                    : 'bg-ur-gray-scale-500'
                            )}
                            onClick={() =>
                                handleCategoryClick(category.mainCategoryId)
                            }
                        />
                    ))}
                </div>
            </div>

            <UrButton
                text="다음"
                disabled={selectedCategoryIds.length === 0}
                onClick={() => handleNextClick(selectedCategoryIds)}
                className={twMerge(
                    'bg-ur-secondary disabled:text-ur-gray-scale-100 h-[50px] rounded-[12px] px-[32px] py-[12px]'
                )}
            />
        </div>
    )
}
