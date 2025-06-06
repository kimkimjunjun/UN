import UrIcon from '@/components/unretired/UrIcon'
import { UrText } from '@/components/unretired/UrText'
import { useMypagePage } from './hooks/useMypagePage'
import { twMerge } from 'tailwind-merge'
import { UrTextField } from '@/components/unretired/UrTextField'
import { useState } from 'react'
import { UrButton } from '@/components/unretired/UrButton'
import { useNavigate } from 'react-router-dom'

export const MypageModifyNicknamePage = () => {
    const navigate = useNavigate()
    const { myProfile, modifyNickname } = useMypagePage()
    const [nickname, setNickname] = useState(myProfile?.nickname || '')

    const handleChangeProfileImage = () => {}

    const goBack = () => {
        navigate('/main/mypage')
    }
    const hanleModifyNickname = () => {
        modifyNickname(nickname)
        navigate(`/main/mypage`)
    }

    return (
        <div className="mx-auto flex h-[620px] min-h-[620px] w-full max-w-[680px] flex-col gap-[24px] pb-[40px]">
            <div className="flex h-[56px] flex-row items-center gap-[8px] py-[12px] pr-[48px] pl-[16px]">
                <UrIcon
                    name="prev_icon"
                    className="cursor-pointer"
                    onClick={goBack}
                />
                <UrText
                    text="닉네임 변경"
                    variant="title-s"
                    className="text-ur-gray-scale-900 mx-auto flex w-full flex-1 items-center justify-center"
                />
            </div>
            <div className="flex h-full flex-1 flex-col items-center justify-start gap-[24px]">
                <div className="relative mx-auto h-[80px] w-[80px]">
                    <img
                        src={
                            myProfile?.profileImageUrl
                                ? myProfile.profileImageUrl
                                : `https://dummyimage.com/300.png/000/fff&text=${myProfile?.nickname[0]}`
                        }
                        className={twMerge(
                            'absolute top-0 left-0 h-[80px] w-[80px] items-center rounded-[100px]'
                        )}
                        alt="사용자 프로필 이미지"
                    />
                    <div
                        className="bg-ur-grey-2 absolute right-0 bottom-0 flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded-[100px] border-[1px] border-white"
                        onClick={handleChangeProfileImage}
                    >
                        <UrIcon name="photo_icon" />
                    </div>
                </div>
                <div>
                    <UrTextField
                        label="닉네임"
                        labelVariant="body-m"
                        labelStyle="text-ur-gray-scale-900"
                        value={nickname}
                        onChange={setNickname}
                        className="max-w-[343px]"
                        placeholder="닉네임을 입력해주세요"
                    />
                    <UrText
                        text="닉네임은 공백 없이 한글, 영문, 숫자 포함 10자만 입력해 주세요."
                        variant="body-m"
                        className="text-ur-gray-scale-600"
                    />
                </div>
            </div>
            <UrButton
                textVariant="title-xs"
                className="bg-ur-secondary mx-auto h-[44px] w-[343px] rounded-[12px] px-[24px] py-[12px]"
                text="변경"
                onClick={hanleModifyNickname}
            />
        </div>
    )
}
