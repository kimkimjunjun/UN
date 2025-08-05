import { useState } from 'react'
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious
} from '../ui/pagination'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'

const TOTAL_PAGES = 22

export const UrPagination = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const [query, setQuery] = useSearchParams()
    const [currentPage, setCurrentPage] = useState(() => {
        const pageNum = query.get('page') || '1'
        return parseInt(pageNum)
    })

    const goToPage = (page: number) => {
        if (page >= 1 && page <= TOTAL_PAGES) {
            setCurrentPage(page)
            navigate(`${location.pathname}?page=${page}`)
        }
    }

    const getVisiblePages = (): (number | string)[] => {
        const pages: (number | string)[] = []

        if (TOTAL_PAGES <= 8) {
            for (let i = 1; i <= TOTAL_PAGES; i++) {
                pages.push(i)
            }
            return pages
        }

        if (currentPage <= 4) {
            pages.push(1, 2, 3, 4, 5, 6, 'ellipsis', TOTAL_PAGES)
        } else if (currentPage >= TOTAL_PAGES - 3) {
            pages.push(1, 'ellipsis')
            for (let i = TOTAL_PAGES - 5; i <= TOTAL_PAGES; i++) {
                pages.push(i)
            }
        } else {
            pages.push(1, 'ellipsis')
            for (let i = currentPage - 2; i <= currentPage + 2; i++) {
                pages.push(i)
            }
            pages.push('ellipsis', TOTAL_PAGES)
        }

        return pages
    }

    const visiblePages = getVisiblePages()

    return (
        <Pagination>
            <PaginationContent>
                {/* 이전 버튼 */}
                <PaginationItem>
                    <PaginationPrevious
                        onClick={() => goToPage(currentPage - 1)}
                        className="cursor-pointer"
                    >
                        <ChevronLeftIcon className="h-4 w-4" />
                    </PaginationPrevious>
                </PaginationItem>

                {/* 숫자 / ellipsis */}
                {visiblePages.map((page, idx) => (
                    <PaginationItem key={idx}>
                        {typeof page === 'number' ? (
                            <PaginationLink
                                isActive={page === currentPage}
                                className={
                                    page === currentPage
                                        ? 'rounded-full bg-orange-500 text-white'
                                        : ''
                                }
                                onClick={() => goToPage(page)}
                            >
                                {page}
                            </PaginationLink>
                        ) : (
                            <PaginationEllipsis />
                        )}
                    </PaginationItem>
                ))}

                {/* 다음 버튼 */}
                <PaginationItem>
                    <PaginationNext
                        onClick={() => goToPage(currentPage + 1)}
                        className="cursor-pointer"
                    >
                        <ChevronRightIcon className="h-4 w-4" />
                    </PaginationNext>
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    )
}
