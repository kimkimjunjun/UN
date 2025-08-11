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
import { UrText } from './UrText'

// const TOTAL_PAGES = 22

interface UrPaginationProps {
    setCurrentPage: (page: number) => void
    currentPage: number
    TOTAL_PAGES: number
}
export const UrPagination = ({
    currentPage,
    setCurrentPage,
    TOTAL_PAGES
}: UrPaginationProps) => {
    const navigate = useNavigate()
    const location = useLocation()
    const [searchParams, setSearchParams] = useSearchParams();

    const goToPage = (page: number) => {
        if (page >= 1 && page <= TOTAL_PAGES) {
            const newSearchParams = new URLSearchParams();

            searchParams.forEach((value, key) => {
                if (key !== 'page') {
                    newSearchParams.set(key, value);
                }
            });

            newSearchParams.set('page', String(page));

            setSearchParams(newSearchParams);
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
        <Pagination className="w-full">
            <PaginationContent className="gap-0">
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
                                className="border-none shadow-none"
                                onClick={() => goToPage(page)}
                            >
                                <UrText
                                    text={String(page)}
                                    variant="body-m"
                                    className={`flex h-6 w-6 items-center justify-center ${page === currentPage
                                        ? 'rounded-full bg-orange-500 text-white'
                                        : ''
                                        }`}
                                ></UrText>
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
