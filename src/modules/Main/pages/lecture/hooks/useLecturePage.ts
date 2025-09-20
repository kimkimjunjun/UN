import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import {
    fetchCourseDetail,
    subscribeCreator,
    unsubscribeCreator,
    postLikeCourse,
    postUnlikeCourse,
    getCourseUnitVideo,
    verifyPayment,
    successPayment,
    preparePayment,
    failPayment,
    confirmPayment,
    cancelPayment,
    UrOrder,
    orderCourse,
    cancelOrder,
    OrderResponse,
    postWatchUnit,
    UnitWatchResponse,
    postWatchComplete,
    WatchCompleteResponse,
    getPreviewStatus,
    postPreviewUse,
    fetchCourseSSR,
    CourseSSRData
} from '@/modules/Main/services/mainService.ts'
import { useCallback } from 'react'

// API 호출 함수를 별도로 분리
const subscribeCreatorApi = async (creatorId: number): Promise<void> => {
    return subscribeCreator(creatorId)
}

const unsubscribeCreatorApi = async (creatorId: number): Promise<void> => {
    return unsubscribeCreator(creatorId)
}

const likeCourseApi = async (courseId: number): Promise<void> => {
    return postLikeCourse(courseId)
}

const unlikeCourseApi = async (courseId: number): Promise<void> => {
    return postUnlikeCourse(courseId)
}

const fetchCourseUnitVideoApi = async (unitId: number) => {
    return getCourseUnitVideo(unitId)
}

const postWatchUnitApi = async (params: {
    unitId: number
    currentTime: number
    prevRequestTime: number | null
}): Promise<UnitWatchResponse> => {
    return postWatchUnit(params)
}

const postWatchCompleteApi = async ({
    unitId
}: {
    unitId: number
}): Promise<WatchCompleteResponse> => {
    return postWatchComplete(unitId)
}

const checkPreviewAvailableApi = async (): Promise<boolean> => {
    const res = await getPreviewStatus()
    return res?.coupon?.unit?.isPreviewAvailable ?? false
}

const applyPreviewApi = async (unitId: number) => {
    return postPreviewUse(unitId)
}

const orderCourseApi = async (orders: UrOrder[]): Promise<OrderResponse> => {
    return orderCourse(orders)
}

const cancelOrderApi = async (paymentProvider: string, orderId: string) => {
    return cancelOrder(paymentProvider, orderId)
}

const verifyPaymentApi = async (
    orderId: string,
    amount: number
): Promise<void> => {
    return verifyPayment(orderId, amount)
}

const successPaymentApi = async (
    orderId: string,
    paymentKey: string,
    amount: number
): Promise<void> => {
    return successPayment(orderId, paymentKey, amount)
}

const preparePaymentApi = async (orderId: string): Promise<void> => {
    return preparePayment(orderId)
}

const failPaymentApi = async (
    orderId: number,
    code: string,
    message: string
): Promise<void> => {
    return failPayment(orderId, code, message)
}

const confirmPaymentApi = async (
    orderId: string,
    amount: number,
    paymentKey: string
): Promise<void> => {
    return confirmPayment(orderId, amount, paymentKey)
}

const cancelPaymentApi = async (
    orderId: number,
    paymentKey: string,
    cancelReason: string
): Promise<void> => {
    return cancelPayment(orderId, paymentKey, cancelReason)
}

