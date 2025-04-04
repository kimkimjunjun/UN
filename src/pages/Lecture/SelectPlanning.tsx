import React from 'react'
import Footer from '../../components/layout/Footer'
import { useNavigate } from 'react-router-dom'

const PlanningSelection: React.FC = () => {
    const navigate = useNavigate()
    return (
        <div className="bg-neutral-black flex min-h-screen flex-col items-center justify-center text-white">
            <h1 className="mt-28 mb-8 text-[34px] font-bold">
                강연 / 강의 중 어떤 것을 해보고 싶으신가요?
            </h1>
            <div className="mt-20 flex gap-8">
                {/* 강의 기획하기 카드 */}
                <div className="bg-neutral-dark-gray flex h-80 w-80 flex-col items-center justify-center rounded-lg p-8">
                    <div className="flex items-center gap-16">
                        <h2 className="fontFamily-pretendard text-[38px] font-bold">
                            강
                        </h2>
                        <h2 className="fontFamily-pretendard text-[38px] font-bold">
                            의
                        </h2>
                    </div>
                    <h2 className="fontFamily-pretendard mb-4 text-[38px] font-bold">
                        기획하기
                    </h2>
                    <p className="mb-4 text-[14px]">
                        최소 3시간 이상의 커리큘럼
                    </p>
                    <button
                        className="hover:bg-brand-yellow rounded bg-gray-500 px-4 py-2 text-white transition-colors hover:text-black"
                        onClick={() => navigate('/lectureinfo')}
                    >
                        선택하기
                    </button>
                </div>
                {/* 강연 기획하기 카드 */}
                <div className="bg-neutral-dark-gray flex h-80 w-80 flex-col items-center justify-center rounded-lg p-8">
                    <div className="flex items-center gap-16">
                        <h2 className="fontFamily-pretendard text-[38px] font-bold">
                            강
                        </h2>
                        <h2 className="fontFamily-pretendard text-[38px] font-bold">
                            연
                        </h2>
                    </div>
                    <h2 className="fontFamily-pretendard mb-4 text-[38px] font-bold">
                        기획하기
                    </h2>
                    <p className="mb-4 text-[14px]">
                        최소 30분 이상의 커리큘럼
                    </p>
                    <button
                        className="hover:bg-brand-yellow rounded bg-gray-500 px-4 py-2 text-white transition-colors hover:text-black"
                        onClick={() => navigate('/speechinfo')}
                    >
                        선택하기
                    </button>
                </div>
            </div>
            <div className="flex">
                <p className="mt-8 text-[14px] text-white/50">
                    강의 / 강연을 제외한 새로운 콘텐츠
                </p>
                <p className="mt-8 ml-2 cursor-pointer text-[14px] text-white/50 underline hover:text-white">
                    제안하기
                </p>
            </div>
            <div
                className="flex w-full flex-col"
                style={{ minHeight: 'calc(40vh - 200px)' }}
            >
                <div className="flex-grow">{/* 메인 콘텐츠 */}</div>
            </div>
        </div>
    )
}

export default PlanningSelection
