import React, { Dispatch, SetStateAction, forwardRef } from 'react';
import DatePicker, { ReactDatePickerCustomHeaderProps } from 'react-datepicker';
import { ko } from 'date-fns/locale';
import { format } from 'date-fns';
import 'react-datepicker/dist/react-datepicker.css';
import { LeftArrow, RightArrow } from '@/assets/icons/arrow';
import CalendarIcon from '@/assets/icons/calendar.svg';
import "@/index.css"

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
        <div style={{ position: 'relative', display: 'inline-block', width: 280 }}>
            <input
                className="border border-ur-gray-scale-500 rounded-[12px] py-[12px] px-[16px] cursor-pointer w-full"
                type="text"
                onClick={onClick}
                value={value}
                readOnly
                ref={ref}
                placeholder="YYYY. MM. DD - YYYY. MM. DD"
                style={{ fontSize: 16, paddingRight: 40 }} // 오른쪽 패딩으로 아이콘 공간 확보
            />
            <div
                onClick={onClick}
                style={{
                    position: 'absolute',
                    right: 20,
                    top: '43%',
                    transform: 'translateY(-50%)',
                    pointerEvents: 'none', // 아이콘 클릭 시 input 클릭 이벤트가 전달되도록
                    color: '#999',
                    width: 20,
                    height: 20,
                }}
            >
                <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3.40625 5.10156H21.4062C21.9562 5.10156 22.4062 5.55156 22.4062 6.10156V9.60156H2.40625V6.10156C2.40625 5.55156 2.85625 5.10156 3.40625 5.10156Z" fill="#666666" />
                    <path d="M21.6562 9.85156V20.1016C21.6562 20.2373 21.542 20.3516 21.4062 20.3516H3.40625C3.27046 20.3516 3.15625 20.2373 3.15625 20.1016V9.85156H21.6562Z" stroke="#666666" stroke-width="1.5" />
                    <path d="M7.90625 3.60156H5.90625V5.60156H7.90625V3.60156Z" fill="#666666" />
                    <path d="M18.9063 3.60156H16.9062V5.60156H18.9063V3.60156Z" fill="#666666" />
                </svg>

            </div>
        </div>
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

    const dayClassName = (date: Date) => {
        // 날짜를 비교할 때 '년-월-일' 전체를 비교하기 위한 포맷 함수
        const getDateKey = (d: Date) => d.toISOString().split('T')[0];

        // 1. 단일 날짜 선택 (시작 날짜만 선택된 상태)일 때
        if (startDate && !endDate) {
            if (getDateKey(date) === getDateKey(startDate)) {
                return 'my-custom-selected-single-day'; // 고유 클래스 부여
            }
        }
        // 2. 범위 선택이 완료된 상태일 때 (이때는 react-datepicker 기본 클래스를 활용)
        // 이 부분은 사실상 react-datepicker의 selectsRange 내부 로직에 의해 자동으로 처리되므로,
        // 이곳에서 특정 클래스를 추가할 필요는 없지만, 명시적으로 제어할 수 있습니다.
        // 현재는 '단일 날짜 선택' 이슈 해결에 집중합니다.

        return ''; // 그 외 날짜는 기본 클래스 유지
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
            placeholderText="YYYY. MM. DD - YYYY. MM. DD"
            customInput={<CustomDateInput value={getFormattedDateRange()} />}
            // shouldCloseOnSelect={false} // 범위 선택 중 달력 닫힘 방지
            // 오늘 날짜에 커스텀 클래스 적용           
            dayClassName={dayClassName}
            renderCustomHeader={({
                date,
                decreaseMonth,
                increaseMonth,
                prevMonthButtonDisabled,
                nextMonthButtonDisabled,
            }: ReactDatePickerCustomHeaderProps) => (
                <div
                    className='flex items-center justify-between p-2 '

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