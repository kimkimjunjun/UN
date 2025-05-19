import { useQuery } from '@tanstack/react-query'
import {
    fetchApprovalStatus,
    fetchUserData
} from '@/services/lecturerCenterService.ts'
import { UrTextField } from '@/components/unretired/UrTextField.tsx'
import { useCallback, useEffect, useState } from 'react'
import { UrText } from '@/components/unretired/UrText.tsx'
import { UrChip } from '@/components/unretired/UrChip.tsx'
import { Divider } from '@/pages/ComponentShowcase/ComponentShowcasePage.tsx'

export const LecturerCenterMyPagePage = () => {
    const { data: userData, isLoading: isUserDataLoading } = useQuery({
        queryKey: ['lecturerCenter', 'user'],
        queryFn: fetchUserData
    })
    const { data: approvalStatus, isLoading: isApprovalStatusLoading } =
        useQuery({
            queryKey: ['lecturerCenter', 'approvalStatus'],
            queryFn: fetchApprovalStatus
        })

    const isLoading =
        isUserDataLoading ||
        isApprovalStatusLoading ||
        userData === undefined ||
        approvalStatus === undefined

    const approvalStatuses = [
        '지원서 검토 중',
        '강연・강의 검토 중 (2 - 3주 소요)',
        '커리큘럼 작성',
        '오프라인 미팅',
        '촬영 계획 중'
    ]

    const [nameFieldText, setNameFieldText] = useState('')

    const handleNameFieldTextChange = useCallback((text: string) => {
        // TODO: Validation goes here
        setNameFieldText(text)
    }, [])

    // TODO: Link Navigation
    const handleConsultationClick = useCallback(() => {
        alert('consultation')
    }, [])

    const handleFaqClick = useCallback(() => {
        alert('faq)')
    }, [])

    const handleGuidebookClick = useCallback(() => {
        alert('guidebook')
    }, [])
    const handleDeleteAccountClick = useCallback(() => {
        alert('delete')
    }, [])

    useEffect(() => {
        if (!userData) return
        setNameFieldText(userData.nickname)
    }, [userData])

    return (
        <div className={`flex w-full flex-col gap-[24px]`}>
            <UrText text={'프로필'} variant={'title-s'} />
            {isLoading ? (
                // TODO: Change this to a real loading spinner
                <div
                    className={`flex h-[250px] w-full items-center justify-center`}
                >
                    <UrText text={'Loading...'} />
                </div>
            ) : (
                <div className={`flex w-full flex-col gap-[24px]`}>
                    {/*displayName and email*/}
                    <div className={'flex w-full flex-row'}>
                        <UrTextField
                            className={`flex-1`}
                            label={'이름'}
                            value={nameFieldText}
                            onChange={handleNameFieldTextChange}
                        />
                        <div className={`flex flex-1 justify-center`}>
                            <div className={'flex flex-col gap-[12px]'}>
                                <UrText text={'이메일'} variant={'title-xs'} />
                                <UrText
                                    text={userData?.email}
                                    variant={'title-s'}
                                />
                            </div>
                        </div>
                    </div>
                    {/*approvalStatus*/}
                    <div className={'flex w-full flex-col gap-[24px]'}>
                        <UrText text={'심사 상태'} variant={'title-xs'} />
                        <div className={`flex flex-row gap-[12px]`}>
                            {approvalStatuses.map((status, index) => {
                                const isSelected =
                                    approvalStatus?.stage === index
                                const isFinished = index < approvalStatus?.stage
                                return (
                                    <UrChip
                                        key={status}
                                        text={status}
                                        variant={'solid-secondary'}
                                        selected={isSelected}
                                        disabled={isFinished}
                                    />
                                )
                            })}
                        </div>
                    </div>
                    {/*divider*/}
                    <Divider className={`bg-ur-gray-scale-300 h-[2px]`} />
                    {/*links*/}
                    <button
                        onClick={handleConsultationClick}
                        className={'w-fit cursor-pointer py-[16px]'}
                    >
                        <UrText text={'1:1 문의'} variant={'title-s'} />
                    </button>
                    <button
                        onClick={handleFaqClick}
                        className={'w-fit cursor-pointer py-[16px]'}
                    >
                        <UrText text={'FAQ'} variant={'title-s'} />
                    </button>
                    <button
                        onClick={handleGuidebookClick}
                        className={'w-fit cursor-pointer py-[16px]'}
                    >
                        <UrText
                            text={'강사셑너 가이드북'}
                            variant={'title-s'}
                        />
                    </button>
                    <button
                        onClick={handleDeleteAccountClick}
                        className={'w-fit cursor-pointer py-[16px]'}
                    >
                        <UrText text={'회원 탈퇴'} variant={'title-s'} />
                    </button>
                </div>
            )}
        </div>
    )
}
