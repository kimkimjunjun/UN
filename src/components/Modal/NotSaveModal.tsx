import React from 'react'

interface NotSaveModalProps {
    isOpen: boolean
    onClose: () => void
    onConfirm: () => void
}

const NotSaveModal: React.FC<NotSaveModalProps> = ({
    isOpen,
    onClose,
    onConfirm
}) => {
    if (!isOpen) return null

    return (
        // 모달 배경 (블러 처리)
        <div className="fixed inset-0 z-100 flex items-center justify-center">
            {/* 블러 처리된 오버레이 */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* 모달 컨텐츠 */}
            <div className="relative flex w-[400px] flex-col items-center space-y-6 rounded-lg bg-white p-8">
                {/* 경고 아이콘 */}
                <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-red-500">
                    <span className="text-2xl font-bold text-red-500">!</span>
                </div>

                {/* 모달 텍스트 */}
                <div className="space-y-2 text-center text-black">
                    <p className="text-lg">
                        입력하신 정보가 저장되지 않았습니다.
                    </p>
                    <p className="text-lg">
                        정말 다른 페이지로 이동하시겠습니까?
                    </p>
                </div>

                {/* 버튼 그룹 */}
                <div className="flex w-full gap-4">
                    <button
                        onClick={onClose}
                        className="bg-neutral-gray hover:bg-neutral-gray/80 flex-1 rounded-lg py-3 text-white transition-colors"
                    >
                        아니오
                    </button>
                    <button
                        onClick={onConfirm}
                        className="bg-brand-yellow hover:bg-brand-yellow/80 flex-1 rounded-lg py-3 text-white transition-colors"
                    >
                        예
                    </button>
                </div>
            </div>
        </div>
    )
}

export default NotSaveModal
