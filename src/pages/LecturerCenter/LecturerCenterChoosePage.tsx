import { UrText } from '@/components/unretired/UrText.tsx'
import { UrLecturerCenterCard } from '@/components/unretired/UrLecturerCenterCard.tsx'
import { UrButton } from '@/components/unretired/UrButton.tsx'
import { useCallback } from 'react'

export const LecturerCenterChoosePage = () => {
    const handleShortCurriculumClick = useCallback(() => {
        alert('short')
    }, [])
    const handleLongCurriculumClick = useCallback(() => {
        alert('long')
    }, [])
    return (
        <div
            className={`flex w-full flex-col items-center px-[24px] pt-[112px]`}
        >
            <UrText
                text={'강연과 강의 중 어떤 걸 준비하셨나요?'}
                variant={'heading-s'}
            />
            <div className={`mt-[80px] flex flex-row gap-[40px]`}>
                <UrLecturerCenterCard
                    className={'h-[340px] w-[400px] border-0'}
                    tagText={'단 시간 커리큘럼'}
                    action={
                        <UrButton
                            className={'w-full'}
                            text={'선택하기'}
                            onClick={handleShortCurriculumClick}
                        />
                    }
                >
                    <div className={`flex flex-col gap-[24px]`}>
                        <UrText text={'강연 기획하기'} variant={'heading-l'} />
                        <span>
                            <UrText text={'최소 '} variant={'title-s'} />
                            <UrText
                                text={'30분 이상'}
                                variant={'title-m'}
                                className={`text-ur-primary-1`}
                            />
                            <UrText text={'의 커리큘럼'} variant={'title-s'} />
                        </span>
                    </div>
                </UrLecturerCenterCard>
                <UrLecturerCenterCard
                    className={'h-[340px] w-[400px] border-0'}
                    tagText={'단 시간 커리큘럼'}
                    action={
                        <UrButton
                            className={'w-full'}
                            variant={'solid-secondary'}
                            text={'선택하기'}
                            onClick={handleLongCurriculumClick}
                        />
                    }
                >
                    <div className={`flex flex-col gap-[24px]`}>
                        <UrText text={'강연 기획하기'} variant={'heading-l'} />
                        <span>
                            <UrText text={'최소 '} variant={'title-s'} />
                            <UrText
                                text={'3시간 이상'}
                                variant={'title-m'}
                                className={`text-ur-secondary-1`}
                            />
                            <UrText text={'의 커리큘럼'} variant={'title-s'} />
                        </span>
                    </div>
                </UrLecturerCenterCard>
            </div>
            <span
                className={`mt-[40px] flex flex-row items-baseline gap-[4px]`}
            >
                <UrText text={'강의 / 강연을 제외한 새로운 콘텐츠'} />
                {/*TODO: Obviously change this link*/}
                <a href={'/'}>
                    <UrText className={'underline'} text={'제안하기'} />
                </a>
            </span>
        </div>
    )
}
