import React, { useState } from 'react'

const Speech_1: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(
        null
    )
    const [selectedLevel, setSelectedLevel] = useState<string | null>(null)

    const categories = [
        '경제・금융',
        '공학・기술',
        '제조・생산',
        '연구・개발',
        '인사・교육',
        '요리・베이킹',
        '디자인・예술',
        '인문학・교양'
    ]

    return (
        <div className="flex-1 space-y-6 text-start">
            <div className="ml-4">
                <h1 className="fontFamily-pretendard text-[34px] font-bold">
                    강연 기본 정보
                </h1>

                {/* 강연 제목 */}
                <div>
                    <h2 className="fontFamily-pretendard mt-8 mb-2 text-[20px] font-bold">
                        강연 제목
                    </h2>
                    <p className="mb-2 text-[14px] text-white/50">
                        강연을 대표할 수 있는 제목을 추가해주세요.
                    </p>
                    <input
                        type="text"
                        placeholder="강연 제목 입력란 (최대 50자)"
                        className="bg-neutral-dark-gray mt-2 w-full rounded p-2"
                    />
                </div>

                {/* 강연 소개 */}
                <div>
                    <h2 className="fontFamily-pretendard mt-8 mb-2 text-[20px] font-bold">
                        강연 소개
                    </h2>
                    <p className="text-[14px] text-white/50">
                        어떤 강연을 만들고 싶은지 구체적으로 기입해주세요.
                    </p>
                    <p className="mb-2 text-[14px] text-white/50">
                        내용이 많고 전문성이 높을수록 합격률이 올라갑니다.
                    </p>
                    <textarea
                        placeholder="강연 소개 입력란 (최대 1000자)"
                        className="bg-neutral-dark-gray mt-2 h-[90px] w-full rounded p-2"
                    />
                </div>

                {/* 카테고리 */}
                <div>
                    <h2 className="fontFamily-pretendard mt-8 mb-2 text-[20px] font-bold">
                        카테고리
                    </h2>
                    <div className="flex flex-wrap gap-2">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`rounded px-3 py-1 transition-all duration-300 ${
                                    selectedCategory === category
                                        ? 'bg-brand-yellow text-white'
                                        : 'bg-neutral-dark-gray hover:bg-neutral-dark-gray/50 text-white'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 강연 난이도 */}
                <div>
                    <h2 className="mt-8 mb-4 text-[20px] font-bold">
                        강연 난이도
                    </h2>
                    <p className="mb-2 text-[14px] text-white/50">
                        타겟으로 하는 수강생의 역량을 예상하여 선택해주세요.
                    </p>
                    <div className="mt-8 flex flex-col gap-2 space-y-2">
                        {[
                            {
                                level: '가볍게 시작하는 수준',
                                description: '부담 없이 즐길 수 있는 쉬운 강연'
                            },
                            {
                                level: '호기심을 키우는 수준',
                                description:
                                    '기본 개념을 쉽게 알아가는 재미있는 강연'
                            },
                            {
                                level: '재미있게 배우는 수준',
                                description:
                                    '조금 더 깊이 있는 내용을 탐구하는 중간 단계 강연'
                            },
                            {
                                level: '생각을 확장하는 수준',
                                description:
                                    '깊이 있는 주제를 정적으로 사고를 확장시키는 강연'
                            },
                            {
                                level: '전문적으로 파고드는 수준',
                                description:
                                    '심도 있는 내용을 분석하는 전문가용 강연'
                            }
                        ].map(({ level, description }) => (
                            <div key={level} className="flex items-center">
                                <button
                                    onClick={() => setSelectedLevel(level)}
                                    className={`bg-neutral-dark-gray hover:bg-neutral-dark-gray/50 w-auto rounded px-3 py-1 text-left text-white transition-all duration-300 ${
                                        selectedLevel === level
                                            ? 'bg-brand-yellow text-black'
                                            : ''
                                    }`}
                                >
                                    {level}
                                </button>
                                <p className="ml-4 text-[14px] text-white/50">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Speech_1
