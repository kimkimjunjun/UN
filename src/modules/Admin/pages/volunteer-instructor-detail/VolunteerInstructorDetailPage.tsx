import { UrButton } from '@/components/unretired/UrButton'
import UrIcon from '@/components/unretired/UrIcon'
import { UrText } from '@/components/unretired/UrText'
import { UrTextField } from '@/components/unretired/UrTextField'
import { Link, useNavigate, useParams } from 'react-router-dom'
import useGetVolunteerDetail from '../../services/useGetVolunteerDetail'
import UrPopupModal from '@/components/unretired/UrPopupModal'
import { useState } from 'react'
import { usePostVolunteerReject } from '../../services/usePostVolunteerReject'
import { usePostVolunteerApprove } from '../../services/usePostVolunteerApprove'

/** 강사 지원자 상세페이지 */
const VolunteerInstructorDetailPage = () => {
    const navigate = useNavigate()
    const param = useParams()

    const { data: detailData } = useGetVolunteerDetail({
        creatorId: Number(param.creatorId)
    })

    const [isReject, setIsReject] = useState(false)
    const [isApprove, setIsApprove] = useState(false)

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
        navigate(-1) // 브라우저 히스토리에서 한 단계 뒤로
    }

    // useEffect(() => {
    //     api.post('/api/creators', {
    //         name: '김태욱',
    //         phoneNumber: '010-1234-5678',
    //         email: 'taewok51615@gmail.com',
    //         birthDate: '1960-01-01',
    //         job: '호텔리어',
    //         categoryId: 3,
    //         introduction:
    //             '안녕하세요. 웨스틴 조선호텔 서울 지배인 김태욱입니다.',
    //         portfolioUrls: [],
    //         joinPath: null,
    //         joinPathEtc: null
    //     })
    //         .then((data) => console.log(data))
    //         .catch((err) => console.log(err))
    // }, [])

    const { mutate: reject } = usePostVolunteerReject({
        creatorId: Number(param.creatorId)
    })
    const { mutate: approve } = usePostVolunteerApprove({
        creatorId: Number(param.creatorId)
    })

    if (!detailData) {
        return null
    }

    return (
        <div className="flex w-full overflow-x-auto">
            <div className="mx-auto my-0 flex justify-center">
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
                                    className={`border-ur-gray-scale-550 bg-ur-gray-scale-400 flex h-12 w-[116px] items-center justify-center rounded-[100px] border ${category === detailData.mainCategory?.name ? 'bg-ur-secondary border-none' : ''}`}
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
                                value={detailData.name}
                            />
                            <UrTextField
                                onChange={() => null}
                                label="연락처"
                                value={detailData.phoneNumber}
                            />
                            <UrTextField
                                onChange={() => null}
                                label="이메일"
                                value={detailData.email}
                                type="email"
                            />
                            <UrTextField
                                onChange={() => null}
                                label="생년월일"
                                value={detailData.birthDate || ''}
                            />
                        </div>
                    </div>

                    {/* 전문가 소개 */}
                    <div>
                        <UrText text="전문가 소개" variant="title-s" />
                        <div>
                            <div className="border-ur-gray-scale-500 mt-6 rounded-xl border px-4 py-3 whitespace-pre-line">
                                <UrText
                                    text={detailData.content}
                                    variant="body-l"
                                />
                            </div>

                            <UrText
                                text={`${String(detailData.content.length)}/1000`}
                                variant="body-m"
                                className="text-ur-gray-scale-500 block text-end"
                            />
                        </div>
                    </div>

                    {/* 불합격, 합격 button */}
                    <div className="flex h-[50px] justify-between">
                        <UrButton
                            onClick={() => setIsReject(true)}
                            text="불합격"
                            className="bg-ur-red-scale-300 w-[200px]"
                        />
                        <UrButton
                            onClick={() => setIsApprove(true)}
                            text="지원서 합격"
                            className="w-[200px]"
                        />
                    </div>
                </div>

                {/* 이력링크 sidebar */}
                <div className="w-[416px] p-6">
                    <div className="bg-ur-gray-scale-200 flex flex-col gap-6 rounded-[10px] px-6 py-5">
                        <UrText text="이력 링크" />

                        <div className="flex flex-col gap-3">
                            {detailData.portfolioUrls.map((v, i) => (
                                <Link
                                    to={v}
                                    key={i}
                                    className="bg-ur-gray-scale-100 h-auto px-4 py-3 break-words whitespace-pre-line hover:underline"
                                >
                                    <UrText text={v} variant="body-l" />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <UrPopupModal
                open={isReject || isApprove}
                onOpenChange={isReject ? setIsReject : setIsApprove}
                title={
                    isReject
                        ? '지원서를 불합격 하기겠습니까?'
                        : '지원서를 합격처리 하시겠습니까?'
                }
                confirmText="확인"
                cancelText="취소"
                onConfirm={() => {
                    if (isReject) reject()
                    else approve()
                }}
                onCancel={() => {
                    setIsReject(false)
                    setIsApprove(false)
                }}
                widthSize="w-[332px]"
                padding="p-[40px]"
                isHideXBtn={true}
                cancelBtnClassName="h-[44px]"
                confirmBtnClassName="h-[44px] bg-ur-primary"
                textSize="title-xs"
            >
                <></>
            </UrPopupModal>
        </div>
    )
}

export default VolunteerInstructorDetailPage
