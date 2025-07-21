import { useEffect, useState } from 'react'
import { UrSubCategory } from '../../services/mainService'
import api from '@/lib/api'
import { UrText } from '@/components/unretired/UrText'
import { UrButton } from '@/components/unretired/UrButton'
import { twMerge } from 'tailwind-merge'
import { useBreakpoint } from '@/hooks/useBreakpoint'

type MainSubCategoryPanelProps = {
    selectedMainCategoryIds: number[]
    handleNextClick: (selectedSubCategoryIds: number[]) => void
}

export const MainSubCategoryPanel = ({
    selectedMainCategoryIds,
    handleNextClick
}: MainSubCategoryPanelProps) => {
    const breakpoint = useBreakpoint()
    const [subCategories, setSubCategories] = useState<UrSubCategory[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [selectedSubCategoryIds, setSelectedSubCategoryIds] = useState<
        number[]
    >([])

    const fetchSubCategories = async () => {
        try {
            setIsLoading(true)
            const response = await api.get('/api/categories/sub', {
                params: { mainCategoryIds: selectedMainCategoryIds },
                paramsSerializer: (params) => {
                    const ids = params.mainCategoryIds
                    if (!ids || !Array.isArray(ids)) {
                        return ''
                    }
                    return ids.map((id) => `mainCategoryIds=${id}`).join('&')
                }
            })
            setSubCategories(response.data.subCategories)
            setError(null)
        } catch (err) {
            setError('하위 카테고리를 불러오는데 실패했습니다.')
            console.error('Failed to fetch sub categories:', err)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        if (selectedMainCategoryIds && selectedMainCategoryIds.length > 0) {
            fetchSubCategories()
        }
    }, [selectedMainCategoryIds])

    const handleSubCategoryClick = (subCategoryId: number) => {
        setSelectedSubCategoryIds((prevSelectedIds) => {
            if (prevSelectedIds.includes(subCategoryId)) {
                return prevSelectedIds.filter((id) => id !== subCategoryId)
            } else {
                if (prevSelectedIds.length < 6) {
                    return [...prevSelectedIds, subCategoryId]
                } else {
                    return prevSelectedIds
                }
            }
        })
    }

    const handleNextButtonClick = () => {
        handleNextClick(selectedSubCategoryIds)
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
                {/* TODO: Adjust width based on actual step */}
                <div className="bg-ur-primary h-[4px] w-full rounded-[10px]" />
            </div>
            <div className="flex flex-col">
                <UrText
                    text={'이 중에 어떤 것이 알고싶나요?'}
                    variant={breakpoint === 'mobile' ? 'title-s' : 'title-m'}
                    className={`text-ur-gray-scale-900 h-[36px] w-full whitespace-pre-line`}
                />
                <UrText
                    text={'관심 있는 6개 항목을 선택해 주세요.'}
                    variant={'body-m'}
                    className={`text-ur-gray-scale-900 h-[21px] w-full`}
                />
            </div>

            <div className="flex-1 overflow-y-auto">
                <div className="flex flex-wrap gap-x-[12px] gap-y-[16px]">
                    {subCategories.map((subCategory) => (
                        <UrButton
                            key={subCategory.subCategoryId}
                            text={subCategory.name}
                            textVariant="title-xs"
                            className={twMerge(
                                'text-ur-gray-scale-100 h-[52px] rounded-[100px] px-[24px] py-[12px] focus:border-none',
                                selectedSubCategoryIds.includes(
                                    subCategory.subCategoryId
                                )
                                    ? 'bg-ur-primary'
                                    : 'bg-ur-gray-scale-500'
                            )}
                            onClick={() =>
                                handleSubCategoryClick(
                                    subCategory.subCategoryId
                                )
                            }
                        />
                    ))}
                </div>
            </div>

            <UrButton
                text="완료"
                disabled={selectedSubCategoryIds.length === 0}
                onClick={handleNextButtonClick}
                className={twMerge(
                    'bg-ur-secondary disabled:text-ur-gray-scale-100 h-[50px] rounded-[12px] px-[32px] py-[12px]'
                )}
            />
        </div>
    )
}
