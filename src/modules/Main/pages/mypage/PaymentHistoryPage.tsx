import { twMerge } from 'tailwind-merge'
import { UrText } from '@/components/unretired/UrText'
import UrIcon from '@/components/unretired/UrIcon'
import { useNavigate } from 'react-router-dom'

const DUMMY_PAYMENT_HISTORY = [
    {
        date: '05. 14 11:30',
        courseName: '강남 3구 영여유치원 설립자의 필살 전략',
        paymentId: 'PH23960H',
        amount: '28,600',
        refundRequest: '환불 요청',
        paymentStatus: '결제 완료'
    },
    {
        date: '05. 14 11:30',
        courseName: '강남 3구 영여유치원 설립자의 필살 전략',
        paymentId: 'PH23960H',
        amount: '28,600',
        refundRequest: '환불 불가',
        paymentStatus: '환불 반려'
    },
    {
        date: '05. 14 11:30',
        courseName: '강남 3구 영여유치원 설립자의 필살 전략',
        paymentId: 'PH23960H',
        amount: '28,600',
        refundRequest: '환불 불가',
        paymentStatus: '환불 완료'
    },
    {
        date: '05. 14 11:30',
        courseName: '강남 3구 영여유치원 설립자의 필살 전략',
        paymentId: 'PH23960H',
        amount: '28,600',
        refundRequest: '환불 불가',
        paymentStatus: '결제 완료'
    },
    {
        date: '05. 14 11:30',
        courseName: '강남 3구 영여유치원 설립자의 필살 전략',
        paymentId: 'PH23960H',
        amount: '28,600',
        refundRequest: '환불 불가',
        paymentStatus: '결제 완료'
    }
]

export const PaymentHistoryPage = () => {
    const navigate = useNavigate()
    return (
        <div
            className={twMerge(
                'mx-auto flex w-full max-w-[1440px] flex-col gap-[80px] px-[16px] pt-[40px] pb-[120px]'
            )}
        >
            <div className="flex w-full flex-col">
                <div
                    className="flex w-full cursor-pointer flex-row items-center justify-between p-[16px]"
                    onClick={() => navigate(-1)}
                >
                    <UrIcon name="prev_icon" size={24} />
                    <UrText
                        text="결제 내역"
                        variant="title-s"
                        className="text-ur-gray-scale-900"
                    />
                    <div className="w-[24px]" /> {/* Spacer */}
                </div>
                <div className="flex w-full flex-col">
                    <div className="overflow-x-auto">
                        <table className="divide-ur-gray-scale-200 min-w-full divide-y">
                            <thead className="bg-ur-gray-scale-100">
                                <tr>
                                    <th className="text-ur-gray-scale-500 px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                                        결제 일시
                                    </th>
                                    <th className="text-ur-gray-scale-500 px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                                        결제 강의
                                    </th>
                                    <th className="text-ur-gray-scale-500 px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                                        결제 ID
                                    </th>
                                    <th className="text-ur-gray-scale-500 px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                                        결제 금액
                                    </th>
                                    <th className="text-ur-gray-scale-500 px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                                        환불 요청
                                    </th>
                                    <th className="text-ur-gray-scale-500 px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                                        결제 상태
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-ur-gray-scale-200 divide-y bg-white">
                                {DUMMY_PAYMENT_HISTORY.map((item, index) => (
                                    <tr key={index}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <UrText
                                                text={item.date}
                                                variant="body-m"
                                                className="text-ur-gray-scale-700"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <UrText
                                                text={item.courseName}
                                                variant="body-m"
                                                className="text-ur-gray-scale-700"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <UrText
                                                text={item.paymentId}
                                                variant="body-m"
                                                className="text-ur-gray-scale-700"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <UrText
                                                text={item.amount}
                                                variant="body-m"
                                                className="text-ur-gray-scale-700"
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <UrText
                                                text={item.refundRequest}
                                                variant="body-m"
                                                className={
                                                    item.refundRequest ===
                                                    '환불 요청'
                                                        ? 'text-ur-primary cursor-pointer'
                                                        : 'text-ur-gray-scale-500'
                                                }
                                            />
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <UrText
                                                text={item.paymentStatus}
                                                variant="body-m"
                                                className={
                                                    item.paymentStatus ===
                                                    '환불 반려'
                                                        ? 'text-ur-error'
                                                        : 'text-ur-gray-scale-700'
                                                }
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {/* Pagination */}
                    <div className="flex items-center justify-center py-4">
                        <nav
                            className="relative z-0 inline-flex -space-x-px rounded-md shadow-sm"
                            aria-label="Pagination"
                        >
                            <button className="border-ur-gray-scale-300 text-ur-gray-scale-500 hover:bg-ur-gray-scale-50 relative inline-flex items-center rounded-l-md border bg-white px-2 py-2 text-sm font-medium">
                                <UrIcon name="prev_icon" size={16} />
                            </button>
                            {[1, 2, 3, 4, 5, 6].map((page) => (
                                <button
                                    key={page}
                                    aria-current="page"
                                    className={
                                        page === 1
                                            ? 'border-ur-primary bg-ur-primary relative z-10 inline-flex items-center border px-4 py-2 text-sm font-medium text-white'
                                            : 'border-ur-gray-scale-300 text-ur-gray-scale-700 hover:bg-ur-gray-scale-50 relative inline-flex items-center border bg-white px-4 py-2 text-sm font-medium'
                                    }
                                >
                                    {page}
                                </button>
                            ))}
                            <span className="border-ur-gray-scale-300 text-ur-gray-scale-700 relative inline-flex items-center border bg-white px-4 py-2 text-sm font-medium">
                                ...
                            </span>
                            <button className="border-ur-gray-scale-300 text-ur-gray-scale-700 hover:bg-ur-gray-scale-50 relative inline-flex items-center border bg-white px-4 py-2 text-sm font-medium">
                                78
                            </button>
                            <button className="border-ur-gray-scale-300 text-ur-gray-scale-500 hover:bg-ur-gray-scale-50 relative inline-flex items-center rounded-r-md border bg-white px-2 py-2 text-sm font-medium">
                                <UrIcon name="next_icon" size={16} />
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    )
}
