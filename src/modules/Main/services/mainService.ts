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
    tags?: UrCourseTag[] // TODO: Temp because these don't exist yet
    badges?: UrCourseBadge[]
    popular?: boolean
}

type CoursesResponse = {
    courses: UrCourse[]
}

export type CoursesBadgeResponse = {
    courseId: number
    popular: boolean
    courseBadges: UrCourseBadge[]
}

export type UrCourseBadge = {
    badgeId: number
    name: string
    color: string
    type: string
    discountRate: number
    startDate: Date
    endDate: Date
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

export type UrEpisode = {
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
    finalPrice: number
    discountRateAmount: number
    code?: number
}

export type UrStorageCourseUnit = {
    id: number
    isCompleted: boolean
    isPreview: boolean
    name: string
    progressRatio: number
    sequence: number
}
export type UrStorageCourseEpisode = {
    id: number
    isPrologue: boolean
    name: string
    sequence: number
    units: UrStorageCourseUnit[]
}
export type UrStorageCourseDetail = {
    id: number
    name: string
    creatorId: number
    creatorProfileImage: string
    episodes: UrStorageCourseEpisode[]
    thumbnail: string
}

export type UrSubCategory = {
    subCategoryId: number
    name: string
    mainCategoryId: number // 매칭을 위해 이 필드가 필요합니다.
}

// 비디오 응답 데이터 타입 정의 (signed cookie 정보 포함)
// HLSPlayer에 맞는 쿠키 구조
export type HLSSignedCookies = {
    'CloudFront-Policy': string
    'CloudFront-Signature': string
    'CloudFront-Key-Pair-Id': string
}

export type HLSVideoData = {
    unitId: number
    unitName: string
    vodUrl: string
}
// 가공된 최종 반환 타입
export type CourseUnitVideoData = {
    data: HLSVideoData
    cloudFrontCookies?: HLSSignedCookies
}

// CourseCategoryDisplay
export type UrCourseCategoryDisplay = {
    id: number
    name: string
}

// SimpleUnit
export type UrCourseUnit = {
    unitId: number
    title: string
    isPreview: boolean
    runningTime: number
}

// SimplePaidCourse
export type UrPaidCourse = {
    courseId: number
    mainTitle: string
    subTitle: string
    thumbnailUrl: string
    category: UrCourseCategoryDisplay
    currentWatchingUnit: UrCourseUnit | null
    isPinned: boolean
    createdAt: Date
    expiredAt: Date
    isExpired: boolean
}

export type UrProfileImage = {
    imageId: string
    extension: string
}

export type MyProfile = {
    memberId: number
    nickname: string
    email: string
    profileImageUrl: string
    isRegisteredPreference: boolean
}

// SimpleCourseLike
export type UrLikedCourse = Omit<UrPaidCourse, 'currentWatchingUnit'>

export const fetchPaidCourses = async () => {
    const response = await api.get<{ courses: UrPaidCourse[] }>(
        `/api/paid-courses`
    )
    // console.log('fetchPaidCourses', response.data.courses)
    return response.data.courses
}

export const fetchPaidCoursesAll = async () => {
    const response = await api.get<{ courses: UrPaidCourse[] }>(
        `/api/paid-courses/all`
    )
    // console.log('fetchPaidCoursesAll', response.data.courses)
    return response.data.courses
}

export const fetchLikedCourses = async () => {
    const response = await api.get<{ courses: UrLikedCourse[] }>(
        `/api/course-likes`
    )
    // console.log('course-likes', response.data.courses)
    return response.data.courses
}

export const pinPaidCourse = async (courseId: number) => {
    await api.patch('/api/paid-courses/pin', null, {
        params: { courseId }
    })
}

export const unpinPaidCourse = async (courseId: number) => {
    await api.patch('/api/paid-courses/unpin', null, {
        params: { courseId }
    })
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

export const fetchCourseBadges = async (courseId: number) => {
    const response = await api.get<CoursesBadgeResponse>(
        `/api/courses/${courseId}/badges`
    )
    return response.data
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

export const fetchCourseCategoryDetails = async (categoryId: number) => {
    const response = await api.get<{ courses: UrCourse[] }>(`/api/courses`, {
        params: { categoryId }
    })
    return response.data.courses
}

export const fetchCourseSubCategories = async (
    mainCategoryIds: number[]
): Promise<UrSubCategory[]> => {
    const response = await api.get('/api/categories/sub', {
        params: { mainCategoryIds },
        paramsSerializer: (params) => {
            const ids = params.mainCategoryIds
            if (!ids || !Array.isArray(ids)) {
                return ''
            }
            return ids.map((id) => `mainCategoryIds=${id}`).join('&')
        }
    })
    return response.data.subCategories as UrSubCategory[]
}

export const fetchCourseDetail = async (courseId: number) => {
    const response = await api.get<UrCourseDetail>(`/api/courses/${courseId}`)
    return response.data
}

export const fetchStorageCourseDetail = async (courseId: number) => {
    const response = await api.get<UrStorageCourseDetail>(
        `/api/lecture-storage/detail/course/${courseId}`
    )
    // console.log('STORAGE COURSE DETAIL', response.data)
    return response.data
}

export const subscribeCreator = async (creatorId: number) => {
    const response = await api.post(`/api/subscription/${creatorId}`)
    return response.data
}

export const unsubscribeCreator = async (creatorId: number) => {
    const response = await api.delete(`/api/subscription/${creatorId}`)
    return response.data
}

export const postLikeCourse = async (courseId: number) => {
    const response = await api.post(`/api/courses/like/${courseId}`)
    return response.data
}

export const postUnlikeCourse = async (courseId: number) => {
    const response = await api.delete(`/api/courses/like/${courseId}`)
    // console.log('postUnlikeCourse response', response)
    return response.data
}

export const getMyProfileInfo = async (): Promise<MyProfile> => {
    const response = await api.get(`/api/members/me`)
    return response.data
}

export const logout = async () => {
    const response = await api.delete(`/api/auth/logout`)
    return response.data
}

export const deleteAccount = async (reason: string, detail: string) => {
    const response = await api.delete(`/api/auth/v2`, {
        data: { reason, detail }
    })
    return response.data
}

export const modifyNickname = async (nickname: string) => {
    const response = await api.put(`/api/members/nickname`, { nickname })
    return response.data
}

export const modifyProfile = async ({ imageId, extension }: UrProfileImage) => {
    const response = await api.put(`/api/members/profile`, {
        image: {
            imageId,
            extension
        }
    })
    return response.data
}

// 백엔드 Request 값 불분명, 필요 시 사용 개발 완료 시 삭제합니다
export const uploadProfileImage = async (
    file: File
): Promise<UrProfileImage> => {
    const formData = new FormData()
    formData.append('file', file)

    const response = await api.post('/api/resources/image', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        },
        withCredentials: true
    })

    return response.data
}

// export const uploadProfileImage = async (
//     file: File
// ): Promise<{ imageId: string; extension: string }> => {
//     const base64 = await fileToBase64(file)

//     const response = await api.post('/api/resources/image', {
//         image: base64
//     })

//     return response.data
// }
// 디버깅 용, 개발 완료 후 삭제합니다
// const fileToBase64 = (file: File): Promise<string> =>
//     new Promise((resolve, reject) => {
//         const reader = new FileReader()
//         reader.readAsDataURL(file)
//         reader.onload = () => {
//             const base64 = reader.result as string
//             console.log('✅ Base64 URL:', base64)
//             resolve(base64)
//         }
//         reader.onerror = reject
//     })

export const registerPreferCategories = async (subCategoryIds: number[]) => {
    const response = await api.post(`/api/members/preference`, {
        subCategories: subCategoryIds
    })
    return response.data
}

export const getCourseUnitVideo = async (
    unitId: number
): Promise<CourseUnitVideoData> => {
    const response = await api.get(`/api/units/${unitId}`, {
        withCredentials: true
    })

    const data = response.data
    const cloudFrontCookies = data.signedCookie
        ? {
              'CloudFront-Policy': data.signedCookie.policy,
              'CloudFront-Signature': data.signedCookie.signature,
              'CloudFront-Key-Pair-Id': data.signedCookie.keyPairId
          }
        : undefined

    return { data, cloudFrontCookies }
}

export const postWatchUnit = async ({
    unitId,
    currentTime,
    prevRequestTime
}: {
    unitId: number
    currentTime: number
    prevRequestTime: number | null
}): Promise<UnitWatchResponse> => {
    const response = await api.post(
        `/api/units/watch`,
        {
            unitId,
            currentTime,
            prevRequestTime
        },
        {
            withCredentials: true
        }
    )
    return response.data
}

export const postWatchComplete = async (
    unitId: number
): Promise<WatchCompleteResponse> => {
    const response = await api.post(
        `/api/units/complete`,
        { unitId },
        {
            withCredentials: true
        }
    )
    return response.data
}

export const getPreviewStatus = async () => {
    const response = await api.get(`/api/coupons/unit/preview/status`)
    return response.data
}

export const postPreviewUse = async (unitId: number) => {
    const response = await api.post(`/api/coupons/unit/preview/${unitId}/use`, {
        unitId
    })
    return response.data
}

export type UnitWatchResponse = {
    unitId: number
    now: number
    prevProgessRatio: number
    progressRatio: number
    isCompleted: boolean
    isCompletedFirst: boolean
}

export type WatchCompleteResponse = {
    unitId: number
    now: number
    isCompletedFirst: number
}

export type UrOrder = {
    courseId: number
    couponCode?: string | null
}

export type OrderResponse = {
    orderId: string
}

export const orderCourse = async (
    orders: UrOrder[]
): Promise<OrderResponse> => {
    const response = await api.post<OrderResponse>(`/api/orders`, {
        orders
    })
    return response.data
}

export const getOrderDetail = async (orderId: string) => {
    const response = await api.get(`/api/orders/${orderId}`)
    return response.data
}

export const cancelOrder = async (paymentProvider: string, orderId: string) => {
    const response = await api.post(`/api/orders/cancel`, {
        paymentProvider,
        orderId
    })
    return response.data
}

export const verifyPayment = async (orderId: string, amount: number) => {
    const response = await api.post(`/api/payments/verify`, { orderId, amount })
    return response.data
}

export const successPayment = async (
    orderId: string,
    paymentKey: string,
    amount: number
) => {
    const response = await api.get(`/api/payments/success`, {
        params: {
            orderId,
            paymentKey,
            amount
        }
    })
    return response.data
}

export const preparePayment = async (orderId: string) => {
    const response = await api.post(`/api/payments/prepare`, { orderId })
    return response.data
}

export const failPayment = async (
    orderId: number,
    code: string,
    message: string
) => {
    const response = await api.post(
        `/api/payments/fail?code=${code}&message=${message}&orderId=${orderId}`
    )
    return response.data
}

export const confirmPayment = async (
    orderId: string,
    amount: number,
    paymentKey: string
) => {
    const response = await api.post(`/api/payments/confirm`, {
        orderId,
        amount,
        paymentKey
    })
    return response.data
}

export const cancelPayment = async (
    orderId: number,
    paymentKey: string,
    cancelReason: string
) => {
    const response = await api.post(`/api/payments/cancel`, {
        orderId,
        paymentKey,
        cancelReason
    })
    return response.data
}

export type PaymentHistoryEntity = {
    paymentId: number
    orderName: string
    amount: number
    isRefunded: boolean
    paymentStatus: string
    refundStatus: string
    approvedAt: string
}

type PaymentHistoryResponse = {
    totalPages: number
    totalElements: number
    first: boolean
    last: boolean
    pageable: {
        paged: boolean
        pageNumber: number
        pageSize: number
        offset: number
        sort: {
            sorted: boolean
            empty: boolean
            unsorted: boolean
        }
        unpaged: boolean
    }
    size: number
    content: PaymentHistoryEntity[]
    number: number
    sort: {
        sorted: boolean
        empty: boolean
        unsorted: boolean
    }
    numberOfElements: number
    empty: boolean
}

export const fetchPaymentHistory = async () => {
    const response = await api.get<PaymentHistoryResponse>(`/api/payments`)
    const toReturn: PaymentHistoryEntity[] = []
    response.data.content.forEach((item) => {
        if (!item.paymentId || !item.orderName || !item.amount) {
            console.warn('Found invalid payment history entity', item)
            return
        }
        toReturn.push(item)
    })
    return toReturn
}

export type RefundAvailableStatus = {
    isProgressRateUnderRefundLimit: boolean
    isWithinRefundPeriod: boolean
    isRefundable: boolean
}
export const fetchRefundAvailable = async (paymentId: number) => {
    const response = await api.get<RefundAvailableStatus>(
        `/api/refunds/${paymentId}`
    )
    return response.data
    // return {
    //     isWithinRefundPeriod: true,
    //     isProgressRateUnderRefundLimit: true,
    //     isRefundable: true
    // }
}

type PostRequestRefundArgs = {
    paymentId: number
    reason: string
}
export const postRequestRefund = async ({
    paymentId,
    reason
}: PostRequestRefundArgs) => {
    const response = await api.post('/api/refunds', {
        paymentId: paymentId,
        refundReason: reason
    })
    return response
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
