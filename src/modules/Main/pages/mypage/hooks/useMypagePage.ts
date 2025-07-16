import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
    getMyProfileInfo,
    logout,
    deleteAccount,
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
        } catch (error) {
            console.error(error)
        }
    }
    const handleDeleteAccount = async (reason: string, detail: string) => {
        try {
            await deleteAccount(reason, detail)
            return true
        } catch {
            return false
        }
    }

    return {
        myProfile,
        modifyNickname,
        logout: handleLogout,
        delteAccount: handleDeleteAccount
    }
}
