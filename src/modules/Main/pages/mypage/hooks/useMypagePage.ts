import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
    getMyProfileInfo,
    logout,
    signout,
    modifyNickname
} from '@/modules/Main/services/mainService.ts'

const modifyNicknameApi = async (nickname: string): Promise<void> => {
    return modifyNickname(nickname)
}

export const useMypagePage = () => {
    const queryClient = useQueryClient()

    const { data: myProfile } = useQuery({
        queryKey: ['urMain', 'members', 'me'],
        queryFn: () => getMyProfileInfo()
    })

    const { mutateAsync: modifyNickname } = useMutation<void, Error, string>({
        mutationFn: modifyNicknameApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['urMain', 'members', 'me']
            })
        }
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
            return true
        } catch {
            alert('회원탈퇴에 실패했습니다.')
            return false
        }
    }

    return {
        myProfile,
        modifyNickname,
        logout: handleLogout,
        signout: handleSignout
    }
}
