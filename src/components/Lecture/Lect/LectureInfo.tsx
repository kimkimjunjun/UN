import React, { useState, useEffect } from 'react';
import Lecture_1 from './Lecture_1';
import Lecture_2 from './Lecture_2';
import Lecture_3 from './Lecture_3';
import LectureCurriculum from './LectureCurriculum';
import { Progress } from '@/components/ui/progress';
import AfterSaveModal from '../../Modal/AfterSaveModal';
import useSaveStore from '../../../store/useSaveStore';
import useUrlStore from '../../../store/useUrlStore';
import useModalStore from '../../../store/useModalStore';
import NotSaveModal from '@/components/Modal/NotSaveModal';
import ClickedSelfMarketing from '@/components/Modal/ClickedSelfMarketing';

const LectureInfo: React.FC = () => {
    const [step, setStep] = useState(1);
    const [activeTab, setActiveTab] = useState('info');
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [isAfterSaveModalOpen, setIsAfterSaveModalOpen] = useState(false);
    const [isNotSaveModalOpen, setIsNotSaveModalOpen] = useState(false);
    const [nextTab, setNextTab] = useState<string | null>(null);
    const { isSaved, setIsSaved } = useSaveStore();
    const { urls } = useUrlStore();
    const { isMarketingModalOpen, setIsMarketingModalOpen } = useModalStore();

    useEffect(() => {
        setIsSaved(false);
        return () => {
            setIsSaved(true);
        };
    }, [setIsSaved]);

    useEffect(() => {
        const handleBeforeUnload = (event: BeforeUnloadEvent) => {
            if (!isSaved) {
                event.preventDefault();
                event.returnValue = '';
            }
        };

        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, [isSaved]);

    const handleNext = () => {
        setIsAfterSaveModalOpen(true);
    };

    const handleSaveAndNavigate = () => {
        setIsAfterSaveModalOpen(false);
        setIsSaved(true);
        if (step < 3) {
            setStep(step + 1);
            setIsSaved(false);
        }
    };

    const handlePrev = () => {
        if (step > 1) {
            setStep(step - 1);
            setIsSaved(false);
        }
    };

    const handleTabChange = (tab: string) => {
        if (!isSaved) {
            setNextTab(tab);
            setIsNotSaveModalOpen(true);
        } else {
            setActiveTab(tab);
        }
    };

    const handleConfirmTabChange = () => {
        if (nextTab) {
            setActiveTab(nextTab);
            setNextTab(null);
        }
        setIsNotSaveModalOpen(false);
    };

    const renderContent = () => {
        if (activeTab === 'curriculum') {
            return <LectureCurriculum />;
        }

        switch (step) {
            case 1:
                return <Lecture_1 />;
            case 2:
                return <Lecture_2 />;
            case 3:
                return <Lecture_3 />;
            default:
                return null;
        }
    };

    const calculateProgress = (currentStep: number) => {
        switch (currentStep) {
            case 1:
                return 0;
            case 2:
                return 50;
            case 3:
                return 100;
            default:
                return 0;
        }
    };

    const getStepText = (currentStep: number) => {
        switch (currentStep) {
            case 1:
                return "강의 기본 정보 작성 중 (1/3)";
            case 2:
                return "강의 상세 정보 작성 중 (2/3)";
            case 3:
                return "강의 최종 정보 작성 중 (3/3)";
            default:
                return "강의 기본 정보 작성 중 (1/3)";
        }
    };

    return (
        <div className="flex flex-col lg:flex-row p-8 gap-8 mt-16">
            <div className="flex-1">
                <div className='pb-4 w-auto flex flex-row gap-4 relative mb-6'>
                    <div
                        className={`w-auto h-auto cursor-pointer ${activeTab === 'info' ? 'font-bold' : ''}`}
                        onClick={() => handleTabChange('info')}
                    >
                        <p className='text-[14px] fontFamily-pretendard'>강의 정보</p>
                    </div>
                    <div
                        className={`w-auto h-auto cursor-pointer ${activeTab === 'curriculum' ? 'font-bold' : ''}`}
                        onClick={() => handleTabChange('curriculum')}
                    >
                        <p className='text-[14px] fontFamily-pretendard'>커리큘럼</p>
                    </div>
                    <div
                        className={`absolute bottom-2 h-[6px] bg-blue-500 transition-all duration-300`}
                        style={{
                            width: '55px',
                            left: activeTab === 'info' ? '0px' : '65px',
                        }}
                    />
                </div>

                {renderContent()}
            </div>

            <div className="p-12 lg:w-1/3 space-y-3 ml-14 mt-10">
                <div className={`bg-neutral-dark-gray p-4 rounded-lg text-start transition-all duration-300 ${showConfirmModal ? 'mb-4' : ''}`}>
                    <h2 className="text-[20px] font-bold mb-2">기획 단계</h2>
                    <div className='flex flex-row gap-8 items-center mt-8'>
                        <p className="text-[12px] mb-4 text-neutral-gray">현재 상태</p>
                        <div className="relative w-2/3 mb-4">
                            <Progress value={calculateProgress(step)} className="h-1" />
                            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between">
                                <div className={`w-4 h-4 rounded-full border-2 border-white ${step >= 1 ? 'bg-white' : 'bg-gray-500'} -translate-x-2`}>
                                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-white"></span>
                                </div>
                                <div className={`w-4 h-4 rounded-full border-2 border-white ${step >= 2 ? 'bg-white' : 'bg-gray-500'}`}>
                                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-white"></span>
                                </div>
                                <div className={`w-4 h-4 rounded-full border-2 border-white ${step >= 3 ? 'bg-white' : 'bg-gray-500'} translate-x-2`}>
                                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-white"></span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p className='text-[16px] fontFamily-pretendard text-white text-center font-bold'>
                        {getStepText(step)}
                    </p>
                    {step === 3 ? (
                        <div className="space-y-4">
                            <p className='text-[14px] fontFamily-pretendard text-gray text-start mt-4'>
                                작성 완료 후 검토하기 버튼을 눌러주시면
                            </p>
                            <p className='text-[14px] fontFamily-pretendard text-gray text-start'>
                                작성해주신 기획서를 검토하고 결과를 알려드립니다.
                            </p>
                            <button className="bg-neutral-gray text-white py-2 px-4 rounded w-full mb-2 mt-8 hover:bg-white hover:text-neutral-gray transition-all duration-300">
                                임시저장
                            </button>
                            <div className="flex gap-2">
                                <button
                                    onClick={handlePrev}
                                    className="bg-neutral-gray text-white py-2 px-4 rounded flex-1 hover:bg-white hover:text-neutral-gray transition-all duration-300"
                                >
                                    이전으로
                                </button>
                                <button
                                    onClick={() => setShowConfirmModal(true)}
                                    className="bg-brand-yellow text-white py-2 px-4 rounded flex-1 hover:opacity-90 transition-all duration-300"
                                >
                                    검토하기
                                </button>
                            </div>

                            <div
                                className={`overflow-hidden transition-all duration-300 ${showConfirmModal ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <div className="bg-brand-yellow p-4 rounded-lg mt-4 fontFamily-pretendard font-bold">
                                    <p className='text-center text-[16px]'>알림</p>
                                    <p className="text-[14px] text-white text-center mb-4">
                                        운영진 피드백 전까지는 수정이 불가합니다.
                                    </p>
                                    <p className="text-[14px] text-white text-center mb-6">
                                        제출하시겠습니까?
                                    </p>
                                    <div className="flex gap-4">
                                        <button
                                            onClick={() => console.log('제출 완료')}
                                            className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                                        >
                                            예
                                        </button>
                                        <button
                                            onClick={() => setShowConfirmModal(false)}
                                            className="flex-1 bg-neutral-gray text-white py-2 rounded hover:bg-gray-600"
                                        >
                                            아니오
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : step === 2 ? (
                        <>
                            <p className='text-[14px] fontFamily-pretendard text-gray text-start mt-4'>
                                작성 완료후 다음으로 버튼을 눌러 주시면 ,
                            </p>
                            <p className='text-[14px] fontFamily-pretendard text-gray text-start'>
                                강의 상세 정보 작성 단계로 넘어갑니다.
                            </p>
                            <button className="bg-neutral-gray text-white py-2 px-4 rounded w-full mb-2 mt-8 hover:bg-white hover:text-neutral-gray transition-all duration-300">
                                임시저장
                            </button>
                            <div className="flex gap-2">
                                <button
                                    onClick={handlePrev}
                                    className="bg-neutral-gray text-white py-2 px-4 rounded flex-1 hover:bg-white hover:text-neutral-gray transition-all duration-300"
                                >
                                    이전으로
                                </button>
                                <button
                                    onClick={handleNext}
                                    className="bg-neutral-gray text-white py-2 px-4 rounded flex-1 hover:bg-white hover:text-neutral-gray transition-all duration-300"
                                >
                                    다음으로
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <p className='text-[14px] fontFamily-pretendard text-gray text-start mt-4'>
                                작성 완료후 다음으로 버튼을 눌러 주시면 ,
                            </p>
                            <p className='text-[14px] fontFamily-pretendard text-gray text-start'>
                                강의 상세 정보 작성 단계로 넘어갑니다.
                            </p>
                            <button className="bg-neutral-gray text-white py-2 px-4 rounded w-full mb-2 mt-8 hover:bg-white hover:text-neutral-gray transition-all duration-300">
                                임시저장
                            </button>
                            <button
                                onClick={handleNext}
                                className="bg-neutral-gray text-white py-2 px-4 rounded w-full hover:bg-white hover:text-neutral-gray transition-all duration-300"
                            >
                                다음으로
                            </button>
                        </>
                    )}
                </div>

                <div className="bg-neutral-dark-gray p-4 rounded-lg">
                    <h2 className="text-[20px] fontFamily-pretendard font-bold mb-2 text-start pl-4">셀프 마케팅 주소</h2>
                    {urls.length === 0 ? (
                        <>
                            <p className="text-[14px] fontFamily-pretendard text-neutral-light-gray text-start">본인이 직접 운영하는 블로그, 페이스북,</p>
                            <p className='text-[14px] fontFamily-pretendard text-neutral-light-gray text-start'>인스타그램,유튜브 등 어필할 수 있는 사이트의</p>
                            <p className='text-[14px] fontFamily-pretendard text-neutral-light-gray text-start mb-4'>주소를 남겨주세요</p>
                        </>
                    ) : (
                        <div className="space-y-2 text-start my-4 fontFamily-pretendard font-bold">
                            {urls.map((url: string, index: number) => (
                                <div key={index} className="text-white">
                                    {url}
                                </div>
                            ))}
                        </div>
                    )}
                    <button
                        onClick={() => setIsMarketingModalOpen(true)}
                        className="bg-brand-blue text-white py-2 px-4 rounded w-full"
                    >
                        셀프 마케팅 URL 생성하기
                    </button>
                </div>

                <div className="bg-neutral-dark-gray p-4 rounded-lg">
                    <h2 className="text-[20px] font-bold mb-2 text-start">코멘트</h2>
                    <p className='text-[14px] fontFamily-pretendard text-neutral-light-gray text-start mt-8'>자유롭게 의견을 남겨주세요.</p>
                    <p className='text-[14px] fontFamily-pretendard text-neutral-light-gray text-start'>추후 운영진의 답변 예정입니다.</p>
                    <textarea placeholder="코멘트 입력란 (최대 1000자)" className="w-full p-2 bg-neutral-black rounded h-32 mb-4 mt-4 border-white" />
                    <button className="bg-gray-500 text-white py-2 px-4 rounded w-full">제출하기</button>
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
                <ClickedSelfMarketing onClose={() => setIsMarketingModalOpen(false)} />
            )}
        </div>
    );
};

export default LectureInfo;
