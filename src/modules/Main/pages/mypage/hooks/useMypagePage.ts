import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
    deleteAccount,
    fetchPreviewUsage,
    getMyProfileInfo,
    logout,
    modifyNickname,
    modifyProfile,
    MyProfile,
    uploadProfileImage,
    UrProfileImage
} from '@/modules/Main/services/mainService.ts'
import { useAuthStore } from '@/store/authStore'
import { AxiosError } from 'axios'

const modifyNicknameApi = async (nickname: string): Promise<void> => {
    return modifyNickname(nickname)
}

const previewUsageApi = async () => {
    return fetchPreviewUsage()
}

const modifyProfileApi = async ({
    imageId,
    extension
}: UrProfileImage): Promise<void> => {
    return modifyProfile({ imageId, extension })
}

const uploadProfileImageApi = async (file: File): Promise<UrProfileImage> => {
    return uploadProfileImage(file)
}

export const useMypagePage = () => {
    const queryClient = useQueryClient()

    const { data: myProfile } = useQuery<
        MyProfile,
        AxiosError<{ code: number }>
    >({
        queryKey: ['urMain', 'members', 'me'],
        queryFn: async () => {
            try {
                return await getMyProfileInfo()
            } catch (err) {
                const error = err as AxiosError<{ code: number }>
                const code = error?.response?.data?.code
                if (code) {
                    useAuthStore.getState().logout()
                }
                throw err
            }
        }
    })

    const { mutateAsync: modifyNickname } = useMutation<void, Error, string>({
        mutationFn: modifyNicknameApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['urMain', 'members', 'me']
            })
        }
    })

    const { mutateAsync: modifyProfile } = useMutation<
        void,
        Error,
        UrProfileImage
    >({
        mutationFn: modifyProfileApi,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['urMain', 'members', 'me']
            })
        }
    })

    const { mutateAsync: uploadImage } = useMutation<
        UrProfileImage,
        Error,
        File
    >({
        mutationFn: uploadProfileImageApi
    })

    const { data: previewUsage } = useQuery({
        queryKey: ['urMain', 'members', 'previewUsage'],
        queryFn: previewUsageApi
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
        previewUsage,
        modifyNickname,
        modifyProfile,
        uploadImage,
        logout: handleLogout,
        deleteAccount: handleDeleteAccount
    }
}
