import { UrText } from '@/components/unretired/UrText.tsx'
import { UrButton } from '@/components/unretired/UrButton.tsx'
import { UrTextField } from '@/components/unretired/UrTextField.tsx'
import { useState } from 'react'
import UrIcon from '@/components/unretired/UrIcon.tsx'

export const LecturerCenterAnnouncementsPage = () => {
    const [searchQuery, setSearchQuery] = useState('')
    const username = '지원자' // TODO: Temp name
    return (
        <div className={`flex flex-row`}>
            <div className={`flex w-[286px] flex-col gap-[24px]`}>
                <UrText
                    variant={'heading-l'}
                    text={`안녕하세요, ${username}님`}
                />
                <UrText
                    variant={'title-m'}
                    text={`아래 강사 지원하기를 눌러 기본정보를 작성해주세요.`}
                />
                <UrButton variant={'solid-primary'} text={'강사 지원하기'} />
            </div>
            <div className={`flex flex-1 flex-row px-[24px]`}>
                <UrTextField
                    value={searchQuery}
                    onChange={setSearchQuery}
                    placeholder={'검색어를 입력해주세요.'}
                    trailing={<UrIcon name={'MdSearch'} />}
                />
            </div>
        </div>
    )
}
