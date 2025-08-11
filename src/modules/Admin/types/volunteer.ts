export interface VolunteerListResponse {
    content: VolunteerItem[]
    page: {
        size: number
        number: number
        totalElements: number
        totalPages: number
    }
}

export interface VolunteerItem {
    creatorId: number
    name: string
    mainTitle?: string
    status: null | string
    createdAt: string
    updatedAt: string
}

export interface VolunteerDetailResponse {
    creatorId: number
    name: string
    job: string
    phoneNumber: string
    email: string
    birthDate: string
    content: string
    portfolioUrls: string[]
    joinPath: string
    joinPathEtc: string
    mainCategory: {
        createdAt: string
        updatedAt: string
        id: number
        image: string
        name: string
        sequence: number
    }
    profileUrl: string
    descriptions: [
        {
            title: string
            message: string
        }
    ]
}
