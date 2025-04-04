import React, { useState, useEffect } from 'react'
import Lecture_1 from './Lecture_1'
import Lecture_2 from './Lecture_2'
import Lecture_3 from './Lecture_3'
import LectureCurriculum from './LectureCurriculum'
import { Progress } from '@/components/ui/progress'
import AfterSaveModal from '../../Modal/AfterSaveModal'
import useSaveStore from '../../../store/useSaveStore'
import useUrlStore from '../../../store/useUrlStore'
import useModalStore from '../../../store/useModalStore'
import NotSaveModal from '@/components/Modal/NotSaveModal'
import ClickedSelfMarketing from '@/components/Modal/ClickedSelfMarketing'

const LectureInfo: React.FC = () => {
    const [step, setStep] = useState(1)
    const [activeTab, setActiveTab] = useState('info')
    const [showConfirmModal, setShowConfirmModal] = useState(false)
    const [isAfterSaveModalOpen, setIsAfterSaveModalOpen] = useState(false)
    const [isNotSaveModalOpen, setIsNotSaveModalOpen] = useState(false)
    const [nextTab, setNextTab] = useState<string | null>(null)
    const { isSaved, setIsSaved } = useSaveStore()
    const { urls } = useUrlStore()
    const { isMarketingModalOpen, setIsMarketingModalOpen } = useModalStore()

    useEffect(() => {
        setIsSaved(false)
        return () => {
            setIsSaved(true)
        }
    }, [setIsSaved])

    useEffect(() => {
        const handleBeforeUnload = (event: BeforeUnloadEvent) => {
            if (!isSaved) {
                event.preventDefault()
                event.returnValue = ''
            }
        }

        window.addEventListener('beforeunload', handleBeforeUnload)

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload)
        }
    }, [isSaved])

    const handleNext = () => {
        setIsAfterSaveModalOpen(true)
    }

    const handleSaveAndNavigate = () => {
        setIsAfterSaveModalOpen(false)
        setIsSaved(true)
        if (step < 3) {
            setStep(step + 1)
            setIsSaved(false)
        }
    }

    const handlePrev = () => {
        if (step > 1) {
            setStep(step - 1)
            setIsSaved(false)
        }
    }

    const handleTabChange = (tab: string) => {
        if (!isSaved) {
            setNextTab(tab)
            setIsNotSaveModalOpen(true)
        } else {
            setActiveTab(tab)
        }
    }

    const handleConfirmTabChange = () => {
        if (nextTab) {
            setActiveTab(nextTab)
            setNextTab(null)
        }
        setIsNotSaveModalOpen(false)
    }

    const renderContent = () => {
        if (activeTab === 'curriculum') {
            return <LectureCurriculum />
        }

        switch (step) {
            case 1:
                return <Lecture_1 />
            case 2:
                return <Lecture_2 />
            case 3:
                return <Lecture_3 />
            default:
                return null
        }
    }

    const calculateProgress = (currentStep: number) => {
        switch (currentStep) {
            case 1:
                return 0
            case 2:
                return 50
            case 3:
                return 100
            default:
                return 0
        }
    }

    const getStepText = (currentStep: number) => {
        switch (currentStep) {
            case 1:
                return '강의 기본 정보 작성 중 (1/3)'
            case 2:
                return '강의 상세 정보 작성 중 (2/3)'
            case 3:
                return '강의 최종 정보 작성 중 (3/3)'
            default:
                return '강의 기본 정보 작성 중 (1/3)'
        }
    }

    return (
        <div className="mt-16 flex flex-col gap-8 p-8 lg:flex-row">
            <div className="flex-1">
                <div className="relative mb-6 flex w-auto flex-row gap-4 pb-4">
                    <div
                        className={`h-auto w-auto cursor-pointer ${activeTab === 'info' ? 'font-bold' : ''}`}
                        onClick={() => handleTabChange('info')}
                    >
                        <p className="fontFamily-pretendard text-[14px]">
                            강의 정보
                        </p>
                    </div>
                    <div
                        className={`h-auto w-auto cursor-pointer ${activeTab === 'curriculum' ? 'font-bold' : ''}`}
                        onClick={() => handleTabChange('curriculum')}
                    >
                        <p className="fontFamily-pretendard text-[14px]">
                            커리큘럼
                        </p>
                    </div>
                    <div
                        className={`absolute bottom-2 h-[6px] bg-blue-500 transition-all duration-300`}
                        style={{
                            width: '55px',
                            left: activeTab === 'info' ? '0px' : '65px'
                        }}
                    />
                </div>

                {renderContent()}
            </div>

            <div className="mt-10 ml-14 space-y-3 p-12 lg:w-1/3">
                <div
                    className={`bg-neutral-dark-gray rounded-lg p-4 text-start transition-all duration-300 ${showConfirmModal ? 'mb-4' : ''}`}
                >
                    <h2 className="mb-2 text-[20px] font-bold">기획 단계</h2>
                    <div className="mt-8 flex flex-row items-center gap-8">
                        <p className="text-neutral-gray mb-4 text-[12px]">
                            현재 상태
                        </p>
                        <div className="relative mb-4 w-2/3">
                            <Progress
                                value={calculateProgress(step)}
                                className="h-1"
                            />
                            <div className="absolute top-1/2 right-0 left-0 flex -translate-y-1/2 justify-between">
                                <div
                                    className={`h-4 w-4 rounded-full border-2 border-white ${step >= 1 ? 'bg-white' : 'bg-gray-500'} -translate-x-2`}
                                >
                                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-white"></span>
                                </div>
                                <div
                                    className={`h-4 w-4 rounded-full border-2 border-white ${step >= 2 ? 'bg-white' : 'bg-gray-500'}`}
                                >
                                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-white"></span>
                                </div>
                                <div
                                    className={`h-4 w-4 rounded-full border-2 border-white ${step >= 3 ? 'bg-white' : 'bg-gray-500'} translate-x-2`}
                                >
                                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-white"></span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p className="fontFamily-pretendard text-center text-[16px] font-bold text-white">
                        {getStepText(step)}
                    </p>
                    {step === 3 ? (
                        <div className="space-y-4">
                            <p className="fontFamily-pretendard text-gray mt-4 text-start text-[14px]">
                                작성 완료 후 검토하기 버튼을 눌러주시면
                            </p>
                            <p className="fontFamily-pretendard text-gray text-start text-[14px]">
                                작성해주신 기획서를 검토하고 결과를
                                알려드립니다.
                            </p>
                            <button className="bg-neutral-gray hover:text-neutral-gray mt-8 mb-2 w-full rounded px-4 py-2 text-white transition-all duration-300 hover:bg-white">
                                임시저장
                            </button>
                            <div className="flex gap-2">
                                <button
                                    onClick={handlePrev}
                                    className="bg-neutral-gray hover:text-neutral-gray flex-1 rounded px-4 py-2 text-white transition-all duration-300 hover:bg-white"
                                >
                                    이전으로
                                </button>
                                <button
                                    onClick={() => setShowConfirmModal(true)}
                                    className="bg-brand-yellow flex-1 rounded px-4 py-2 text-white transition-all duration-300 hover:opacity-90"
                                >
                                    검토하기
                                </button>
                            </div>

                            <div
                                className={`overflow-hidden transition-all duration-300 ${
                                    showConfirmModal
                                        ? 'max-h-[200px] opacity-100'
                                        : 'max-h-0 opacity-0'
                                }`}
                            >
                                <div className="bg-brand-yellow fontFamily-pretendard mt-4 rounded-lg p-4 font-bold">
                                    <p className="text-center text-[16px]">
                                        알림
                                    </p>
                                    <p className="mb-4 text-center text-[14px] text-white">
                                        운영진 피드백 전까지는 수정이
                                        불가합니다.
                                    </p>
                                    <p className="mb-6 text-center text-[14px] text-white">
                                        제출하시겠습니까?
                                    </p>
                                    <div className="flex gap-4">
                                        <button
                                            onClick={() =>
                                                console.log('제출 완료')
                                            }
                                            className="flex-1 rounded bg-blue-600 py-2 text-white hover:bg-blue-700"
                                        >
                                            예
                                        </button>
                                        <button
                                            onClick={() =>
                                                setShowConfirmModal(false)
                                            }
                                            className="bg-neutral-gray flex-1 rounded py-2 text-white hover:bg-gray-600"
                                        >
                                            아니오
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : step === 2 ? (
                        <>
                            <p className="fontFamily-pretendard text-gray mt-4 text-start text-[14px]">
                                작성 완료후 다음으로 버튼을 눌러 주시면 ,
                            </p>
                            <p className="fontFamily-pretendard text-gray text-start text-[14px]">
                                강의 상세 정보 작성 단계로 넘어갑니다.
                            </p>
                            <button className="bg-neutral-gray hover:text-neutral-gray mt-8 mb-2 w-full rounded px-4 py-2 text-white transition-all duration-300 hover:bg-white">
                                임시저장
                            </button>
                            <div className="flex gap-2">
                                <button
                                    onClick={handlePrev}
                                    className="bg-neutral-gray hover:text-neutral-gray flex-1 rounded px-4 py-2 text-white transition-all duration-300 hover:bg-white"
                                >
                                    이전으로
                                </button>
                                <button
                                    onClick={handleNext}
                                    className="bg-neutral-gray hover:text-neutral-gray flex-1 rounded px-4 py-2 text-white transition-all duration-300 hover:bg-white"
                                >
                                    다음으로
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <p className="fontFamily-pretendard text-gray mt-4 text-start text-[14px]">
                                작성 완료후 다음으로 버튼을 눌러 주시면 ,
                            </p>
                            <p className="fontFamily-pretendard text-gray text-start text-[14px]">
                                강의 상세 정보 작성 단계로 넘어갑니다.
                            </p>
                            <button className="bg-neutral-gray hover:text-neutral-gray mt-8 mb-2 w-full rounded px-4 py-2 text-white transition-all duration-300 hover:bg-white">
                                임시저장
                            </button>
                            <button
                                onClick={handleNext}
                                className="bg-neutral-gray hover:text-neutral-gray w-full rounded px-4 py-2 text-white transition-all duration-300 hover:bg-white"
                            >
                                다음으로
                            </button>
                        </>
                    )}
                </div>

                <div className="bg-neutral-dark-gray rounded-lg p-4">
                    <h2 className="fontFamily-pretendard mb-2 pl-4 text-start text-[20px] font-bold">
                        셀프 마케팅 주소
                    </h2>
                    {urls.length === 0 ? (
                        <>
                            <p className="fontFamily-pretendard text-neutral-light-gray text-start text-[14px]">
                                본인이 직접 운영하는 블로그, 페이스북,
                            </p>
                            <p className="fontFamily-pretendard text-neutral-light-gray text-start text-[14px]">
                                인스타그램,유튜브 등 어필할 수 있는 사이트의
                            </p>
                            <p className="fontFamily-pretendard text-neutral-light-gray mb-4 text-start text-[14px]">
                                주소를 남겨주세요
                            </p>
                        </>
                    ) : (
                        <div className="fontFamily-pretendard my-4 space-y-2 text-start font-bold">
                            {urls.map((url: string, index: number) => (
                                <div key={index} className="text-white">
                                    {url}
                                </div>
                            ))}
                        </div>
                    )}
                    <button
                        onClick={() => setIsMarketingModalOpen(true)}
                        className="bg-brand-blue w-full rounded px-4 py-2 text-white"
                    >
                        셀프 마케팅 URL 생성하기
                    </button>
                </div>

                <div className="bg-neutral-dark-gray rounded-lg p-4">
                    <h2 className="mb-2 text-start text-[20px] font-bold">
                        코멘트
                    </h2>
                    <p className="fontFamily-pretendard text-neutral-light-gray mt-8 text-start text-[14px]">
                        자유롭게 의견을 남겨주세요.
                    </p>
                    <p className="fontFamily-pretendard text-neutral-light-gray text-start text-[14px]">
                        추후 운영진의 답변 예정입니다.
                    </p>
                    <textarea
                        placeholder="코멘트 입력란 (최대 1000자)"
                        className="bg-neutral-black mt-4 mb-4 h-32 w-full rounded border-white p-2"
                    />
                    <button className="w-full rounded bg-gray-500 px-4 py-2 text-white">
                        제출하기
                    </button>
                </div>
            </div>

            <AfterSaveModal
                isOpen={isAfterSaveModalOpen}
                onClose={() => setIsAfterSaveModalOpen(false)}
                onConfirm={handleSaveAndNavigate}
            />

            <NotSaveModal
                isOpen={isNotSaveModalOpen}
                onClose={() => setIsNotSaveModalOpen(false)}
                onConfirm={handleConfirmTabChange}
            />
            {isMarketingModalOpen && (
                <ClickedSelfMarketing
                    onClose={() => setIsMarketingModalOpen(false)}
                />
            )}
        </div>
    )
}

export default LectureInfo
