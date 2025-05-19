import api from '@/lib/api.ts'

export type UrCategory = {
    mainCategoryId: number
    name: string
    imageUrl: string
}

export type UrCourse = {
    courseId: number
    mainTitle: string
    subTitle: string
    thumbnail: string
    thumbnailTitle: string
    mainCategory: UrCategory
    tags: UrCourseTag[] // TODO: Temp because these don't exist yet
}

type CoursesResponse = {
    courses: UrCourse[]
}

export const fetchCourses = async () => {
    const response = await api.get<CoursesResponse>(`/api/courses`)
    return response.data.courses.map((c) => {
        const randomTags = generateRandomCourseTags()
        return { ...c, tags: randomTags }
    })
}

export const fetchRecommendedCourses = async () => {
    const response = await api.get<CoursesResponse>(`/api/courses/preference`)
    return response.data.courses.map((c) => {
        const randomTags = generateRandomCourseTags()
        return { ...c, tags: randomTags }
    })
}

export const fetchPopularCourses = async () => {
    const response = await api.get<CoursesResponse>(`/api/courses/popular`)
    return response.data.courses.map((c) => {
        const randomTags = generateRandomCourseTags()
        return { ...c, tags: randomTags }
    })
}

type CourseCategoriesResponse = {
    mainCategories: UrCategory[]
}

export const fetchCourseCategories = async () => {
    const response = await api.get<CourseCategoriesResponse>(
        '/api/categories/main'
    )
    return response.data.mainCategories
}

// TODO: Temp dev
type UrCourseTag = {
    color: string
    text: string
}
const generateRandomCourseTags = () => {
    const toReturn: UrCourseTag[] = []
    let rand = Math.random()
    if (rand <= 0.5) {
        toReturn.push({
            text: '베스트 콘텐츠',
            color: 'bg-ur-primary-1 text-ur-white'
        })
    }
    rand = Math.random()
    if (rand <= 0.5) {
        toReturn.push({
            text: '할인이벤트',
            color: 'bg-ur-red-scale-300 text-ur-white'
        })
    }
    rand = Math.random()
    if (rand <= 0.5) {
        toReturn.push({
            text: '얼리버드',
            color: 'bg-ur-orange-scale-500 text-ur-white'
        })
    }
    return toReturn
}