export const useLecturePage = () => {
    const { courseId } = useParams<{ courseId: string }>()
    const queryClient = useQueryClient()

    const {
        data: courseDetail,
        isLoading: isCourseLoading,
        isError: isCourseError
    } = useQuery({
        queryKey: ['urMain', 'lecture', courseId],
        queryFn: async () => {
            const res = await fetchCourseDetail(Number(courseId))
            if (res.code === 601) throw new Error('NOT_FOUND')
            return res
        },
        enabled: !!courseId,
        gcTime: 1000 * 60 * 30, // 30분 동안 캐시 유지
        staleTime: 1000 * 60 * 5, // 5분 동안 데이터를 신선한 상태로 유지
        retry: 2, // 실패 시 2번만 재시도
        select: (data) => ({
            ...data,
            // 필요한 데이터만 선택적으로 변환
            isSubscribe: data?.isSubscribe ?? false,
            isLike: data?.isLike ?? false
        })
    })

    const {
        data: courseSSRData,
        isLoading: isSSRLoading,
        isError: isSSRError
    } = useQuery<CourseSSRData>({
        queryKey: ['urMain', 'courseSSR'],
        queryFn: fetchCourseSSR,
        gcTime: 1000 * 60 * 60, // 1시간 동안 캐시 유지
        staleTime: 1000 * 60 * 30, // 30분 동안 데이터를 신선한 상태로 유지
        retry: 2
    })

    const { mutate: subscribeCreator, isPending: isSubscribing } = useMutation<
        void,
        Error,
        number
    >({
        mutationFn: subscribeCreatorApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['urMain', 'lecture', courseId]
            })
        },
        onError: (error) => {
            console.error('구독 실패:', error)
        }
    })

    const { mutate: unsubscribeCreator, isPending: isUnsubscribing } =
        useMutation<void, Error, number>({
            mutationFn: unsubscribeCreatorApi,
            onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey: ['urMain', 'lecture', courseId]
                })
            },
            onError: (error) => {
                console.error('구독 취소 실패:', error)
            }
        })

    const { mutate: likeCourse, isPending: isLiking } = useMutation<
        void,
        Error,
        number
    >({
        mutationFn: likeCourseApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['urMain', 'lecture', courseId]
            })
        },
        onError: (error) => {
            console.error('좋아요 실패:', error)
        }
    })

    const { mutate: unlikeCourse, isPending: isUnliking } = useMutation<
        void,
        Error,
        number
    >({
        mutationFn: unlikeCourseApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['urMain', 'lecture', courseId]
            })
        },
        onError: (error) => {
            console.error('좋아요 취소 실패:', error)
        }
    })

    const { mutateAsync: orderCourse, isPending: isOrderingCourse } =
        useMutation<OrderResponse, Error, UrOrder[]>({
            mutationFn: orderCourseApi,
            onError: (error) => {
                console.error('콘텐츠 주문 실패 :', error)
            }
        })

    const { mutateAsync: cancelOrder, isPending: isCancelingOrder } =
        useMutation<void, Error, { paymentProvider: string; orderId: string }>({
            mutationFn: ({ paymentProvider, orderId }) =>
                cancelOrderApi(paymentProvider, orderId),
            onError: (error) => {
                console.error('콘텐츠 주문 실패 :', error)
            }
        })

    const { mutateAsync: verifyPayment, isPending: isVerifyingPayment } =
        useMutation<void, Error, { orderId: string; amount: number }>({
            mutationFn: ({ orderId, amount }) =>
                verifyPaymentApi(orderId, amount),
            onError: (error) => {
                console.error('결제 검증 실패:', error)
            }
        })

    const { mutateAsync: successPayment, isPending: isSuccessingPayment } =
        useMutation<
            void,
            Error,
            { orderId: string; paymentKey: string; amount: number }
        >({
            mutationFn: ({ orderId, paymentKey, amount }) =>
                successPaymentApi(orderId, paymentKey, amount),
            onError: (error) => {
                console.error('결제 성공 처리 실패:', error)
            }
        })

    const { mutate: preparePayment, isPending: isPreparingPayment } =
        useMutation<void, Error, string>({
            mutationFn: preparePaymentApi,
            onError: (error) => {
                console.error('결제 준비 실패:', error)
            }
        })

    const { mutate: failPayment, isPending: isFailingPayment } = useMutation<
        void,
        Error,
        { orderId: number; code: string; message: string }
    >({
        mutationFn: ({ orderId, code, message }) =>
            failPaymentApi(orderId, code, message),
        onError: (error) => {
            console.error('결제 실패 처리 실패:', error)
        }
    })

    const { mutate: confirmPayment, isPending: isConfirmingPayment } =
        useMutation<
            void,
            Error,
            { orderId: string; amount: number; paymentKey: string }
        >({
            mutationFn: ({ orderId, amount, paymentKey }) =>
                confirmPaymentApi(orderId, amount, paymentKey),
            onError: (error) => {
                console.error('결제 확정 실패:', error)
            }
        })

    const { mutate: cancelPayment, isPending: isCancelingPayment } =
        useMutation<
            void,
            Error,
            { orderId: number; paymentKey: string; cancelReason: string }
        >({
            mutationFn: ({ orderId, paymentKey, cancelReason }) =>
                cancelPaymentApi(orderId, paymentKey, cancelReason),
            onError: (error) => {
                console.error('결제 취소 실패:', error)
            }
        })

    const fetchUnitVideo = useCallback(
        async (unitId: number) => {
            return queryClient.fetchQuery({
                queryKey: ['urMain', 'units', unitId],
                queryFn: () => fetchCourseUnitVideoApi(unitId),
                staleTime: 1000 * 60 * 10, // 10분 동안 데이터를 신선한 상태로 유지
                gcTime: 1000 * 60 * 30, // 30분 동안 캐시 유지
                retry: 2
            })
        },
        [queryClient]
    )

    const { mutate: postWatch } = useMutation<
        UnitWatchResponse,
        Error,
        {
            unitId: number
            currentTime: number
            prevRequestTime: number | null
        }
    >({
        mutationFn: postWatchUnitApi,
        onError: (err) => {
            console.error('시청 기록 저장 실패:', err)
        }
    })

    const { mutate: postWatchComplete } = useMutation<
        WatchCompleteResponse,
        Error,
        { unitId: number }
    >({
        mutationFn: postWatchCompleteApi,
        onError: (err) => {
            console.error('시청 완료 기록 저장 실패:', err)
        }
    })

    const checkPreviewAvailable = useCallback(async (): Promise<boolean> => {
        try {
            return await checkPreviewAvailableApi()
        } catch (err) {
            console.error('미리보기 상태 확인 실패:', err)
            return false
        }
    }, [])

    const { mutateAsync: postPreviewUse, isPending: isUsingPreviewCoupon } =
        useMutation<void, Error, number>({
            mutationFn: (unitId) => applyPreviewApi(unitId),
            onError: (err) => {
                console.error('미리보기 쿠폰 사용 실패:', err)
            }
        })

    return {
        courseId,
        courseDetail,
        isCourseLoading,
        courseSSRData,
        isSSRLoading,
        isSSRError,
        subscribeCreator,
        unsubscribeCreator,
        likeCourse,
        unlikeCourse,
        fetchUnitVideo,
        orderCourse: orderCourse as (
            orders: UrOrder[]
        ) => Promise<OrderResponse>,
        cancelOrder,
        verifyPayment,
        successPayment,
        preparePayment,
        failPayment,
        confirmPayment,
        cancelPayment,
        postWatch,
        postWatchComplete,
        checkPreviewAvailable,
        postPreviewUse,
        // 로딩 상태들
        isSubscribing,
        isUnsubscribing,
        isLiking,
        isUnliking,
        isOrderingCourse,
        isCancelingOrder,
        isVerifyingPayment,
        isSuccessingPayment,
        isPreparingPayment,
        isFailingPayment,
        isConfirmingPayment,
        isCancelingPayment,
        isUsingPreviewCoupon,
        isCourseError
    }
}
