type UrUser = {
    memberId: number
    nickname: string
    email: string
    profileImageUrl: string
    isRegisteredPreference: boolean
}
export const fetchUserData = async () => {
    // const response = await api.get<UrUser>('/api/members/me')
    // return response.data

    // TODO: Temp for dev
    return {
        memberId: 0,
        nickname: '가나다',
        email: 'abc@abc.com',
        profileImageUrl: '',
        isRegisteredPreference: false
    } as UrUser
}

type UrApprovalStatus = {
    stage: number
}

export const fetchApprovalStatus = async () => {
    //TODO: Temp for dev
    return {
        stage: 2
    } as UrApprovalStatus
}

type UrCourse = {
    id: string
    type: 'short' | 'long'
    submittedDate: string
}
export const fetchMyCourses = async () => {
    //TODO: Temp for dev
    const generateRandomCourses = (numCourses: number) => {
        const toReturn: UrCourse[] = []
        for (let i = 0; i < numCourses; i++) {
            const rand = Math.random()
            const type = rand <= 0.5 ? 'short' : 'long'
            toReturn.push({
                id: `${rand}`,
                type: type,
                submittedDate: `2025.12.24`
            })
        }
        return toReturn
    }
    return generateRandomCourses(getRandomInt(3, 5))
}

const getRandomInt = (min: number, max: number) => {
    const lower = Math.ceil(min)
    const upper = Math.floor(max)
    return Math.floor(Math.random() * (upper - lower + 1)) + lower
}
