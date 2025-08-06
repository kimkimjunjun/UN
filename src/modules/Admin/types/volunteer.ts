export interface InstructorVolunteerListResponse {
    content: InstructorVolunteerItem[]
    page: {
        size: number
        number: number
        totalElements: number
        totalPages: number
    }
}

export interface InstructorVolunteerItem {
    creatorId: number
    name: string
    status: null | string
    createdAt: string
    updatedAt: string
}
