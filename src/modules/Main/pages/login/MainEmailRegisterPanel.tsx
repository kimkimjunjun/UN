import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText.tsx'
import { UrButton } from '@/components/unretired/UrButton.tsx'
import UrIcon from '@/components/unretired/UrIcon.tsx'
import * as Separator from '@radix-ui/react-separator'
import { UrTextField } from '@/components/unretired/UrTextField'
import { basicSignupRequest } from '@/services/authService'
import { TosAgreements } from './MainTosPanel'
import { useState } from 'react'

type EmailRegister = {
    email: string
    password: string
    confirmPassword: string
}

type MainEmailRegisterPanelProps = {
    onKakaoClick: () => void
    handleNextClick: () => void
    currTos: TosAgreements
    authStoreLogin: (accessToken: string, refreshToken: string) => void
}

export const MainEmailRegisterPanel = ({
    onKakaoClick,
    handleNextClick,
    currTos,
    authStoreLogin
}: MainEmailRegisterPanelProps) => {
    const [form, setForm] = useState<EmailRegister>({
        email: '',
        password: '',
        confirmPassword: ''
    })

    const [errors, setErrors] = useState<EmailRegister>({
        email: '',
        password: '',
        confirmPassword: ''
    })

    const validate = () => {
        let valid = true
        const newErrors = { email: '', password: '', confirmPassword: '' }
        if (!form.email || !form.email.includes('@')) {
            newErrors.email = '이메일을 입력해 주세요.'
            valid = false
        }

        if (!form.password) {
            newErrors.password =
                '연속 숫자 제외 영문 소문자와 특수문자로 조합해 주세요.'
            valid = false
        }
        /* 비밀번호 validation */
        if (hasSequentialNumber(form.password, 3)) {
            newErrors.password = '비밀번호에 연속된 숫자를 포함할 수 없습니다.'
            valid = false
        }
        if (!/[a-z]/.test(form.password)) {
            newErrors.password = '비밀번호에 영문 소문자를 포함해야 합니다.'
            valid = false
        }
        if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+/.test(form.password)) {
            newErrors.password = '비밀번호에 특수문자를 포함해야 합니다.'
            valid = false
        }

        if (form.password !== form.confirmPassword) {
            newErrors.confirmPassword =
                '입력한 비밀번호와 동일한 비밀번호로 입력해 주세요.'
            valid = false
        }
        setErrors(newErrors)
        return valid
    }

    const handleChange = (field: keyof EmailRegister) => (value: string) => {
        setForm((prev) => ({
            ...prev,
            [field]: value
        }))
        setErrors((prev) => ({
            ...prev,
            [field]: ''
        }))
    }

    const handleSignup = async () => {
        if (!validate()) return

        const response = await basicSignupRequest(
            form.email,
            form.password,
            form.email,
            form.email,
            'deviceId',
            currTos
        )
        if (!response) return
        authStoreLogin(response.accessToken, response.refreshToken)

        handleNextClick()
    }

    const hasSequentialNumber = (password: string, length: 3): boolean => {
        for (let i = 0; i <= password.length - length; i++) {
            const slice = password.slice(i, i + length)
            if (/^\d+$/.test(slice)) {
                const nums = slice.split('').map(Number)
                let isSequential = true
                for (let j = 1; j < nums.length; j++) {
                    if (nums[j] !== nums[j - 1] + 1) {
                        isSequential = false
                        break
                    }
                }
                if (isSequential) return true
            }
        }
        return false
    }

    return (
        <div className="bg-ur-gray-scale-150 flex h-[740px] w-full max-w-[460px] flex-col justify-center gap-[24px] rounded-[12px] px-[32px] py-[24px]">
            <div className="flex flex-col">
                <UrText
                    text={'회원가입'}
                    variant={'title-s'}
                    className={`text-ur-gray-scale-900 w-full whitespace-pre-line`}
                />
            </div>

            <Separator.Root className="bg-ur-gray-scale-300 h-px w-full" />

            <div className="flex flex-col items-start gap-[32px]">
                <div className="flex w-full flex-col items-start gap-[16px]">
                    <UrTextField
                        label="이메일"
                        labelVariant="body-m"
                        radius="lg"
                        value={form.email}
                        onChange={handleChange('email')}
                        type="email"
                        placeholder={'이메일을 입력해 주세요.'}
                        error={errors.email}
                    />
                    <UrTextField
                        label="비밀번호"
                        labelVariant="body-m"
                        radius="lg"
                        value={form.password}
                        onChange={handleChange('password')}
                        type="password"
                        placeholder={
                            '연속 숫자 제외 영문 소문자와 특수문자로 조합해 주세요.'
                        }
                        error={errors.password}
                    />
                    <UrTextField
                        label="비밀번호 확인"
                        labelVariant="body-m"
                        radius="lg"
                        value={form.confirmPassword}
                        onChange={handleChange('confirmPassword')}
                        type="password"
                        placeholder={
                            '입력한 비밀번호와 동일한 비밀번호로 입력해 주세요.'
                        }
                        error={errors.confirmPassword}
                    />
                </div>
                {/* <div className="grid grid-cols-2 gap-x-[12px] gap-y-[16px]">
                    {mainCategories.map((category) => (
                        <UrButton
                            key={category.mainCategoryId}
                            text={category.name}
                            textVariant="title-xs"
                            className={twMerge(
                                'text-ur-gray-scale-100 h-[52px] rounded-[100px] px-[24px] py-[12px] focus:border-none',
                                selectedCategoryIds.includes(
                                    category.mainCategoryId
                                )
                                    ? 'bg-ur-primary'
                                    : 'bg-ur-gray-scale-500'
                            )}
                            onClick={() =>
                                handleCategoryClick(category.mainCategoryId)
                            }
                        />
                    ))}
                </div> */}
            </div>

            <UrButton
                text="다음"
                className={twMerge(
                    'bg-ur-secondary disabled:text-ur-gray-scale-100 h-[56px] rounded-[16px] px-[16px] py-[8px]'
                )}
                onClick={handleSignup}
            />
            <Separator.Root className="bg-ur-gray-scale-300 h-px w-full" />

            <div className="flex flex-col items-center justify-end gap-[16px]">
                <UrText
                    text={'10초만에 간편하게 로그인하기'}
                    variant={'body-m'}
                    className={`text-ur-gray-scale-850 text-center whitespace-pre-line`}
                ></UrText>
                <UrButton
                    className={`text-ur-black-85 relative h-[55px] w-full rounded-[16px] bg-[#FEE500] px-[16px] py-[8px] active:opacity-60`}
                    variant={'solid-ghost'}
                    text={'카카오 로그인'}
                    textVariant="title-xs"
                    leading={
                        <UrIcon
                            name="kakao_icon"
                            size={20}
                            className="absolute left-[36px]"
                        />
                    }
                    onClick={onKakaoClick}
                />
            </div>
        </div>
    )
}
