export function isoDateTimeToDisplayString(isoString: string) {
    const [datePart, timePart] = isoString.split('T')
    if (!datePart || !timePart) {
        console.warn(
            'isoDateTimeToDisplayString',
            'Invalid timestamp format',
            isoString
        )
        return ''
    }

    const [, month, day] = datePart.split('-')
    const [hour, minute] = timePart.split(':')

    return `${month}.${day}  ${hour}:${minute}`
}

export const PaymentStatusDisplayNameMap: Record<string, string> = {
    READY: '결제 준비',
    IN_PROGRESS: '진행 중',
    WAITING_FOR_DEPOSIT: '입금 대기',
    DONE: '완료됨',
    CANCELED: '취소됨',
    PARTIAL_CANCELED: '부분 취소',
    ABORTED: '중단됨',
    EXPIRED: '만료됨',
    FAILED: '실패'
}

export const RefundStatusDisplayNameMap: Record<string, string> = {
    NOT_REFUNDABLE: '환불 불가',
    REFUNDABLE: '환불 가능',
    REQUESTED: '환불 요청됨',
    REFUNDED: '환불 완료',
    REJECTED: '환불 반려'
}
