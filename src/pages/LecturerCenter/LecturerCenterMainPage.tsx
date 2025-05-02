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
                description="이 작업은 되돌릴 수 없습니다. 정말로 삭제하시겠습니까?"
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
                <div className="text-gray-700 dark:text-gray-300">
                    선택하신 항목이 영구 삭제됩니다.
                </div>
            </UrModal>
        </div>
    )
}

export default LecturerCenterMainPage
