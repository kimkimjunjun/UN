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
