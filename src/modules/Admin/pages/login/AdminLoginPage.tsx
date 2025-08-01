import Logo from '@/assets/images/main/logo_ver2.svg'
import { UrButton } from '@/components/unretired/UrButton'
import { UrText } from '@/components/unretired/UrText'
import { UrTextField } from '@/components/unretired/UrTextField'
import { useState } from 'react'

type AdminLogin = {
    id: string
    password: string
}

export const AdminLoginPage = () => {
    const [form, setForm] = useState<AdminLogin>({
        id: '',
        password: ''
    })

    const [errors, setErrors] = useState<AdminLogin>({
        id: '',
        password: ''
    })

    const handleChange = (field: keyof AdminLogin) => (value: string) => {
        setForm((prev) => ({
            ...prev,
            [field]: value
        }))
        setErrors((prev) => ({
            ...prev,
            [field]: ''
        }))
    }

    // TODO: 로그인 실패 시 error msg setting
    const validate = () => {
        let valid = true
        const newErrors = { id: '', password: '' }
        if (!form.id) {
            newErrors.id = '아이디를 입력해 주세요.'
            valid = false
        }

        if (!form.password) {
            newErrors.password = '비밀번호를 입력해 주세요.'
            valid = false
        }

        setErrors(newErrors)
        return valid
    }

    return (
        <div className="my-[24px] flex w-full flex-col items-center justify-center gap-[32px]">
            <img src={Logo} alt="Logo" className="mx-auto w-[109px]" />
            <div className="flex flex-col items-center justify-center">
                <UrText text="관리자 로그인" variant="title-l" />
                <UrText text="관리자만 접속이 가능합니다." variant="body-l" />
            </div>
            <div className="flex w-[343px] flex-col items-start gap-[24px]">
                <UrTextField
                    label="아이디"
                    labelVariant="body-m"
                    radius="lg"
                    value={form.id}
                    onChange={handleChange('id')}
                    type="text"
                    placeholder={'부여받은 아이디를 입력해 주세요.'}
                    error={errors.id}
                />
                <UrTextField
                    label="비밀번호"
                    labelVariant="body-m"
                    radius="lg"
                    value={form.password}
                    onChange={handleChange('password')}
                    type="password"
                    placeholder={'부여받은 비밀번호를 입력해 주세요.'}
                    error={errors.password}
                />
                <UrButton text="로그인" className="w-full" />
            </div>
        </div>
    )
}
