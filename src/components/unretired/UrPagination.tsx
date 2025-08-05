import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious
} from '../ui/pagination'

export const UrPagination = () => {
    return (
        <Pagination>
            <PaginationContent>
                <PaginationItem>
                    <PaginationPrevious>
                        <ChevronLeftIcon className="h-4 w-4" />
                    </PaginationPrevious>
                </PaginationItem>

                {/* Pages */}
                {[1, 2, 3, 4, 5, 6].map((page, idx) => (
                    <PaginationItem key={page}>
                        <PaginationLink
                            isActive={page === 1}
                            className={
                                page === 1
                                    ? 'rounded-full bg-orange-500 text-white'
                                    : ''
                            }
                            href={`?page=${page}`}
                        >
                            {page}
                        </PaginationLink>
                    </PaginationItem>
                ))}

                <PaginationItem>
                    <PaginationEllipsis />
                </PaginationItem>

                <PaginationItem>
                    <PaginationLink href="?page=78">78</PaginationLink>
                </PaginationItem>

                <PaginationItem>
                    <PaginationNext>
                        <ChevronRightIcon className="h-4 w-4" />
                    </PaginationNext>
                </PaginationItem>
            </PaginationContent>
        </Pagination>
    )
}
