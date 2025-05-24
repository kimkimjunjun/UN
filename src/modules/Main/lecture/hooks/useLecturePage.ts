import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import { fetchCourseDetail } from '@/modules/Main/services/mainService.ts'
import { useEffect } from 'react'

export const useLecturePage = () => {
    const { courseId } = useParams<{ courseId: string }>()

    const { data: courseDetail } = useQuery({
        queryKey: ['urMain', 'lecture', courseId],
        queryFn: () => fetchCourseDetail(Number(courseId)),
        enabled: !!courseId
    })

    useEffect(() => {
        console.log('asdf ', courseDetail)
    }, [courseDetail])

    return {
        courseId,
        courseDetail
    }
}
