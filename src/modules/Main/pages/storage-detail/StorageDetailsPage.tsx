import { useParams } from 'react-router-dom'

export const StorageDetailPage = () => {
    const { courseId } = useParams<{ courseId: string }>()
    return (
        <div className={`flex w-full justify-center`}>
            <div
                className={`w-full max-w-[680px] bg-red-200 px-[16px] py-[40px]`}
            >
                <div></div>
                Hello
            </div>
        </div>
    )
}
