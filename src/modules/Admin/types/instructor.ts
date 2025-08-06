export interface InstructorListResponse {
    content: InstructorItem[]
    page: {
        size: number
        number: number
        totalElements: number
        totalPages: number
    }
}

export interface InstructorItem {
    creatorId: number
    name: string
    status: null | string
    createdAt: string
    updatedAt: string
}
