import Logo from '@/assets/images/main/main_logo.svg'
import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText.tsx'
import { UrButton } from '@/components/unretired/UrButton.tsx'
import { UrCheckbox } from '@/components/unretired/UrCheckbox.tsx'
import { useCallback, useState } from 'react'
import UrIcon from '@/components/unretired/UrIcon.tsx'

export type TosAgreements = {
    isServiceTosAccepted: boolean
    isPersonalInfoAccepted: boolean
    isOver14: boolean
    isNotifyAccepted: boolean
}

type MainTosPanelProps = {
    className?: string
    onAccepted?: (agreements: TosAgreements) => void
}

export const MainTosPanel = ({ className, onAccepted }: MainTosPanelProps) => {
    const [isServiceTosChecked, setIsServiceTosChecked] = useState(false)
    const [isPersonalInfoChecked, setIsPersonalInfoChecked] = useState(false)
    const [isOver14Checked, setIsOver14Checked] = useState(false)
    const [isNotifyChecked, setIsNotifyChecked] = useState(false)

    const isAllAccepted =
        isServiceTosChecked &&
        isPersonalInfoChecked &&
        isOver14Checked &&
        isNotifyChecked

    const handleAcceptAllClick = useCallback((isAccepted: boolean) => {
        setIsServiceTosChecked(isAccepted)
        setIsPersonalInfoChecked(isAccepted)
        setIsOver14Checked(isAccepted)
        setIsNotifyChecked(isAccepted)
    }, [])

    const handleSubmitClick = useCallback(() => {
        onAccepted?.({
            isServiceTosAccepted: isServiceTosChecked,
            isPersonalInfoAccepted: isPersonalInfoChecked,
            isOver14: isOver14Checked,
            isNotifyAccepted: isNotifyChecked
        })
    }, [
        isNotifyChecked,
        isOver14Checked,
        isPersonalInfoChecked,
        isServiceTosChecked,
        onAccepted
    ])

    return (
        <div
            className={twMerge(
                `bg-ur-gray-scale-150 flex flex-col items-center gap-[32px] rounded-[12px] px-[32px] py-[24px]`,
                className
            )}
        >
            <div className={`flex flex-col gap-[24px]`}>
                {/*Header*/}
                <div className={`flex flex-col gap-[8px]`}>
                    <img
                        src={Logo}
                        alt={'Logo'}
                        className={`h-[40px] w-[60px]`}
                    />
                    <UrText
                        text={'Un:Retired에\n오신 것을 환영합니다!'}
                        variant={'title-m'}
                        className={`text-ur-gray-scale-900 h-[72px] w-full whitespace-pre-line`}
                    />
                    <UrText
                        text={'회원가입 전, 약관에 동의해주세요.'}
                        variant={'body-m'}
                        className={`text-ur-gray-scale-900 h-[21px] w-full`}
                    />
                </div>
                <div className={`flex h-[439px] flex-col`}>
                    {/*All*/}
                    <div
                        className={`border-b-ur-gray-scale-300 flex flex-row justify-between border-b-[1.5px] py-[16px]`}
                    >
                        <UrText
                            text={'전체동의'}
                            variant={'title-xs'}
                            className="text-ur-gray-scale-900"
                        />
                        <UrCheckbox
                            label={''}
                            checked={isAllAccepted}
                            onCheckedChange={handleAcceptAllClick}
                            variant={'secondary'}
                        />
                    </div>
                    {/*Service TOS*/}
                    <div
                        className={`border-b-ur-gray-scale-300 flex cursor-pointer flex-row justify-between gap-[200px] border-b-[1.5px] py-[16px]`}
                    >
                        <div
                            className={`flex flex-row gap-[10px]`}
                            onClick={() =>
                                window.open(
                                    'https://amused-cell-b5b.notion.site/1a3c2c93536980b7818cfcddb0b27570?source=copy_link',
                                    '_blank'
                                )
                            }
                        >
                            <UrText
                                text={'필수'}
                                variant={'body-m'}
                                className={`text-ur-secondary`}
                            />
                            <UrText
                                text={'서비스 이용약관'}
                                variant={'body-m'}
                                className={`text-ur-gray-scale-600`}
                            />
                            <UrIcon
                                name={'MdChevronRight'}
                                className={`text-ur-gray-scale-600`}
                            />
                        </div>
                        <UrCheckbox
                            label={''}
                            checked={isServiceTosChecked}
                            onCheckedChange={() => {
                                setIsServiceTosChecked((prev) => !prev)
                            }}
                            variant={'secondary'}
                        />
                    </div>
                    {/*Personal Info*/}
                    <div
                        className={`border-b-ur-gray-scale-300 flex cursor-pointer flex-row justify-between gap-[200px] border-b-[1.5px] py-[16px]`}
                    >
                        <div
                            className={`flex flex-row gap-[10px]`}
                            onClick={() =>
                                window.open(
                                    'https://amused-cell-b5b.notion.site/1a3c2c935369806698f2ff7fd958cb44?source=copy_link',
                                    '_blank'
                                )
                            }
                        >
                            <UrText
                                text={'필수'}
                                variant={'body-m'}
                                className={`text-ur-secondary`}
                            />
                            <UrText
                                text={'개인정보 수집 및 이용동의'}
                                variant={'body-m'}
                                className={`text-ur-gray-scale-600`}
                            />
                            <UrIcon
                                name={'MdChevronRight'}
                                className={`text-ur-gray-scale-600`}
                            />
                        </div>
                        <UrCheckbox
                            label={''}
                            checked={isPersonalInfoChecked}
                            onCheckedChange={() => {
                                setIsPersonalInfoChecked((prev) => !prev)
                            }}
                            variant={'secondary'}
                        />
                    </div>
                    {/*Over 14*/}
                    <div
                        className={`border-b-ur-gray-scale-300 flex cursor-pointer flex-row justify-between gap-[200px] border-b-[1.5px] py-[16px]`}
                    >
                        <div
                            className={`flex flex-row gap-[10px]`}
                            onClick={() =>
                                window.open(
                                    'https://amused-cell-b5b.notion.site/14-1a3c2c93536980fb9556c8e87f786d2c?source=copy_link',
                                    '_blank'
                                )
                            }
                        >
                            <UrText
                                text={'필수'}
                                variant={'body-m'}
                                className={`text-ur-secondary`}
                            />
                            <UrText
                                text={'만 14세 이상'}
                                variant={'body-m'}
                                className={`text-ur-gray-scale-600`}
                            />
                            <UrIcon
                                name={'MdChevronRight'}
                                className={`text-ur-gray-scale-600`}
                            />
                        </div>
                        <UrCheckbox
                            label={''}
                            checked={isOver14Checked}
                            onCheckedChange={() => {
                                setIsOver14Checked((prev) => !prev)
                            }}
                            variant={'secondary'}
                        />
                    </div>
                    <div
                        className={`border-b-ur-gray-scale-300 flex cursor-pointer flex-row justify-between gap-[200px] border-b-[1.5px] py-[16px]`}
                    >
                        <div
                            className={`flex flex-row gap-[10px]`}
                            onClick={() =>
                                window.open(
                                    'https://amused-cell-b5b.notion.site/1a3c2c93536980e99534ca42029697ec?source=copy_link',
                                    '_blank'
                                )
                            }
                        >
                            <UrText
                                text={'선택'}
                                variant={'body-m'}
                                className={`text-ur-primary-1`}
                            />
                            <UrText
                                text={'서비스 알림 수신동의'}
                                variant={'body-m'}
                                className={`text-ur-gray-scale-600`}
                            />
                            <UrIcon
                                name={'MdChevronRight'}
                                className={`text-ur-gray-scale-600`}
                            />
                        </div>
                        <UrCheckbox
                            label={''}
                            checked={isNotifyChecked}
                            onCheckedChange={() => {
                                setIsNotifyChecked((prev) => !prev)
                            }}
                            variant={'secondary'}
                        />
                    </div>
                </div>
                {/*Action*/}
                <UrButton
                    text={'다음'}
                    variant={'solid-secondary'}
                    disabled={
                        !(
                            isServiceTosChecked &&
                            isPersonalInfoChecked &&
                            isOver14Checked
                        )
                    }
                    onClick={handleSubmitClick}
                />
            </div>
        </div>
    )
}
