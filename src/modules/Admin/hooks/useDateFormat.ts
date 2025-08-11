import { format } from 'date-fns'

interface UseDateFormatProps {
    /** 원하는 날짜 형식 ex) yy.mm.dd */
    dateFormat: string
    date: string
}

/** 날짜 형식 변환  (React Hook이 아닌 공통 함수로 변경) */
export const dateFormat = ({
    date,
    dateFormat
}: UseDateFormatProps): string => {
    const dateForm = new Date(date)
    return format(dateForm, dateFormat)
}
