import UrIcon from '@/components/unretired/UrIcon'
import { UrText } from '@/components/unretired/UrText'
import { UrTextField } from '@/components/unretired/UrTextField'
import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

/** 강사 지원자 상세페이지 */
const VolunteerInstructorDetailPage = () => {
    const navigate = useNavigate()
    const param = useParams()
    console.log('강사 지원자 상세페이지 파라미터:', param.creatorId)

    const categoryList = [
        '경제 · 금융',
        '공학 · 기술',
        '제조 · 생산',
        '연구 · 개발',
        '인사 · 교육',
        '요리 · 베이킹',
        '디자인 · 예술',
        '인문학 · 교양'
    ]

    const handlePrevBtnClick = () => {
        navigate(-1) // 🔙 브라우저 히스토리에서 한 단계 뒤로
    }

    const text = `안녕하세요.
저는 개발자입니다.
잘 부탁드립니다.`
    return (
        <div className="flex w-full justify-center">
            <div className="flex w-[1024px] flex-col gap-10 px-6 pb-20">
                {/* header */}
                <div className="flex h-15 items-center gap-3">
                    <UrIcon
                        onClick={handlePrevBtnClick}
                        name="prev_icon"
                        forceReact
                        color="#222222"
                        className="cursor-pointer"
                    />
                    <UrText text="강사 지원자" variant="title-m" />
                </div>

                {/* 카테고리 */}
                <div className="flex flex-col gap-6">
                    <div className="flex flex-col">
                        <UrText text="카테고리" variant="title-s" />
                        <UrText
                            text="강연에 관련된 카테고리를 선택해 주세요"
                            variant="body-l"
                        />
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {categoryList.map((category, index) => (
                            <div
                                key={index}
                                className="border-ur-gray-scale-550 bg-ur-gray-scale-400 flex h-12 w-[116px] items-center justify-center rounded-[100px] border"
                            >
                                <UrText
                                    text={category}
                                    variant="title-xs"
                                    className="text-ur-gray-scale-100"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* 지원자 정보 */}
                <div>
                    <UrText text="지원자 정보" variant="title-s" />

                    <div className="mt-6 flex flex-col gap-3">
                        <UrTextField
                            onChange={() => null}
                            label="이름"
                            value="김태욱"
                        />
                        <UrTextField
                            onChange={() => null}
                            label="연락처"
                            value="01029114961"
                        />
                        <UrTextField
                            onChange={() => null}
                            label="이메일"
                            value="taewok51615@gmail.com"
                            type="email"
                        />
                        <UrTextField
                            onChange={() => null}
                            label="생년월일"
                            value="02. 05. 16"
                        />
                    </div>
                </div>

                {/* 전문가 소개 */}
                <div>
                    <UrText text="전문가 소개" variant="title-s" />
                    <div>
                        <div
                            style={{ whiteSpace: 'pre-line' }}
                            className="border-ur-gray-scale-500 mt-6 rounded-xl border px-4 py-3"
                        >
                            <UrText text={text} variant="body-l" />
                        </div>

                        <UrText
                            text={`${String(text.length)}/1000`}
                            variant="body-m"
                            className="text-ur-gray-scale-500 block text-end"
                        />
                    </div>
                    {/* <UrTextField
                        onChange={() => null}
                        label="자기소개"
                        value={text}
                        maxLength={1000}
                        showMaxLength
                        type="textarea"
                    /> */}
                </div>
            </div>

            {/* 이력링크 sidebar */}
            <div>sdfsd</div>
        </div>
    )
}

export default VolunteerInstructorDetailPage
