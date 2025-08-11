import { UrAdminSideBar } from '@/components/unretired/UrAdminSideBar'
import { UrPagination } from '@/components/unretired/UrPagination'
import { UrText } from '@/components/unretired/UrText'
import React, { useState, forwardRef, useEffect } from 'react' // forwardRef를 임포트합니다.
import { useSearchParams } from 'react-router-dom'
import useGetPaymentList from '../../services/useGetPayments'
import { UrButton } from '@/components/unretired/UrButton'
import "@/index.css"

import Calendar from '../../components/UrDatePicker'

interface PaymentItem {
    memberNickname: string;
    paymentId: number;
    orderName: string;
    payApprovedAt: string;
    memberId: number;
}

interface PaymentListType {
    content: PaymentItem[];
    totalPages: number;
    totalElements: number;
    size: number;
}


const formatDateToYYYYMMDD = (date: Date | null): string | undefined => {
    if (!date) {
        return undefined;
    }
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

const formatDateTimeForDisplay = (isoDateTimeString: string | null | undefined): string => {
    if (!isoDateTimeString) {
        return '';
    }

    const date = new Date(isoDateTimeString);

    if (isNaN(date.getTime())) {
        return '유효하지 않은 날짜';
    }

    const fullYear = date.getFullYear();
    const year = String(fullYear % 100).padStart(2, '0');

    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `${year}. ${month}. ${day} ${hours}:${minutes}:${seconds}`;
};

const AdminPayment = () => {
    const menuTabArray = ['결제', '환불', '결제 접근'];

    const [searchParams, setSearchParams] = useSearchParams();

    // 'tab' 쿼리 파라미터 가져오기. 없으면 기본값 '결제'
    const activeTab = searchParams.get('tab') || '결제';

    // 'page' 쿼리 파라미터 가져오기. 없으면 기본값 '1', 숫자로 파싱
    const currentPage = parseInt(searchParams.get('page') || '1', 10);

    const [tabData, setTabData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [email, setEmail] = useState<string>('')

    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');

    const [queryStartDate, setQueryStartDate] = useState<string | undefined>(undefined);
    const [queryEndDate, setQueryEndDate] = useState<string | undefined>(undefined);
    const [queryEmail, setQueryEmail] = useState<string | undefined>(undefined);



    const { data: paymentList } = useGetPaymentList({
        page: currentPage - 1,
        size: 8,
        sort: '',
        startDate: queryStartDate,
        endDate: queryEndDate,
        email: queryEmail
    })
    useEffect(() => {
        const fetchTabData = async () => {
            setIsLoading(true);
            setTabData(null); // 새 데이터 로드 전에 기존 데이터 초기화
            setError(null);

            try {
                // 실제 API 호출 로직 
                await new Promise(resolve => setTimeout(resolve, 800));

                let data = [];
                switch (activeTab) {
                    case '결제':
                        // 예시 데이터 (실제로는 API 응답으로 채워집니다)
                        data = paymentList
                        break;
                    case '환불':
                        data = [];
                        break;
                    case '결제 접근': // '결제 정지 내역'으로 간주합니다.
                        data = [];
                        break;
                    default:
                        data = [];
                }
                setTabData(data);
            } catch (err) {
                console.error("데이터 로딩 오류:", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchTabData();
    }, [activeTab, currentPage, searchParams]);

    // `모두 선택` 체크박스 변경 핸들러
    const [isCheckedAll, setIsCheckedAll] = useState<boolean>(false);

    const [selectedPaymentIds, setSelectedPaymentIds] = useState<(string | number)[]>([]);

    const handleSearchClick = () => {
        setQueryStartDate(formatDateToYYYYMMDD(startDate));
        setQueryEndDate(formatDateToYYYYMMDD(endDate));
        setQueryEmail(email);
    };

    // `모두 선택` 체크박스 변경 핸들러
    const handleCheckAll = (event: React.ChangeEvent<HTMLInputElement>) => {
        const checked: boolean = event.target.checked;
        setIsCheckedAll(checked);

        if (checked) {
            const allIds: (string | number)[] = paymentList?.content?.map(
                (payment: PaymentItem) => payment.paymentId ?? payment.memberNickname
            ) || [];
            setSelectedPaymentIds(allIds);
        } else {
            setSelectedPaymentIds([]);
        }
    };

    // 개별 payment 항목 체크박스 변경 핸들러
    const handleCheckOne = (event: React.ChangeEvent<HTMLInputElement>, paymentId: string | number) => {
        const checked: boolean = event.target.checked;

        setSelectedPaymentIds((prevSelectedIds: (string | number)[]) => {
            if (checked) {
                return [...prevSelectedIds, paymentId];
            } else {
                return prevSelectedIds.filter((id: string | number) => id !== paymentId);
            }
        });
    };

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

    const handleTabChange = (newTab: string) => {
        const newSearchParams = new URLSearchParams();

        newSearchParams.set('tab', newTab);

        newSearchParams.set('page', '1');

        searchParams.forEach((value, key) => {
            if (key !== 'tab' && key !== 'page') {
                newSearchParams.set(key, value);
            }
        });

        setSearchParams(newSearchParams);
    };

    // 페이지 변경 함수: 기존 탭 상태를 유지하면서 페이지 파라미터만 변경
    const handlePageChange = (newPage: number) => {
        const currentTab = searchParams.get('tab');
        const newSearchParams = new URLSearchParams(searchParams.toString());
        if (currentTab) {
            newSearchParams.set('tab', currentTab);
        } else {
            newSearchParams.delete('tab');
        }
        newSearchParams.set('page', String(newPage));



        setSearchParams(newSearchParams);

    };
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
                                className={`-m-[1.5px] flex h-12 w-[125px] items-center justify-center 
                                    ${activeTab === tab ? 'border-ur-primary border-b-2' : ''}`}
                                onClick={() => handleTabChange(tab)}
                            >
                                <UrText
                                    text={tab}
                                    variant="title-xs"
                                    className={`hover:text-ur-primary-1 cursor-pointer 
                                        ${activeTab === tab ? 'text-ur-gray-scale-900' : 'text-ur-gray-scale-500'}`}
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
                            <input
                                className='border border-ur-gray-scale-500 rounded-[12px] py-[12px] px-[16px]'
                                type='text'
                                placeholder='이메일을 입력해주세요.'
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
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
                        onClick={handleSearchClick}
                    />
                </div>
                {/* 고객 결제 정보 테이블 */}
                <div className="w-full overflow-x-auto">
                    <div className="inline-block min-w-full">
                        <div className="border-ur-gray-scale-500 mb-10 inline-block min-w-full rounded-sm border">
                            {/* 헤더 */}
                            {activeTab === '결제' &&
                                <div className="bg-ur-gray-scale-200 border-ur-gray-scale-500 flex h-[56px] rounded-tl-sm rounded-tr-sm border-b ">
                                    <div className="flex min-w-[250px] max-w-[250px] flex-1 items-center truncate px-4">
                                        <input
                                            type="checkbox"
                                            className="mr-2 w-[24px] h-[24px] cursor-pointer"
                                            checked={isCheckedAll}
                                            onChange={handleCheckAll}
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
                            {activeTab === '결제' &&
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
                                                        checked={selectedPaymentIds.includes(paymentUniqueId)}
                                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleCheckOne(e, paymentUniqueId)}
                                                    />
                                                    <UrText
                                                        text={payment.memberNickname}
                                                        variant="title-xs"
                                                    />
                                                </div>
                                                <div className="text-ur-gray-scale-900 border-ur-gray-scale-300 flex min-w-[200px] items-center border-r border-l px-4">
                                                    <UrText
                                                        text={String(payment.paymentId)}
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
                                                        text={formatDateTimeForDisplay(payment.payApprovedAt)}
                                                        variant="body-l"
                                                    />
                                                </div>

                                            </div>
                                        )
                                    }
                                )}
                            {/* 헤더 */}
                            {activeTab === '환불' &&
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
                            {activeTab === '환불' &&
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
                            setCurrentPage={handlePageChange}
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
