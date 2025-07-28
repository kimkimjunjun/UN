import { useQueries, useQuery } from '@tanstack/react-query'
import {
    fetchCourseBadges,
    fetchCourseCategories,
    fetchCourses,
    fetchCourseSubCategories,
    fetchPreviewUsage,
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

    const { data: previewUsage } = useQuery({
        queryKey: ['urMain', 'home', 'previewUsage'],
        queryFn: fetchPreviewUsage
    })

    // 코스 별 뱃지 데이터
    const badgeQueries = useQueries({
        queries: (courses ?? []).map((course) => ({
            queryKey: ['urMain', 'home', 'badges', course.courseId],
            queryFn: () => fetchCourseBadges(course.courseId)
        }))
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

    const coursesWithBadges = badgeQueries.every((q) => q.status === 'success')
        ? (courses ?? []).map((course, idx) => {
              const badgeData = badgeQueries[idx].data
              return {
                  ...course,
                  badges: badgeData?.courseBadges ?? [],
                  popular: badgeData?.popular ?? false
              }
          })
        : []

    const popularCourses = coursesWithBadges.filter((course) => course.popular)

    return {
        courses,
        recommendedCourses,
        popularCourses,
        categories,
        useSubCategories,
        coursesWithBadges,
        previewUsage
    }
}
