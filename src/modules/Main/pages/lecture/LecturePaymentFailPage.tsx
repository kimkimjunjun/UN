import { UrButton } from '@/components/unretired/UrButton'
import { UrText } from '@/components/unretired/UrText'
import PayFailImg from '@assets/images/payfail.svg'
import { useNavigate } from 'react-router-dom'

export const LecturePaymentFailPage = () => {
    const navigate = useNavigate()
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
                        <UrText
                            text={'고객센터: support@unretired.co.kr'}
                            className="text-ur-primary flex h-[48px] w-full max-w-[400px] items-center justify-center text-center whitespace-pre-wrap"
                            variant="body-l"
                        />
                    </div>
                </div>
                <UrButton
                    text="메인으로 이동"
                    className="h-[50px] w-full max-w-[400px] rounded-[12px]"
                    onClick={() => {
                        navigate(`/main`)
                    }}
                />
            </div>
        </div>
    )
}
