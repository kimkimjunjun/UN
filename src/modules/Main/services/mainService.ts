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

type UrCreatorDescription = {
    title: string
    message: string
}

type UrCreator = {
    creatorId: number
    name: string
    job: string
    profileUrl: string
    descriptions: UrCreatorDescription[]
}

type UrUnit = {
    unitId: number
    title: string
    isPreview: boolean
    runningTime: number
}

type UrEpisode = {
    episodeId: number
    name: string
    sequence: number
    isPrologue: boolean
    units: UrUnit[]
}

export type UrCourseDetail = {
    courseId: number
    price: number
    mainTitle: string
    subTitle: string
    description: string
    courseImageUrl: string
    introductionImageUrls: string[]
    benefit: string
    reason: string
    creator: UrCreator
    likeCount: number
    isSubscribe: boolean
    isPurchased: boolean
    isLike: boolean
    isOnline: boolean
    mainCategory: UrCategory
    totalRunningTime: number
    totalEpisodeCount: number
    episodes: UrEpisode[]
    tags: UrCourseTag[]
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

export const fetchCourseDetail = async (courseId: number) => {
    // const response = await api.get<UrCourseDetail>(`/api/courses/${courseId}`)
    // return response.data

    const courseDetail: UrCourseDetail = {
        courseId: courseId,
        price: 9900,
        mainTitle: '강남 3구 영어유치원 설립자의 필살 전략',
        subTitle:
            '강남 • 서초 영어유치원 설립자, 원장이 전하는 35년 경력의 우리 아이 영어유치원 선택 필살 전략',
        description:
            '안녕하세요. 35년 이상의 유아교육 경력을 가진 전문가로 강남 서초 지역에서 13년간 영어 유치원을 운영하며 글로벌 교육 환경을 구축하고 놀이 교육을 통해 아이들이 행복하게 성장할 수 있도록 지원해왔습니다.  제 경험과 노하우를 바탕으로 교육의 질을 높이고 학부모님과 차세대 교육 전문가들에게 소중한 지식을 전수하겠습니다.',
        courseImageUrl: 'https://picsum.photos/466/360',
        introductionImageUrls: [
            'https://picsum.photos/466/360',
            'https://picsum.photos/466/360',
            'https://picsum.photos/466/360',
            'https://picsum.photos/466/360',
            'https://picsum.photos/466/360'
        ],
        tags: generateRandomCourseTags(),
        benefit: `
        영어유치원에 대한 정확한 개념, 교육 방식 장단점 이해\n
        우리 자녀의 성향, 학습 스타일에 따른 유치원 선택 기준 제공\n
        입학 전 준비 및 초기 적응 노하우 전략 습득\n
        지속적인 영어 학습, 가정 내 학습 전략 지원법 안내`,
        reason: '영어유치원의 개념과 역할을 이해하고, 자녀에게 맞는 유치원을 선택하는 방법을 배우도록 돕기 위해 기획되었습니다. 또한, 입학 전 준비와 초기 적응 전략을 제공하여 아이들이 새로운 환경에 안정적으로 적응하고 부모님도 효과적으로 지원할 수 있도록 돕는 것이 목표입니다.',
        creator: {
            creatorId: 1,
            name: '김태연',
            job: '유아교육 전문가',
            profileUrl: 'https://picsum.photos/466/360',
            descriptions: [
                {
                    title: '경력',
                    message: `
                    37년 유아교육 경력.\n
                    강남 서초 지역 14년간 영어유치원(원장) 설립 및 운영.\n
                    유아교육과 교수 & 강의 경력 10년.\n
                    유치원 교사양성 교육 및 연수강의.\n
                    놀이교육 및 부모교육 전문가`
                },
                {
                    title: '나의 자랑거리',
                    message: `
                    서울시 스승의 날 공로 표창.\n
                    서울시 교육청 지정 기본 생활습관 시범 공개 수업 발표.\n
                    서울시 교육청 지정 부모교육 시범 공개 수업 발표`
                }
            ]
        },
        likeCount: 33,
        isSubscribe: true,
        isPurchased: false,
        isLike: true,
        isOnline: true,
        mainCategory: {
            mainCategoryId: 5,
            name: '인사 · 교육',
            imageUrl: 'https://cdn.unretired.co.kr/img/MC5.svg'
        },
        totalRunningTime: 5400,
        totalEpisodeCount: 6,
        episodes: [
            {
                episodeId: 0,
                name: '프롤로그',
                sequence: 0,
                isPrologue: true,
                units: [
                    {
                        unitId: 1,
                        title: '"영어유치원 로드맵: 정의부터 선택·입학·적응까지"',
                        isPreview: true,
                        runningTime: 900
                    }
                ]
            },
            {
                episodeId: 1,
                name: '영어유치원 A to Z: 정의, 선택, 맞춤 교육',
                sequence: 1,
                isPrologue: false,
                units: [
                    {
                        unitId: 1,
                        title: '1. 영어유치원이란?',
                        isPreview: false,
                        runningTime: 900
                    },
                    {
                        unitId: 2,
                        title: '2. 영어유치원 선택 시 고려해야 할 요소',
                        isPreview: false,
                        runningTime: 900
                    },
                    {
                        unitId: 3,
                        title: '3. 우리 아이에게 적합한 영어유치원',
                        isPreview: false,
                        runningTime: 900
                    }
                ]
            },
            {
                episodeId: 2,
                name: '영어유치원 입학 준비와 적응 전략',
                sequence: 2,
                isPrologue: false,
                units: [
                    {
                        unitId: 1,
                        title: '1. 입학 전 준비 단계',
                        isPreview: false,
                        runningTime: 900
                    },
                    {
                        unitId: 2,
                        title: '2. 입학 초기 적응하기',
                        isPreview: false,
                        runningTime: 900
                    },
                    {
                        unitId: 3,
                        title: '3. 지속적인 성장과 학습 지원하기',
                        isPreview: false,
                        runningTime: 900
                    }
                ]
            }
        ]
    }

    const response = { data: { courseDetail } }

    return response.data.courseDetail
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
