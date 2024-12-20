import React, { useState } from 'react';
import Speech_1 from './Speech_1';
import Speech_2 from './Speech_2';
import { Progress } from '@/components/ui/progress';

const SpeechInfo: React.FC = () => {
    const [step, setStep] = useState(1);

    const handleNext = () => {
        if (step < 3) setStep(step + 1);
    };

    // Progress 바의 진행률을 계산하는 함수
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

    // 현재 단계에 따른 텍스트를 반환하는 함수
    const getStepText = (currentStep: number) => {
        switch (currentStep) {
            case 1:
                return "강연 기본 정보 작성 중 (1/3)";
            case 2:
                return "강연 상세 정보 작성 중 (2/3)";
            case 3:
                return "강연 최종 정보 작성 중 (3/3)";
            default:
                return "강연 기본 정보 작성 중 (1/3)";
        }
    };

    return (
        <div className="flex flex-col lg:flex-row p-8 gap-8 mt-16">
            {step === 1 && <Speech_1 />}
            {step === 2 && <Speech_2 />}
            {/* 오른쪽 섹션 */}
            <div className="p-12 lg:w-1/3 space-y-3 ml-14 mt-10">
                {/* 기획 단계 */}
                <div className="bg-neutral-dark-gray p-4 rounded-lg text-start">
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
                    <p className='text-[14px] fontFamily-pretendard text-gray text-start mt-4'>작성 완료후 다음으로 버튼을 눌러 주시면 ,</p>
                    <p className='text-[14px] fontFamily-pretendard text-gray text-start'>강연 상세 정보 작성 단계로 넘어갑니다.</p>
                    <button className="bg-neutral-gray text-white py-2 px-4 rounded w-full mb-2 mt-8 hover:bg-white hover:text-neutral-gray transition-all duration-300">임시저장</button>
                    <button onClick={handleNext} className="bg-neutral-gray text-white py-2 px-4 rounded w-full hover:bg-white hover:text-neutral-gray transition-all duration-300">다음으로</button>
                </div>

                {/* 셀프 마케팅 주소 */}
                <div className="bg-neutral-dark-gray p-4 rounded-lg">
                    <h2 className="text-[20px] fontFamily-pretendard font-bold mb-2 text-start pl-4">셀프 마케팅 주소</h2>
                    <p className="text-[14px] fontFamily-pretendard text-neutral-light-gray text-start">본인이 직접 운영하는 블로그, 페이스북,</p>
                    <p className='text-[14px] fontFamily-pretendard text-neutral-light-gray text-start'>인스타그램,유튜브 등 어필할 수 있는 사이트의</p>
                    <p className='text-[14px] fontFamily-pretendard text-neutral-light-gray text-start mb-4'>주소를 남겨주세요</p>
                    <button className="bg-brand-blue text-white py-2 px-4 rounded w-full">셀프 마케팅 URL 생성하기</button>
                </div>

                {/* 코멘트 */}
                <div className="bg-neutral-dark-gray p-4 rounded-lg">
                    <h2 className="text-[20px] font-bold mb-2 text-start">코멘트</h2>
                    <p className='text-[14px] fontFamily-pretendard text-neutral-light-gray text-start mt-8'>자유롭게 의견을 남겨주세요.</p>
                    <p className='text-[14px] fontFamily-pretendard text-neutral-light-gray text-start'>추후 운영진의 답변 예정입니다.</p>
                    <textarea placeholder="코멘트 입력란 (최대 1000자)" className="w-full p-2 bg-neutral-black rounded h-32 mb-4 mt-4 border-white" />
                    <button className="bg-gray-500 text-white py-2 px-4 rounded w-full">제출하기</button>
                </div>
            </div>
        </div>
    );
};

export default SpeechInfo;
