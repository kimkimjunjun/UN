import { useQuery } from '@tanstack/react-query'
import {
    getMyProfileInfo,
    logout,
    signout
} from '@/modules/Main/services/mainService.ts'

export const useMypagePage = () => {
    const { data: myProfile } = useQuery({
        queryKey: ['urMain', 'members', 'me'],
        queryFn: () => getMyProfileInfo()
    })

    const handleLogout = async () => {
        try {
            await logout()
        } catch {
            alert('로그아웃에 실패했습니다.')
        }
    }
    const handleSignout = async () => {
        if (!window.confirm('정말로 회원탈퇴 하시겠습니까?')) return false
        try {
            await signout()
        } catch {
            alert('회원탈퇴에 실패했습니다.')
        }
    }

    return {
        myProfile,
        logout: handleLogout,
        signout: handleSignout
    }
}
