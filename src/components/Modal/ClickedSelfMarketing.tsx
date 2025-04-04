import React, { useState } from 'react'
import useUrlStore from '../../store/useUrlStore'

interface ClickedSelfMarketingProps {
    onClose: () => void
}

const ClickedSelfMarketing: React.FC<ClickedSelfMarketingProps> = ({
    onClose
}) => {
    const [inputValue, setInputValue] = useState('')
    const [tempUrls, setTempUrls] = useState<string[]>([])
    const { addUrl } = useUrlStore()

    const handleAddUrl = () => {
        if (inputValue) {
            setTempUrls([...tempUrls, inputValue])
            setInputValue('')
        }
    }

    const handleDeleteUrl = (index: number) => {
        setTempUrls(tempUrls.filter((_, i) => i !== index))
    }

    const handleComplete = () => {
        tempUrls.forEach((url) => addUrl(url))
        onClose() // 모달 닫기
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
                <h2 className="text-xl font-bold text-white">URL 등록하기</h2>

                <div className="flex w-full">
                    <input
                        type="text"
                        placeholder="사이트의 URL을 입력하세요."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        className="flex-1 rounded-lg bg-black p-2 text-white"
                    />
                    <button
                        onClick={handleAddUrl}
                        className="relative left-[10px] rounded-r-lg bg-blue-500 px-4 text-white"
                    >
                        추가
                    </button>
                </div>

                <div className="w-full space-y-2">
                    {tempUrls.map((url, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between"
                        >
                            <span className="text-white">{url}</span>
                            <button
                                onClick={() => handleDeleteUrl(index)}
                                className="text-neutral-light-gray rounded-lg bg-transparent p-2"
                            >
                                x
                            </button>
                        </div>
                    ))}
                </div>

                <div className="flex w-full gap-4">
                    <button
                        onClick={handleCancel}
                        className="flex-1 rounded-lg bg-gray-500 py-3 text-white"
                    >
                        취소
                    </button>
                    <button
                        onClick={handleComplete}
                        className="bg-brand-yellow flex-1 rounded-lg py-3 text-white"
                    >
                        완료
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ClickedSelfMarketing
