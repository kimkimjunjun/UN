import React, { useState } from 'react';

const SpeechInfo: React.FC = () => {
    const [activeTab, setActiveTab] = useState('info');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

    const categories = [
        '경제・금융', '공학・기술', '제조・생산', '연구・개발',
        '인사・교육', '요리・베이킹', '디자인・예술', '인문학・교양'
      ]; 

    return (
        <div className="flex flex-col lg:flex-row p-8 gap-8 mt-16">
            {/* 왼쪽 섹션 */}
            <div className="flex-1 space-y-6 text-start">
                <div className='pb-4 w-auto flex flex-row gap-4 relative'>
                    <div
                        className={`w-auto h-auto cursor-pointer ${activeTab === 'info' ? 'font-bold' : ''}`}
                        onClick={() => setActiveTab('info')}
                    >
                        <p className='text-[14px] fontFamily-pretendard'>강연 정보</p>
                    </div>
                    <div
                        className={`w-auto h-auto cursor-pointer ${activeTab === 'curriculum' ? 'font-bold' : ''}`}
                        onClick={() => setActiveTab('curriculum')}
                    >
                        <p className='text-[14px] fontFamily-pretendard'>커리큘럼</p>
                    </div>
                    <div
                        className={`absolute bottom-2 h-[6px] bg-blue-500 transition-all duration-300`}
                        style={{
                            width: activeTab === 'info' ? '55px' : '55px',
                            left: activeTab === 'info' ? '0px' : '65px',
                        }}
                    />
                </div>
                <div className='ml-4'>
                    <h1 className="text-[34px] fontFamily-pretendard font-bold">강연 기본 정보</h1>



                    {/* 강연 제목 */}
                    <div>
                        <h2 className="text-[20px] fontFamily-pretendard font-bold mb-2 mt-8">강연 제목</h2>
                        <p className="text-[14px] mb-2 text-white/50">강연을 대표할 수 있는 제목을 추가해주세요.</p>
                        <input type="text" placeholder="강연 제목 입력란 (최대 50자)" className="w-full p-2 mt-2 bg-neutral-dark-gray rounded" />
                    </div>

                    {/* 강연 소개 */}
                    <div>
                        <h2 className="text-[20px] fontFamily-pretendard font-bold mb-2 mt-8">강연 소개</h2>
                        <p className="text-[14px] text-white/50">어떤 강연을 만들고 싶은지 구체적으로 기입해주세요.</p>
                        <p className='text-[14px] mb-2 text-white/50'>내용이 많고 전문성이 높을수록 합격률이 올라갑니다.</p>
                        <textarea placeholder="강연 소개 입력란 (최대 1000자)" className="w-full h-[90px] p-2 mt-2 bg-neutral-dark-gray rounded" />
                    </div>

                    {/* 카테고리 */}
                    <div>
                        <h2 className="text-[20px] fontFamily-pretendard font-bold mb-2 mt-8">카테고리</h2>
                        <div className="flex flex-wrap gap-2">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`py-1 px-3 rounded transition-all duration-300 ${
                                        selectedCategory === category ? 'bg-brand-yellow text-white' : 'bg-neutral-dark-gray text-white hover:bg-neutral-dark-gray/50'
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* 강연 난이도 */}
                    <div>
                        <h2 className="text-[20px] font-bold mb-4 mt-8">강연 난이도</h2>
                        <p className="text-[14px] mb-2 text-white/50">타겟으로 하는 수강생의 역량을 예상하여 선택해주세요.</p>
                        <div className="space-y-2 flex flex-col gap-2 mt-8">
                            {[
                                { level: '가볍게 시작하는 수준', description: '부담 없이 즐길 수 있는 쉬운 강연' },
                                { level: '호기심을 키우는 수준', description: '기본 개념을 쉽게 알아가는 재미있는 강연' },
                                { level: '재미있게 배우는 수준', description: '조금 더 깊이 있는 내용을 탐구하는 중간 단계 강연' },
                                { level: '생각을 확장하는 수준', description: '깊이 있는 주제를 정적으로 사고를 확장시키는 강연' },
                                { level: '전문적으로 파고드는 수준', description: '심도 있는 내용을 분석하는 전문가용 강연' }
                            ].map(({ level, description }) => (
                                <div key={level} className="flex items-center">
                                    <button
                                        onClick={() => setSelectedLevel(level)}
                                        className={`py-1 px-3 rounded w-auto text-left transition-all duration-300 ${
                                            selectedLevel === level ? 'bg-brand-yellow text-black' : 'bg-neutral-dark-gray text-white hover:bg-neutral-dark-gray/50'
                                        }`}
                                    >
                                        {level}
                                    </button>
                                    <p className="text-[14px] text-white/50 ml-4">{description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* 오른쪽 섹션 */}
            <div className="w-full lg:w-1/3 space-y-6 flex justify-center flex-col items-end">
                {/* 기획 단계 */}
                <div className="w-2/3 h-72 bg-neutral-dark-gray p-4 rounded-lg text-start p-6">
                    <h2 className="text-[20px] font-bold mb-2">기획 단계</h2>
                    <p className="text-[14px] mb-4">강연 기본 정보 작성 중 (1/3)</p>
                    <button className="bg-gray-500 text-white py-2 px-4 rounded w-full mb-2">임시저장</button>
                    <button className="bg-gray-500 text-white py-2 px-4 rounded w-full">다음으로</button>
                </div>

                {/* 셀프 마케팅 주소 */}
                    <div className="bg-neutral-dark-gray p-4 rounded-lg w-2/3 h-64 text-start p-6">
                        <h2 className="text-[20px] font-bold mb-2">셀프 마케팅 주소</h2>
                    <p className="text-[14px] mb-4">본인이 직접 운영하는 블로그, 페이스북, 인스타그램, 유튜브 등...</p>
                    <button className="bg-brand-blue text-white py-2 px-4 rounded w-full">셀프 마케팅 URL 생성하기</button>
                </div>

                {/* 코멘트 */}
                <div className="bg-neutral-dark-gray p-4 rounded-lg">
                    <h2 className="text-[20px] font-bold mb-2">코멘트</h2>
                    <textarea placeholder="코멘트 입력란 (최대 1000자)" className="w-full p-2 bg-neutral-dark-gray rounded h-32 mb-4" />
                    <button className="bg-gray-500 text-white py-2 px-4 rounded w-full">제출하기</button>
                </div>
            </div>
        </div>
    );
};

export default SpeechInfo;
