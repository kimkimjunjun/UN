import { UrButton } from '@/components/unretired/UrButton'
import { UrChip } from '@/components/unretired/UrChip'
import UrIcon from '@/components/unretired/UrIcon'
import UrModal from '@/components/unretired/UrModal'
import UrPopupModal from '@/components/unretired/UrPopupModal'
import { UrText } from '@/components/unretired/UrText'
import { UrTextArea } from '@/components/unretired/UrTextArea'
import { UrTextField } from '@/components/unretired/UrTextField'
import { useEffect, useState } from 'react'

type MainCategory = {
    mainCategoryId: number
    name: string
    imageUrl: string
}

const LecturerCenterMainPage = () => {
    const [searchQuery, setSearchQuery] = useState('')
    const username = '지원자'
    const [isOpenModal, setIsOpenModal] = useState(false)

    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [birthday, setBirthday] = useState('')
    const [selectedMainCategories, setSelectedMainCategories] =
        useState<number>(1)
    const [introduction, setIntroduction] = useState('')

    const onClickApplyLecturer = () => {
        // 모달창 띄우기
        // Modal 화면 띄우는 로직
        setIsOpenModal(true)
    }

    const [mainCategories, setMainCategories] = useState<MainCategory[]>([])

    useEffect(() => {
        const fetchMainCategories = async () => {
            const response = await fetch('/api/categories/main')
            const { mainCategories } = await response.json()
            console.log(mainCategories)
            setMainCategories(mainCategories)
        }
        fetchMainCategories()
    }, [])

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
                <div className="text-ur-gray-scale-900 dark:text-ur-white flex flex-col gap-[40px]">
                    <div className="flex flex-col gap-[24px]">
                        <div>
                            <UrText text="지원자 정보" variant="title-m" />
                            <UrText
                                text="*"
                                variant="title-m"
                                className="text-ur-error"
                            />
                        </div>
                        <div className="flex flex-row gap-[16px]">
                            <UrTextField
                                label="이름"
                                value={name}
                                type="text"
                                onChange={setName}
                                placeholder={'이름을 입력해 주세요.'}
                            />
                            <UrTextField
                                label="연락처"
                                value={phone}
                                type="text"
                                onChange={setPhone}
                                placeholder={'연락처를 입력해 주세요.'}
                            />
                        </div>
                        <div className="flex flex-row gap-[16px]">
                            <UrTextField
                                label="이메일"
                                value={email}
                                type="email"
                                onChange={setEmail}
                                placeholder={'이메일을 입력해 주세요.'}
                            />
                            <UrTextField
                                label="생년월일"
                                value={birthday}
                                type="text"
                                onChange={setBirthday}
                                placeholder={'생년월일을 입력해 주세요.'}
                            />
                        </div>
                    </div>
                    <div className="flex flex-col gap-[24px]">
                        <div>
                            <UrText text="지원분야" variant="title-m" />
                            <UrText
                                text="*"
                                variant="title-m"
                                className="text-ur-error"
                            />
                        </div>
                        <div className="flex flex-row flex-wrap gap-[12px]">
                            {Array.from(mainCategories).map((category) => (
                                <>
                                    <UrChip
                                        key={category.mainCategoryId}
                                        text={category.name}
                                        size="lg"
                                        className={`text-ur-gray-scale-100 h-[48px] rounded-[100px] px-[24px] py-[12px] ${category.mainCategoryId === selectedMainCategories ? 'bg-ur-secondary' : 'bg-ur-gray-scale-500'}`}
                                        onClick={() =>
                                            setSelectedMainCategories(
                                                category.mainCategoryId
                                            )
                                        }
                                    />
                                </>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col gap-[24px]">
                        <div className="flex flex-col gap-[4px]">
                            <div className="flex flex-row">
                                <UrText text="전문가 소개" variant="title-m" />
                                <UrText
                                    text="*"
                                    variant="title-m"
                                    className="text-ur-error"
                                />
                            </div>
                            <div className="flex flex-col">
                                <UrText
                                    text="본인이 전문성을 갖춘 분야, 오랫동안 경험한 일,"
                                    variant="body-xl"
                                />
                                <UrText
                                    text="또는 다른 사람들에게 알려주고 싶은 지식이 있다면 자유롭게 작성해 주세요."
                                    variant="body-xl"
                                />
                                <UrText
                                    text="관련 분야의 경력과 본인만의 노하우가 있다면 합격률이 올라갑니다."
                                    variant="body-xl"
                                />
                            </div>
                        </div>
                        <div className="flex flex-row flex-wrap gap-[12px]">
                            <UrTextArea
                                value={introduction}
                                onChange={setIntroduction}
                                maxLength={1000}
                                placeholder={
                                    '내용이 상세할수록 합격률이 올라갑니다!'
                                }
                                className={`min-h-[160px]`}
                            />
                        </div>
                    </div>
                </div>
            </UrModal>
        </div>
    )
}

export default LecturerCenterMainPage
