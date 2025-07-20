import { useAuthStore } from '@/store/authStore.ts'
import { ReactNode, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import UrPopupModal from '../unretired/UrPopupModal'

interface MainProtectedRouteProps {
    children: ReactNode
}

export const MainProtectedRoute = ({ children }: MainProtectedRouteProps) => {
    const { isLoggedIn } = useAuthStore()
    const [showModal, setShowModal] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        if (!isLoggedIn) {
            setShowModal(true)
        }
    }, [isLoggedIn])

    const handleConfirm = () => {
        setShowModal(false)
        navigate('/main/login', { replace: true })
    }

    if (!isLoggedIn && showModal) {
        return (
            <UrPopupModal
                open={showModal}
                onOpenChange={() => {}} // Don't hide modal on interact outside or esc
                title="로그인 후에 이용해 주세요."
                confirmText="확인"
                onConfirm={handleConfirm}
                widthSize="w-[316px]"
                padding="p-[32px]"
            >
                <></>
            </UrPopupModal>
        )
    }

    return <>{children}</>
}
