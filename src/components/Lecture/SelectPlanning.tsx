import React from 'react';
import Footer from '../Layout/Footer';
import { useNavigate } from 'react-router-dom';

const PlanningSelection: React.FC = () => {
    const navigate = useNavigate();
    return (
        <div className="min-h-screen bg-neutral-black text-white flex flex-col items-center justify-center ">
            <h1 className="text-[34px] font-bold mb-8 mt-28">강연 / 강의 중 어떤 것을 해보고 싶으신가요?</h1>
            <div className="flex gap-8 mt-20">
                {/* 강의 기획하기 카드 */}
                <div className="bg-neutral-dark-gray p-8 rounded-lg flex flex-col items-center justify-center w-80 h-80">
                    <div className='flex items-center gap-16'>
                        <h2 className='text-[38px] fontFamily-pretendard font-bold'>강</h2>
                        <h2 className='text-[38px] fontFamily-pretendard font-bold'>의</h2>
                    </div>
                    <h2 className='text-[38px] fontFamily-pretendard font-bold mb-4'>기획하기</h2>
                    <p className="text-[14px] mb-4">최소 3시간 이상의 커리큘럼</p>
                    <button className="bg-gray-500 text-white py-2 px-4 rounded hover:bg-brand-yellow hover:text-black transition-colors" onClick={() => navigate('/lectureinfo')}>선택하기</button>
                </div>
                {/* 강연 기획하기 카드 */}
                <div className="bg-neutral-dark-gray p-8 rounded-lg flex flex-col items-center justify-center w-80 h-80">
                    <div className='flex items-center gap-16'>
                        <h2 className='text-[38px] fontFamily-pretendard font-bold'>강</h2>
                        <h2 className='text-[38px] fontFamily-pretendard font-bold'>연</h2>
                    </div>
                    <h2 className='text-[38px] fontFamily-pretendard font-bold mb-4'>기획하기</h2>
                    <p className="text-[14px] mb-4">최소 30분 이상의 커리큘럼</p>
                    <button className="bg-gray-500 text-white py-2 px-4 rounded hover:bg-brand-yellow hover:text-black transition-colors" onClick={() => navigate('/speechinfo')}>선택하기</button>
                </div>
            </div>
            <div className='flex'>
                <p className="mt-8 text-[14px] text-white/50">강의 / 강연을 제외한 새로운 콘텐츠</p>
                <p className='mt-8 text-[14px] text-white/50 ml-2 underline cursor-pointer hover:text-white'>제안하기</p>
            </div>
            <div className="w-full flex flex-col" style={{ minHeight: 'calc(40vh - 200px)' }}>
                <div className="flex-grow">
                    {/* 메인 콘텐츠 */}
                </div>
                <Footer />
            </div>
        </div>
    );
};

export default PlanningSelection;
