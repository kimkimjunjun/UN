import { useQuery } from '@tanstack/react-query'
import { fetchCourseCategoryDetails } from '@/modules/Main/services/mainService.ts'

export const useCategoryDetailsPage = (categoryId?: string) => {
    const { data: categoryDetails, isLoading } = useQuery({
        queryKey: ['main', 'categoryDetails', categoryId],
        queryFn: () => fetchCourseCategoryDetails(Number(categoryId!)),
        enabled: !!categoryId && !isNaN(Number(categoryId))
    })

    return { categoryDetails, isLoading }
}
