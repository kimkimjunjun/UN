import React, { Dispatch, SetStateAction, forwardRef } from 'react';
import DatePicker, { ReactDatePickerCustomHeaderProps } from 'react-datepicker';
import { ko } from 'date-fns/locale';
import { format } from 'date-fns';
import 'react-datepicker/dist/react-datepicker.css';
import { LeftArrow, RightArrow } from '@/assets/icons/arrow';

interface Props {
    startDate: Date | null;
    endDate: Date | null;
    setStartDate: Dispatch<SetStateAction<Date | null>>;
    setEndDate: Dispatch<SetStateAction<Date | null>>;
}

// 오늘 날짜 초기화 (시간 제거)
const today = new Date();
today.setHours(0, 0, 0, 0);

// 커스텀 입력 컴포넌트 (읽기 전용, 날짜 범위 표시)
const CustomDateInput = forwardRef<HTMLInputElement, { value?: string; onClick?: () => void }>(
    ({ value, onClick }, ref) => (
        <input
            className='border border-ur-gray-scale-500 rounded-[12px] py-[12px] px-[16px] cursor-pointer'
            type="text"
            onClick={onClick}
            value={value}
            readOnly
            ref={ref}
            placeholder="YYYY. MM. DD - YYYY. MM. DD"
            style={{
                fontSize: 16,
            }}
        />
    )
);
CustomDateInput.displayName = 'CustomDateInput';

const Calendar = ({ startDate, endDate, setStartDate, setEndDate }: Props) => {
    // 선택된 날짜 범위 문자열 생성
    const getFormattedDateRange = () => {
        if (startDate && endDate) {
            return `${format(startDate, 'yyyy.MM.dd')} - ${format(endDate, 'yyyy.MM.dd')}`;
        }
        if (startDate) {
            return format(startDate, 'yyyy.MM.dd');
        }
        return '';
    };

    return (
        <DatePicker
            selectsRange
            startDate={startDate}
            endDate={endDate}
            onChange={(dates: [Date | null, Date | null]) => {
                setStartDate(dates[0]);
                setEndDate(dates[1]);
            }}
            dateFormat="yyyy.MM.dd"
            locale={ko}
            maxDate={new Date()}
            isClearable
            placeholderText="YYYY. MM. DD - YYYY. MM. DD"
            customInput={<CustomDateInput value={getFormattedDateRange()} />}
            // shouldCloseOnSelect={false} // 범위 선택 중 달력 닫힘 방지

            // 오늘 날짜에 커스텀 클래스 적용
            dayClassName={(date) => {
                const d = new Date(date);
                d.setHours(0, 0, 0, 0);
                if (d.getTime() === today.getTime()) {
                    return 'react-datepicker__day--custom-today';
                }
                return '';
            }}

            // 커스텀 헤더 구현
            renderCustomHeader={({
                date,
                decreaseMonth,
                increaseMonth,
                prevMonthButtonDisabled,
                nextMonthButtonDisabled,
            }: ReactDatePickerCustomHeaderProps) => (
                <div
                    className='flex items-center justify-between p-2'

                >
                    <button
                        onClick={decreaseMonth}
                        disabled={prevMonthButtonDisabled}
                        style={{
                            border: 'none',
                            background: 'transparent',
                            cursor: prevMonthButtonDisabled ? 'not-allowed' : 'pointer',
                            fontSize: '1.2em',
                            color: prevMonthButtonDisabled ? '#ccc' : '#333',
                        }}
                        aria-label="이전 달"
                    >
                        <LeftArrow />
                    </button>
                    <div style={{ fontWeight: 'bold', fontSize: '1.1em' }}>
                        {`${date.getFullYear()}. ${date.getMonth() + 1}`}
                    </div>
                    <button
                        onClick={increaseMonth}
                        disabled={nextMonthButtonDisabled}
                        style={{
                            border: 'none',
                            background: 'transparent',
                            cursor: nextMonthButtonDisabled ? 'not-allowed' : 'pointer',
                            fontSize: '1.2em',
                            color: nextMonthButtonDisabled ? '#ccc' : '#333',
                        }}
                        aria-label="다음 달"
                    >
                        <RightArrow />
                    </button>
                </div>
            )}
        />
    );
};

export default Calendar;