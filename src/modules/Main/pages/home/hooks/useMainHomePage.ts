import { useQuery } from '@tanstack/react-query'
import {
    fetchCourseCategories,
    fetchCourses,
    fetchCourseSubCategories,
    fetchPopularCourses,
    fetchRecommendedCourses
} from '@/modules/Main/services/mainService.ts'

export const useMainHomePage = () => {
    const { data: courses } = useQuery({
        queryKey: ['urMain', 'home', 'courses'],
        queryFn: fetchCourses
    })
    const { data: recommendedCourses } = useQuery({
        queryKey: ['urMain', 'home', 'recommendedCourses'],
        queryFn: fetchRecommendedCourses
    })
    const { data: popularCourses } = useQuery({
        queryKey: ['urMain', 'home', 'popularCourses'],
        queryFn: fetchPopularCourses
    })
    const { data: categories } = useQuery({
        queryKey: ['urMain', 'home', 'categories'],
        queryFn: fetchCourseCategories
    })
    const useSubCategories = (mainCategoryIds: number[]) => {
        return useQuery({
            queryKey: ['urMain', 'home', 'subCategories', mainCategoryIds],
            queryFn: () => fetchCourseSubCategories(mainCategoryIds),
            enabled: !!mainCategoryIds && mainCategoryIds.length > 0
        })
    }
    return {
        courses,
        recommendedCourses,
        popularCourses,
        categories,
        useSubCategories
    }
}
