import { UrAdminSideBar } from '@/components/unretired/UrAdminSideBar'
import { UrPagination } from '@/components/unretired/UrPagination'
import { UrText } from '@/components/unretired/UrText'
import React, { useState, forwardRef, useEffect } from 'react' // forwardRef를 임포트합니다.
import { useSearchParams } from 'react-router-dom'
import useGetPaymentList from '../../services/useGetPayments'
import { UrButton } from '@/components/unretired/UrButton'
import "@/index.css"

import Calendar from '../../components/Calendar/UrDatePicker'

interface PaymentItem {
    memberNickname: string;
    paymentId: number;
    orderName: string;
    payApprovedAt: string;
    memberId: number;

    // ... 다른 payment 속성들을 여기에 추가할 수 있습니다.
    // 예를 들어: amount: number; date: string;
}

// 2. paymentList 자체의 타입을 정의합니다.
interface PaymentListType {
    content: PaymentItem[];
    // ... 다른 paymentList 속성들을 여기에 추가할 수 있습니다.
    // 예를 들어: totalCount: number; page: number;
}

// 3. PaymentListComponent의 props 타입을 정의합니다.
interface PaymentListComponentProps {
    paymentList?: PaymentListType; // paymentList가 없을 수도 있으므로 ? (optional) 처리합니다.
    currentTab: string;
}

