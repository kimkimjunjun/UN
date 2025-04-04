import ClickedProfilePicture from '@/components/Modal/ClickedProfilePicture'
import React, { useState } from 'react'

const Speech_3: React.FC = () => {
    const [formData, setFormData] = useState({
        nickname: '',
        introduction: '',
        phone: '',
        email: ''
    })

    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [imageUrl, setImageUrl] = useState<string | null>(null)

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleFileSelect = (file: File) => {
        setSelectedFile(file)
        const url = URL.createObjectURL(file)
        setImageUrl(url)
    }

    return (
        <div className="flex-1 space-y-8 text-start">
            <h1 className="fontFamily-pretendard text-[34px] font-bold">
                강사 기본 정보
            </h1>

            {/* 프로필 이미지 */}
            <div className="space-y-2">
                <h2 className="fontFamily-pretendard text-[20px]">
                    프로필 이미지
                </h2>
                <div
                    className="bg-neutral-dark-gray hover:bg-neutral-gray flex h-[120px] w-[120px] cursor-pointer items-center justify-center rounded-full transition-all duration-300"
                    onClick={() => setIsProfileModalOpen(true)}
                >
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt="Profile"
                            className="h-full w-full rounded-full object-cover"
                        />
                    ) : (
                        <svg
                            width="40"
                            height="40"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            className="text-white"
                        >
                            <path
                                d="M12 5v14M5 12h14"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        </svg>
                    )}
                </div>
                {selectedFile && (
                    <span className="text-white">{selectedFile.name}</span>
                )}
            </div>

            {/* 강사 닉네임 */}
            <div className="space-y-2">
                <div className="flex flex-col items-start gap-4">
                    <h2 className="fontFamily-pretendard text-[20px]">
                        강사 닉네임
                    </h2>
                    <span className="text-[14px] text-white/50">
                        ex. 전문업체
                    </span>
                </div>
                <input
                    type="text"
                    name="nickname"
                    value={formData.nickname}
                    onChange={handleChange}
                    placeholder="닉네임 입력란"
                    className="bg-neutral-dark-gray w-full rounded-lg p-4 text-white"
                />
            </div>

            {/* 강사 소개 */}
            <div className="space-y-2">
                <h2 className="fontFamily-pretendard text-[20px]">강사 소개</h2>
                <p className="text-[14px] text-white/50">
                    자기소개를 작성해주세요. 경력 및 수상경력도 기재해주세요.
                </p>
                <textarea
                    name="introduction"
                    value={formData.introduction}
                    onChange={handleChange}
                    placeholder="자기소개 입력란 (최대 1000자)"
                    className="bg-neutral-dark-gray h-[120px] w-full rounded-lg p-4 text-white"
                />
            </div>

            {/* 연락처 (선택) */}
            <div className="space-y-2">
                <div className="flex flex-col items-start gap-2">
                    <h2 className="fontFamily-pretendard text-[20px]">
                        전화번호 (필수)
                    </h2>
                    <span className="text-[14px] text-white/50">
                        ex. 010-xxxx-xxxx
                    </span>
                </div>
                <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="전화번호 입력란"
                    className="bg-neutral-dark-gray w-full rounded-lg p-4 text-white"
                />
            </div>

            {/* 이메일 (선택) */}
            <div className="space-y-2">
                <div className="flex flex-col items-start gap-2">
                    <h2 className="fontFamily-pretendard text-[20px]">
                        이메일 (필수)
                    </h2>
                    <span className="text-[14px] text-white/50">
                        ex. xxxxx@gmail.com
                    </span>
                </div>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="이메일 입력란"
                    className="bg-neutral-dark-gray w-full rounded-lg p-4 text-white"
                />
            </div>

            {isProfileModalOpen && (
                <ClickedProfilePicture
                    onClose={() => setIsProfileModalOpen(false)}
                    onFileSelect={handleFileSelect}
                />
            )}
        </div>
    )
}

export default Speech_3
