import { useMutation, useQueryClient } from '@tanstack/react-query'
import { modifyNickname } from '../services/mainService'

export const useModifyNickname = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (nickname: string) => modifyNickname(nickname),
        onSuccess: () => {
            // 프로필 정보를 캐시에서 업데이트
            queryClient.invalidateQueries({ queryKey: ['profile'] })
        }
    })
}
