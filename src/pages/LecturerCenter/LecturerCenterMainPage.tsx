import { UrButton } from '@/components/unretired/UrButton'
import UrIcon from '@/components/unretired/UrIcon'
import UrModal from '@/components/unretired/UrModal'
import UrPopupModal from '@/components/unretired/UrPopupModal'
import { UrText } from '@/components/unretired/UrText'
import { UrTextField } from '@/components/unretired/UrTextField'
import { useState } from 'react'

const LecturerCenterMainPage = () => {
    const [searchQuery, setSearchQuery] = useState('')
    const username = '지원자'
    const [isOpenModal, setIsOpenModal] = useState(false)

    const onClickApplyLecturer = () => {
        // 모달창 띄우기
        // Modal 화면 띄우는 로직
        setIsOpenModal(true)
    }

    return (
        <div className={`flex h-full w-full flex-row`}>
            <div className={`flex w-[286px] flex-col gap-[24px]`}>
                <div className={`flex flex-col`}>
                    <UrText variant={'heading-l'} text={`안녕하세요,`} />
                    <UrText variant={'heading-l'} text={`${username}님.`} />
                </div>
                <UrText
                    variant={'title-m'}
                    text={`좌측아래 지원하기를 눌러 기본정보를 작성해주세요.`}
                />
                <UrButton
                    variant={'solid-primary'}
                    text={'강사 지원하기'}
                    className={`h-[50px] w-fit px-[32px] py-[12px]`}
                    onClick={onClickApplyLecturer}
                />
            </div>
            <div className={`flex flex-1 flex-row px-[24px]`}>
                <UrTextField
                    value={searchQuery}
                    onChange={setSearchQuery}
                    placeholder={'검색어를 입력해주세요.'}
                    trailing={<UrIcon name={'MdSearch'} />}
                />
            </div>
            <UrModal
                open={isOpenModal}
                onOpenChange={setIsOpenModal}
                title="안녕하세요! 이름님."
                description={
                    <div className={`flex flex-col gap-[8px]`}>
                        <div className="flex flex-col">
                            <UrText
                                text="Un:Retired 강사가 되려면 몇 가지 정보가 필요합니다."
                                variant="body-xl"
                            />
                            <UrText
                                text="아래 정보를 기재해 주시면 운영진이 검토한 후"
                                variant="body-xl"
                            />
                            <UrText
                                text="메일을 통해 개별적으로 연락드리겠습니다."
                                variant="body-xl"
                            />
                        </div>
                        <UrText
                            text="*2025년 기준, 1975년생 이상만 지원 가능합니다."
                            variant="body-xl"
                            className="text-ur-error"
                        />
                    </div>
                }
                footer={
                    <>
                        <button
                            className="rounded bg-gray-200 px-4 py-2 hover:bg-gray-300"
                            onClick={() => setIsOpenModal(false)}
                        >
                            취소
                        </button>
                        <button
                            className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600"
                            onClick={() => setIsOpenModal(false)}
                        >
                            삭제
                        </button>
                    </>
                }
            >
                <div className="text-gray-900 dark:text-gray-300">
                    내용입니다.
                </div>
            </UrModal>
        </div>
    )
}

export default LecturerCenterMainPage
