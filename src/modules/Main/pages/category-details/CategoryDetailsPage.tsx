import { useParams } from 'react-router-dom'
import { UrLoadingSpinner } from '@/modules/Main/components/UrLoadingSpinner.tsx'
import { useCategoryDetailsPage } from '@/modules/Main/pages/category-details/hooks/useCategoryDetailsPage.ts'

export const CategoryDetailsPage = () => {
    const { categoryId } = useParams<{ categoryId: string }>()
    const { categoryDetails, isLoading } = useCategoryDetailsPage(categoryId)

    return (
        <div className={`flex w-full justify-center`}>
            {isLoading ? (
                <div
                    className={`flex h-full w-full flex-col items-center justify-center`}
                >
                    <UrLoadingSpinner />
                </div>
            ) : (
                <div
                    className={`text-ur-gray-scale-900 flex w-full max-w-[680px] flex-col gap-[24px] px-[16px] py-[40px]`}
                >
                    작업 중입니다
                </div>
            )}
        </div>
    )
}