const AdminPayment = () => {
    const [currentTab, setCurrentTab] = useState('결제')
    const menuTabArray = ['결제', '환불', '결제 접근']

    const [query] = useSearchParams()
    const [currentPage, setCurrentPage] = useState(() => {
        const pageNum = query.get('page') || '1'
        return parseInt(pageNum)
    })

    // 날짜 선택을 위한 상태를 추가합니다.
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);

    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');

    const { data: paymentList } = useGetPaymentList({
        page: currentPage - 1,
        size: 8,
        sort: ''
    })

    // `모두 선택` 체크박스 변경 핸들러
    const [isCheckedAll, setIsCheckedAll] = useState<boolean>(false);

    // 선택된 payment 항목들의 ID(string 또는 number)를 저장하는 배열 상태
    // useState의 타입 인자는 <Array<string | number>> 또는 <(string | number)[]>로 명시합니다.
    const [selectedPaymentIds, setSelectedPaymentIds] = useState<(string | number)[]>([]);

    // `모두 선택` 체크박스 변경 핸들러
    // event는 HTMLInputElement의 변화 이벤트입니다.
    const handleCheckAll = (event: React.ChangeEvent<HTMLInputElement>) => {
        const checked: boolean = event.target.checked;
        setIsCheckedAll(checked);

        if (checked) {
            const allIds: (string | number)[] = paymentList?.content?.map(
                (payment: PaymentItem) => payment.paymentId ?? payment.memberNickname // payment.id가 있다면 id 사용, 없으면 memberNickname 사용 (nullish coalescing operator)
            ) || [];
            setSelectedPaymentIds(allIds);
        } else {
            setSelectedPaymentIds([]);
        }
    };

    // 개별 payment 항목 체크박스 변경 핸들러
    // event는 HTMLInputElement의 변화 이벤트, paymentId는 string 또는 number입니다.
    const handleCheckOne = (event: React.ChangeEvent<HTMLInputElement>, paymentId: string | number) => {
        const checked: boolean = event.target.checked;

        // setSelectedPaymentIds의 콜백 함수는 이전 상태(prevSelectedIds)를 인자로 받습니다.
        setSelectedPaymentIds((prevSelectedIds: (string | number)[]) => {
            if (checked) {
                return [...prevSelectedIds, paymentId];
            } else {
                return prevSelectedIds.filter((id: string | number) => id !== paymentId);
            }
        });
    };

    // `selectedPaymentIds` 또는 `paymentList`가 변경될 때 `isCheckedAll` 상태 업데이트
    useEffect(() => {
        if (paymentList?.content && paymentList.content.length > 0) {
            const allItemsCount: number = paymentList.content.length;
            setIsCheckedAll(selectedPaymentIds.length === allItemsCount);
        } else {
            setIsCheckedAll(false);
        }
    }, [selectedPaymentIds, paymentList]);

    // 결제 방법 드롭다운 변경 핸들러
    const handlePaymentMethodChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedPaymentMethod(event.target.value);
    };


    console.log(paymentList)
    const handleTabChange = (tab: string) => {
        setCurrentTab(tab)
        setCurrentPage(1) // 탭 변경 시 페이지를 1로 초기화
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // console.log('instructorList', instructorList)
    return (
        <div className="flex w-full flex-row">
            <UrAdminSideBar />

            <div className="flex w-full flex-1 flex-col overflow-x-hidden px-10 pt-6">
                {/* 고객 결제 관리 Tab */}
                <div className="flex flex-col gap-3">
                    <UrText text="고객 결제 관리" variant="title-l" />

                    <div className="border-ur-gray-scale-300 mb-10 flex border-b-2">
                        {menuTabArray.map((tab) => (
                            <div
                                key={tab}
                                className={`-m-[1.5px] flex h-12 w-[125px] items-center justify-center ${currentTab === tab ? 'border-ur-primary border-b-2' : ''}`}
                                onClick={() => handleTabChange(tab)}
                            >
                                <UrText
                                    text={tab}
                                    variant="title-xs"
                                    className={`hover:text-ur-primary-1 cursor-pointer ${currentTab === tab ? 'text-ur-gray-scale-900' : 'text-ur-gray-scale-500'}`}
                                />
                            </div>
                        ))}
                    </div>
                </div>
                <div className='w-full flex overflow-x-auto mb-[20px] items-center'>
                    <div className='flex flex-wrap gap-y-4'>
                        <div className='space-x-3 min-w-[360px]'>
                            <UrText text="조회기간" variant="title-xs" />
                            <Calendar startDate={startDate} setStartDate={setStartDate} endDate={endDate} setEndDate={setEndDate} />
                        </div>
                        <div className='space-x-3 mr-4'>
                            <UrText text="이메일" variant="title-xs" />
                            <input className='border border-ur-gray-scale-500 rounded-[12px] py-[12px] px-[16px]' type='text' placeholder='이메일을 입력해주세요.' />
                        </div>
                        <div className=' space-x-3'>
                            <UrText text="결제 방법" variant="title-xs" />
                            <select
                                className='border border-ur-gray-scale-500 rounded-[12px] py-[12px] px-[16px] max-w-[500px] cursor-pointer'
                                value={selectedPaymentMethod}
                                onChange={handlePaymentMethodChange}
                            >
                                <option value="" disabled hidden>-</option>
                                <option value="card">카드 결제</option>
                                <option value="bank_transfer">계좌이체</option>
                                <option value="kakao_pay">카카오페이</option>
                                <option value="naver_pay">네이버페이</option>
                                <option value="mobile_phone">휴대폰 결제</option>
                                <option value="etc">기타</option>
                            </select>
                        </div>
                    </div>
                    <UrButton text="조회"
                        variant="solid-primary"
                        className={`bg-ur-secondary active:bg-ur-secondary/90 px-[25px] w-full max-w-[200px] min-w-[100px] ml-auto`}
                    />
                </div>
                {/* 고객 결제 정보 테이블 */}
                <div className="w-full overflow-x-auto">
                    <div className="inline-block min-w-full">
                        <div className="border-ur-gray-scale-500 mb-10 inline-block min-w-full rounded-sm border">
                            {/* 헤더 */}
                            {currentTab === '결제' &&
                                <div className="bg-ur-gray-scale-200 border-ur-gray-scale-500 flex h-[56px] rounded-tl-sm rounded-tr-sm border-b ">
                                    <div className="flex min-w-[250px] max-w-[250px] flex-1 items-center truncate px-4">
                                        <input
                                            type="checkbox"
                                            className="mr-2 w-[24px] h-[24px] cursor-pointer"
                                            checked={isCheckedAll} // isCheckedAll 상태와 연결
                                            onChange={handleCheckAll} // 변경 핸들러 연결
                                        />
                                        <UrText text="이메일" variant="title-xs" />
                                    </div>
                                    <div className="flex min-w-[200px] max-w-[200px] flex-1 items-center truncate px-4">
                                        <UrText text="결제아이디" variant="title-xs" />
                                    </div>
                                    <div className="flex min-w-[200px] flex-1 items-center truncate px-4">
                                        <UrText text="수강 콘텐츠" variant="title-xs" />
                                    </div>
                                    <div className="border-ur-gray-scale-300 flex min-w-[150px] max-w-[150x] items-center border-r border-l px-4">
                                        <UrText
                                            text="금액"
                                            variant="title-xs"
                                        />
                                    </div>
                                    <div className="flex min-w-[200px] max-w-[200px] items-center px-4">
                                        <UrText
                                            text="결제 일시"
                                            variant="title-xs"
                                        />
                                    </div>
                                </div>
                            }
                            {/* 행 */}
                            {currentTab === '결제' &&
                                paymentList?.content.map(
                                    (payment: any, index: number) => {
                                        const paymentUniqueId: string | number = payment.paymentId ?? payment.memberNickname;
                                        return (
                                            <div
                                                key={index}
                                                className="border-ur-gray-scale-300 flex h-[56px] border-b"
                                            >
                                                <div className="text-ur-gray-scale-900 flex min-w-[250px] max-w-[250px] flex-1 items-center px-4">
                                                    <input
                                                        type="checkbox"
                                                        className="mr-2 w-[24px] h-[24px] cursor-pointer"
                                                        // 선택된 ID 배열에 현재 항목 ID가 포함되어 있는지 확인
                                                        checked={selectedPaymentIds.includes(paymentUniqueId)}
                                                        // 개별 항목 변경 핸들러 연결
                                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleCheckOne(e, paymentUniqueId)}
                                                    />
                                                    <UrText
                                                        text={payment.memberNickname}
                                                        variant="title-xs"
                                                    />
                                                </div>
                                                <div className="text-ur-gray-scale-900 border-ur-gray-scale-300 flex min-w-[200px] items-center border-r border-l px-4">
                                                    <UrText
                                                        text="dummy"
                                                        variant="body-l"
                                                    />
                                                </div>
                                                <div className="text-ur-gray-scale-900 flex w-full items-center px-4 border-ur-gray-scale-300 border-r">
                                                    <UrText
                                                        text={payment.orderName}
                                                        variant="body-l"
                                                    />
                                                </div>
                                                <div className="text-ur-gray-scale-900 flex min-w-[150px] max-w-[150px] items-center px-4 border-r border-ur-gray-scale-300">
                                                    <UrText
                                                        text="10,000원"
                                                        variant="body-l"
                                                    />
                                                </div>
                                                <div className="text-ur-gray-scale-900 flex min-w-[200px] max-w-[200px] items-center px-4">
                                                    <UrText
                                                        text={payment.payApprovedAt}
                                                        variant="body-l"
                                                    />
                                                </div>

                                            </div>
                                        )
                                    }
                                )}
                            {/* 헤더 */}
                            {currentTab === '환불' &&
                                <div className="bg-ur-gray-scale-200 border-ur-gray-scale-500 flex h-[56px] rounded-tl-sm rounded-tr-sm border-b">
                                    <div className="flex min-w-[200px] flex-1 items-center truncate px-4">
                                        <UrText text="결제아이디" variant="title-xs" />
                                    </div>
                                    <div className="flex min-w-[200px] flex-1 items-center truncate px-4">
                                        <UrText text="이메일" variant="title-xs" />
                                    </div>
                                    <div className="flex min-w-[200px] flex-1 items-center truncate px-4">
                                        <UrText text="환불 사유" variant="title-xs" />
                                    </div>
                                    <div className="border-ur-gray-scale-300 flex min-w-[200px] items-center border-r border-l px-4">
                                        <UrText
                                            text="금액"
                                            variant="title-xs"
                                        />
                                    </div>
                                    <div className="flex min-w-[150px] items-center px-4">
                                        <UrText
                                            text="결제 방법"
                                            variant="title-xs"
                                        />
                                    </div>
                                    <div className="flex min-w-[150px] items-center px-4">
                                        <UrText
                                            text="처리 여부"
                                            variant="title-xs"
                                        />
                                    </div>
                                    <div className="flex min-w-[150px] items-center px-4">
                                        <UrText
                                            text="요청 일시"
                                            variant="title-xs"
                                        />
                                    </div>
                                </div>
                            }
                            {currentTab === '환불' &&
                                paymentList?.content.map(
                                    (payment: any, index: number) => (
                                        <div
                                            key={index}
                                            className="border-ur-gray-scale-300 flex h-[56px] border-b"
                                        >
                                            <div className="text-ur-gray-scale-900 flex min-w-[200px] flex-1 items-center px-4">
                                                <UrText
                                                    text={payment.name}
                                                    variant="title-xs"
                                                />
                                            </div>
                                            <div className="text-ur-gray-scale-900 border-ur-gray-scale-300 flex min-w-[200px] items-center border-r border-l px-4">
                                                <UrText
                                                    text={
                                                        payment.status ===
                                                            'APPROVED'
                                                            ? '합격'
                                                            : '미검토'
                                                    }
                                                    variant="body-l"
                                                />
                                            </div>
                                            <div className="text-ur-gray-scale-900 flex min-w-[200px] items-center px-4">
                                                <UrText
                                                    text="25.03.28 17:30"
                                                    variant="body-l"
                                                />
                                            </div>
                                        </div>
                                    )
                                )}
                        </div>

                        {/* 페이지네이션 */}
                        <UrPagination
                            setCurrentPage={setCurrentPage}
                            currentPage={currentPage}
                            TOTAL_PAGES={paymentList?.totalPages || 1}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminPayment
