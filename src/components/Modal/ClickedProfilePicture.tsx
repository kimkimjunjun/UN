import React, { useState } from 'react'

interface ClickedProfilePictureProps {
    onClose: () => void
    onFileSelect: (file: File) => void
}

const ClickedProfilePicture: React.FC<ClickedProfilePictureProps> = ({
    onClose,
    onFileSelect
}) => {
    const [selectedFile, setSelectedFile] = useState<File | null>(null)

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0]
            setSelectedFile(file)
            onFileSelect(file)
        }
    }

    const handleRegister = () => {
        if (selectedFile) {
            // 파일 업로드 로직 추가
            console.log('파일 업로드:', selectedFile)
            onClose() // 모달 닫기
        }
    }

    const handleCancel = () => {
        onClose() // 모달 닫기
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* 블러 처리된 배경 */}
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

            {/* 모달 컨텐츠 */}
            <div className="bg-neutral-dark-gray relative flex w-[400px] flex-col items-center space-y-4 rounded-lg p-8">
                <h2 className="text-xl font-bold text-white">사진 등록하기</h2>

                <div className="flex w-full items-center">
                    <label className="flex-1 cursor-pointer rounded-l-lg bg-black p-2 text-white">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                        />
                        <span>
                            {selectedFile
                                ? selectedFile.name
                                : '+ 프로필에 사용할 사진을 업로드해주세요.'}
                        </span>
                    </label>
                </div>

                <div className="flex w-full gap-4">
                    <button
                        onClick={handleCancel}
                        className="flex-1 rounded-lg bg-gray-500 py-3 text-white"
                    >
                        취소
                    </button>
                    <button
                        onClick={handleRegister}
                        className="bg-brand-yellow flex-1 rounded-lg py-3 text-white"
                    >
                        등록하기
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ClickedProfilePicture
