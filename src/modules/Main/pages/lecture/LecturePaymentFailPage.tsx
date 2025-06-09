import { UrButton } from '@/components/unretired/UrButton'
import { UrText } from '@/components/unretired/UrText'
import UrPopupModal from '@/components/unretired/UrPopupModal'
import PayFailImg from '@assets/images/payfail.svg'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const LecturePaymentFailPage = () => {
    const navigate = useNavigate()
    const [isCopied, setIsCopied] = useState(false)
    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText('support@unretired.co.kr')
            setIsCopied(true)
        } catch (err) {
            console.error('이메일 복사에 실패했습니다:', err)
        }
    }
    return (
        <div className="bg-ur-gray-scale-150 h-full w-full">
            <div className="mx-auto flex h-full min-h-[812px] w-full max-w-[600px] flex-col items-center justify-center gap-[80px]">
                <div className="flex h-fit w-full max-w-[400px] flex-col items-center justify-center gap-[16px]">
                    <img src={PayFailImg} className="h-[48px] w-[48px]" />
                    <UrText
                        text="비정상 결제 접근 시도"
                        className="text-ur-orange-scale-900 h-[36px] w-full max-w-[400px] text-center"
                        variant="title-m"
                    />
                    <UrText
                        text={
                            '5회 초과 비정상적인 결제 시도가 감지되었습니다.\n결제를 원할 시 아래 고객센터로 연락주시길 바랍니다.'
                        }
                        className="text-ur-orange-scale-900 h-[48px] w-full max-w-[400px] text-center whitespace-pre-wrap"
                        variant="body-l"
                    />
                    <div className="flex h-[56px] w-full max-w-[400px] items-center justify-center">
                        <span className="text-ur-primary ur-text-body-l flex h-[48px] w-full max-w-[400px] items-center justify-center text-center whitespace-pre-wrap">
                            고객센터:{' '}
                            <span
                                className="cursor-pointer hover:opacity-80"
                                onClick={handleCopyEmail}
                            >
                                support@unretired.co.kr
                            </span>
                        </span>
                    </div>
                </div>
                <UrButton
                    text="메인으로 이동"
                    className="h-[50px] w-full max-w-[400px] rounded-[12px]"
                    textVariant="title-xs"
                    onClick={() => {
                        navigate(`/main`)
                    }}
                />
            </div>
            <UrPopupModal
                open={isCopied}
                onOpenChange={setIsCopied}
                title="이메일이 복사되었습니다"
                confirmText="확인"
                onConfirm={() => setIsCopied(false)}
            >
                <UrText
                    text="고객센터 이메일이 클립보드에 복사되었습니다."
                    variant="body-m"
                    className="text-ur-gray-scale-600"
                />
            </UrPopupModal>
        </div>
    )
}
