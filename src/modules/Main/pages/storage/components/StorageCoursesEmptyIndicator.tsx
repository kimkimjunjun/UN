import { useNavigate } from 'react-router-dom'
import { twMerge } from 'tailwind-merge'
import StorageBoxImg from '@assets/images/storagebox.svg'
import { UrText } from '@/components/unretired/UrText.tsx'
import { UrButton } from '@/components/unretired/UrButton.tsx'

type StorageCoursesEmptyIndicatorProps = {
    className?: string
}

export const StorageCoursesEmptyIndicator = ({
    className
}: StorageCoursesEmptyIndicatorProps) => {
    const navigate = useNavigate()
    return (
        <div
            className={twMerge(
                'flex h-fit flex-1 items-center justify-center',
                className
            )}
        >
            <div className="my-auto flex h-[499px] w-full flex-col items-center justify-center gap-[24px] py-[24px]">
                <img
                    src={StorageBoxImg}
                    alt="보관함 이미지"
                    className="h-[100px] w-[100px]"
                />
                <UrText
                    text={'내 콘텐츠가 없어요\n콘텐츠 구매하러 가볼까요?'}
                    className="text-ur-orange-scale-900 h-[48px] w-fit text-center whitespace-pre-wrap"
                    variant="body-l"
                />
                <UrButton
                    text="콘텐츠 구매하러 가기"
                    textVariant="title-xs"
                    className="text-ur-gray-scale-100 bg-ur-secondary h-[56px] w-fit rounded-[12px] px-[32px] py-[12px]"
                    onClick={() => navigate(`/main`)}
                />
            </div>
        </div>
    )
}
