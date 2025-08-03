import { useMainHomePage } from '@/modules/Main/pages/home/hooks/useMainHomePage.ts'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { UrCoursesSection } from '@/modules/Main/pages/home/sections/UrCoursesSection.tsx'
import { UrMessageBanner } from '@/modules/Main/components/UrMessageBanner.tsx'
import { useAuthStore } from '@/store/authStore.ts'
import { useNavigate } from 'react-router-dom';
// assets
import Banner1Image from '@/assets/images/main/banner_1.svg'
import Banner2Image from '@/assets/images/main/banner_2.svg'
import CouponStep1Image from '@/assets/images/main/coupon_card_step1.png'
import CouponStep2Image from '@/assets/images/main/coupon_card_step2.png'
// components
import { UrCourseCategoriesFilterBar } from '@/modules/Main/components/UrCourseCategoriesFilterBar.tsx'
import UrPopupModal from '@/components/unretired/UrPopupModal.tsx'
import { UrText } from '@/components/unretired/UrText'
// import { useLocation } from 'react-router-dom'
import UrModal from '@/components/unretired/UrModal'
import { CouponCard } from './components/CouponCard'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import UrIcon from '@/components/unretired/UrIcon'
import { UrButton } from '@/components/unretired/UrButton'
import { MAIN_TABLET_LAYOUT_BREAKPOINT } from '../../config/main.config'
import { useWindowDimensions } from '@/hooks/useWindowDimensions'
import UrModal2 from '@/components/unretired/UrModal2'


// --- 클라이언트 환경에 안전한 쿠키 유틸리티 함수 수정 ---
/**
 * 특정 이름을 가진 쿠키의 값을 가져옵니다.
 * @param {string} name 가져올 쿠키의 이름
 * @returns {string | null} 쿠키 값 또는 없으면 null
 */
const getCookie = (name: string): string | null => {
    // document가 정의된 브라우저 환경에서만 쿠키에 접근합니다.
    if (typeof document !== 'undefined') {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
    }
    return null; // document가 없거나 쿠키를 찾지 못하면 null 반환
};

/**
 * 특정 이름의 쿠키를 자정까지 유효하게 설정합니다.
 * @param {string} name 설정할 쿠키의 이름
 * @param {string} value 쿠키에 저장할 값
 */
const setCookieUntilMidnight = (name: string, value: string) => {
    // document가 정의된 브라우저 환경에서만 쿠키를 설정합니다.
    if (typeof document !== 'undefined') {
        const now = new Date();
        const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
        const expires = "expires=" + midnight.toUTCString();
        document.cookie = `${name}=${value};${expires};path=/`;
    }
};

export const MainHomePage = () => {
    const {
        courses,
        categories,
        popularCourses,
        coursesWithBadges,
        previewUsage
    } = useMainHomePage()
    const { isLoggedIn } = useAuthStore()
    const breakpoint = useBreakpoint()

    const setFirstSignUp = useAuthStore((state) => state.setFirstSignUp)
    const isFirstSignUp = useAuthStore((state) => state.isFirstSignUp)

    const [isCouponModalVisible, setIsCouponModalVisible] = useState(true);
    const [isRegisterModalVisible, setIsRegisterModalVisible] = useState(false);

    const windowDimensions = useWindowDimensions()
    const isMobile = windowDimensions.width < MAIN_TABLET_LAYOUT_BREAKPOINT
    const navigate = useNavigate();

    useEffect(() => {
        // 1. 로그인 상태 확인
        if (!isLoggedIn) {
            setIsCouponModalVisible(false); // 비로그인 상태면 모달 숨김
            return;
        }

        // 2. "오늘 그만 보기" 쿠키 확인
        const hasHiddenToday = getCookie('hideWelcomeModalToday');
        if (hasHiddenToday) {
            setIsCouponModalVisible(false); // 쿠키가 있으면 모달 숨김
            return;
        }
        // 3. 첫 가입 및 미리보기 사용 여부 확인
        // previewUsage?.isUsed의 타입 안정성을 위해 조건부 렌더링 또는 초기값 설정 필요
        const shouldShowOnFirstSignUp = isFirstSignUp && (previewUsage?.isUsed === false);

        if (shouldShowOnFirstSignUp) {
            setIsCouponModalVisible(true); // 모든 조건 만족 시 모달 표시
            setFirstSignUp(false); // 첫 가입 모달이 한 번 표시되면 플래그 초기화
        } else {
            setIsCouponModalVisible(true); // 다른 경우에는 모달 숨김
        }

    }, [isLoggedIn, isFirstSignUp, previewUsage, setFirstSignUp]);

    useEffect(() => {
        if (isLoggedIn) {
            setIsRegisterModalVisible(false);
            return;
        }

        // 2.2. "오늘 그만 보기" 쿠키 확인: 쿠키가 있으면 등록 모달은 표시하지 않습니다.
        const registerHiddenToday = getCookie('hideRegisterModalToday');
        if (registerHiddenToday) {
            setIsCouponModalVisible(false);
            return;
        }

        // 2.3. 위의 모든 조건에 해당하지 않으면 (즉, 비로그인 상태이고 쿠키도 없다면) 등록 모달을 표시합니다.
        setIsRegisterModalVisible(true);

    }, [isLoggedIn]); // 로그인 상태가 변경될 때마다 이 useEffect가 실행되도록 합니다.

    // 모달을 닫는 공통 핸들러 (X 버튼 클릭, 배경 클릭 등)
    const handleCloseCouponModal = () => {
        setIsCouponModalVisible(false);
    };

    // "1회 무료 수강권 쓰러 가기" 버튼 클릭 시
    const handleGoToCouponUsage = () => {
        handleCloseCouponModal(); // 모달 닫기
    };

    const handleGotoLogin = () => {
        setIsRegisterModalVisible(false); // 모달 닫기
        navigate('/main/login'); // '/login' 페이지로 이동
    };


    // "오늘 그만 보기" 클릭 시
    const handleHideModalForToday = () => {
        setCookieUntilMidnight('hideWelcomeModalToday', 'true'); // 오늘 자정까지 숨김 쿠키 설정
        setIsCouponModalVisible(false); // 모달 즉시 닫기
    };

    // "오늘 그만 보기" 클릭 시
    const handleHideRegisterModalForToday = () => {
        setCookieUntilMidnight('hideRegisterModalToday', 'true'); // 오늘 자정까지 숨김 쿠키 설정
        setIsRegisterModalVisible(false); // 모달 즉시 닫기
    };

    //TODO: Temp dev because recommended and popular are empty from server
    const recommendedCourses = coursesWithBadges

    const [selectedCategoryId, setSelectedCategoryId] = useState<
        number | undefined
    >(undefined)

    const handleCategorySelected = useCallback((categoryId?: number) => {
        setSelectedCategoryId(categoryId)
    }, [])

    const filteredRecommendedCourses = useMemo(() => {
        if (!recommendedCourses) return []
        if (selectedCategoryId === undefined) return recommendedCourses

        return recommendedCourses.filter(
            (rc) => rc.mainCategory.mainCategoryId === selectedCategoryId
        )
    }, [recommendedCourses, selectedCategoryId])

    // 사용하지 않는 카테고리는 보이지 않게 처리(토스 심사)
    // const filteredCategories = useMemo(() => {
    //     if (!categories || !recommendedCourses) return []

    //     return categories.filter((category) =>
    //         recommendedCourses.some(
    //             (course) =>
    //                 course.mainCategory.mainCategoryId ===
    //                 category.mainCategoryId
    //         )
    //     )
    // }, [recommendedCourses, categories])

    return (
        <div className="h-full w-full">
            {/* <UrPopupModal
                open={showWelcomeModal}
                onOpenChange={setShowWelcomeModal}
                title="첫 가입을 축하합니다!"
                confirmText="확인"
                onConfirm={handleWelcomeModalClose}
            >
                <div className="flex h-[72px] w-full items-center justify-center">
                    <UrText
                        text={
                            '첫 가입 고객을 위한\n1회 무료 수강 쿠폰이 발급되었습니다.\n지금 바로 확인해 보세요! 🎁✨'
                        }
                        variant="body-l"
                        className="text-ur-gray-scale-900 text-center whitespace-pre-wrap"
                    />
                </div>
            </UrPopupModal> */}
            {isMobile ? (
                <UrModal2
                    open={isCouponModalVisible}
                    onOpenChange={handleCloseCouponModal}
                    title={isMobile ? "1회 무료 수강권 발급 완료 🎁" : "“1회 무료 수강권”을 쿠폰함에 쏙 넣어드렸어요! 🎁"}
                    headerSpacing="0"
                    contentClassName={`w-[380px] h-[380px] flex flex-col`}
                >
                    <div className="flex h-auto w-full flex-col items-center justify-center">
                        <div className="flex w-full flex-row gap-[24px] border border-[#EEEEEE] rounded-[10px] ">
                            {isMobile ? (
                                <div className='w-full'>
                                    <div className='w-full flex flex-col border-b border-[#EEEEEE] p-[10px]'>
                                        <UrText
                                            className='text-ur-primary'
                                            text="Step 1"
                                            variant="title-xs"
                                        />
                                        <UrText
                                            text="보고 싶은 콘텐츠 선택"
                                            variant="title-xs"
                                        />
                                    </div>
                                    <div className='flex flex-col p-[10px]'>
                                        <UrText
                                            className='text-ur-primary'
                                            text="Step 2"
                                            variant="title-xs"
                                        />
                                        <div className='flex'>
                                            <UrText
                                                text="보고 싶은 강의"
                                                variant="title-xs"
                                            />
                                            <UrIcon name="play_round_icon" />
                                            <UrText
                                                text="아이콘 클릭!"
                                                variant="title-xs"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex w-full flex-row gap-[24px]">
                                    <CouponCard
                                        step={1}
                                        title={
                                            <UrText
                                                text="보고 싶은 콘텐츠 선택"
                                                variant="title-xs"
                                            />
                                        }
                                        imageSrc={CouponStep1Image}
                                    />
                                    <CouponCard
                                        step={2}
                                        title={
                                            <span className="flex items-center gap-1">
                                                <UrText
                                                    text="보고 싶은 강의"
                                                    variant="title-xs"
                                                />
                                                <UrIcon name="play_round_icon" />
                                                <UrText
                                                    text="아이콘 클릭!"
                                                    variant="title-xs"
                                                />
                                            </span>
                                        }
                                        imageSrc={CouponStep2Image}
                                    />
                                </div>
                            )}

                        </div>
                        <div className='w-full flex flex-col items-center mt-[30px]'>
                            <UrButton text="1회 무료 수강권 쓰러 가기"
                                variant="solid-primary"
                                onClick={handleGoToCouponUsage}
                                className={`bg-ur-primary active:bg-ur-primary/90 ${isMobile ? "w-full" : "w-1/2"} px-[24px] py-[16px]`}
                            />
                            <label className="flex items-center mt-4 cursor-pointer ml-auto" onClick={handleHideModalForToday}>

                                <UrText
                                    className='border-b border-black'
                                    text="오늘 그만 보기"
                                    variant="title-xs"

                                />
                            </label>
                        </div>
                        {/* <div className="mt-[30px]">
                        <UrText text="▼" variant="title-m" />
                        <UrText
                            text=" 강의 1회 무료 수강권 "
                            variant="title-m"
                            className="text-ur-orange-scale-500"
                        />
                        <UrText
                            text="사용하고 원하는 강의 바로 보기 ▼"
                            variant="title-m"
                        />
                    </div>
                    <div className="w-full">
                        <UrCoursesSection
                            itemSize={'sm'}
                            courses={popularCourses || []}
                        />
                    </div> */}
                    </div>
                </UrModal2>
            ) : (
                <UrModal
                    open={isCouponModalVisible}
                    onOpenChange={handleCloseCouponModal}
                    title={"“1회 무료 수강권”을 쿠폰함에 쏙 넣어드렸어요! 🎁"}
                    headerSpacing="0"
                    contentClassName={`w-[790px] max-h-[90vh] flex flex-col`}
                >
                    <div className="flex h-auto w-full flex-col items-center justify-center">
                        <div className="flex w-full flex-row gap-[24px] border border-[#EEEEEE] rounded-[10px] ">
                            {isMobile ? (
                                <div className='w-full'>
                                    <div className='w-full flex flex-col border-b border-[#EEEEEE] p-[10px]'>
                                        <UrText
                                            className='text-ur-primary'
                                            text="Step 1"
                                            variant="title-xs"
                                        />
                                        <UrText
                                            text="보고 싶은 콘텐츠 선택"
                                            variant="title-xs"
                                        />
                                    </div>
                                    <div className='flex flex-col p-[10px]'>
                                        <UrText
                                            className='text-ur-primary'
                                            text="Step 2"
                                            variant="title-xs"
                                        />
                                        <div className='flex'>
                                            <UrText
                                                text="보고 싶은 강의"
                                                variant="title-xs"
                                            />
                                            <UrIcon name="play_round_icon" />
                                            <UrText
                                                text="아이콘 클릭!"
                                                variant="title-xs"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex w-full flex-row gap-[24px]">
                                    <CouponCard
                                        step={1}
                                        title={
                                            <UrText
                                                text="보고 싶은 콘텐츠 선택"
                                                variant="title-xs"
                                            />
                                        }
                                        imageSrc={CouponStep1Image}
                                    />
                                    <CouponCard
                                        step={2}
                                        title={
                                            <span className="flex items-center gap-1">
                                                <UrText
                                                    text="보고 싶은 강의"
                                                    variant="title-xs"
                                                />
                                                <UrIcon name="play_round_icon" />
                                                <UrText
                                                    text="아이콘 클릭!"
                                                    variant="title-xs"
                                                />
                                            </span>
                                        }
                                        imageSrc={CouponStep2Image}
                                    />
                                </div>
                            )}

                        </div>
                        <div className='w-full flex flex-col items-center mt-[30px]'>
                            <UrButton text="1회 무료 수강권 쓰러 가기"
                                variant="solid-primary"
                                onClick={handleGoToCouponUsage}
                                className={`bg-ur-primary active:bg-ur-primary/90 w-full px-[24px] py-[16px]`}
                            />
                            <label className="flex items-center mt-4 cursor-pointer ml-auto" onClick={handleHideModalForToday}>

                                <UrText
                                    className='border-b border-black'
                                    text="오늘 그만 보기"
                                    variant="title-xs"

                                />
                            </label>
                        </div>
                        {/* <div className="mt-[30px]">
                        <UrText text="▼" variant="title-m" />
                        <UrText
                            text=" 강의 1회 무료 수강권 "
                            variant="title-m"
                            className="text-ur-orange-scale-500"
                        />
                        <UrText
                            text="사용하고 원하는 강의 바로 보기 ▼"
                            variant="title-m"
                        />
                    </div>
                    <div className="w-full">
                        <UrCoursesSection
                            itemSize={'sm'}
                            courses={popularCourses || []}
                        />
                    </div> */}
                    </div>
                </UrModal>
            )}
            {isMobile ? (
                <UrModal2
                    open={isRegisterModalVisible}
                    onOpenChange={setIsRegisterModalVisible}
                    title={"지금 회원가입하면\n1회 무료 수강 쿠폰 발급! 🎁"}
                    headerSpacing="0"
                    contentClassName={`w-[370px] h-[242px] flex flex-col text-center`}
                >
                    <div className="flex h-auto w-full flex-col items-center justify-center">

                        <div className='w-full flex flex-col items-center mt-[5px]'>
                            <UrButton text="회원가입 하고 쿠폰 받기!"
                                variant="solid-primary"
                                onClick={handleGotoLogin}
                                className={`bg-ur-secondary active:bg-ur-secondary/90 w-3/4 px-[24px] py-[16px]`}
                            />
                            <label className="flex items-center mt-4 cursor-pointer ml-auto" onClick={handleHideRegisterModalForToday}>

                                <UrText
                                    className='border-b border-black'
                                    text="오늘 그만 보기"
                                    variant="title-xs"

                                />
                            </label>
                        </div>
                        {/* <div className="mt-[30px]">
                        <UrText text="▼" variant="title-m" />
                        <UrText
                            text=" 강의 1회 무료 수강권 "
                            variant="title-m"
                            className="text-ur-orange-scale-500"
                        />
                        <UrText
                            text="사용하고 원하는 강의 바로 보기 ▼"
                            variant="title-m"
                        />
                    </div>
                    <div className="w-full">
                        <UrCoursesSection
                            itemSize={'sm'}
                            courses={popularCourses || []}
                        />
                    </div> */}
                    </div>
                </UrModal2>
            ) : (
                <UrModal
                    open={isRegisterModalVisible}
                    onOpenChange={setIsRegisterModalVisible}
                    title={"지금 회원가입하면\n1회 무료 수강 쿠폰 발급! 🎁"}
                    headerSpacing="0"
                    contentClassName={`w-[417px] h-[292px] flex flex-col text-center`}
                >
                    <div className="flex h-auto w-full flex-col items-center justify-center">

                        <div className='w-full flex flex-col items-center mt-[5px]'>
                            <UrButton text="회원가입 하고 쿠폰 받기!"
                                variant="solid-primary"
                                onClick={handleGotoLogin}
                                className={`bg-ur-secondary active:bg-ur-secondary/90 w-3/4 px-[24px] py-[16px]`}
                            />
                            <label className="flex items-center mt-4 cursor-pointer ml-auto" onClick={handleHideRegisterModalForToday}>

                                <UrText
                                    className='border-b border-black'
                                    text="오늘 그만 보기"
                                    variant="title-xs"

                                />
                            </label>
                        </div>
                        {/* <div className="mt-[30px]">
                        <UrText text="▼" variant="title-m" />
                        <UrText
                            text=" 강의 1회 무료 수강권 "
                            variant="title-m"
                            className="text-ur-orange-scale-500"
                        />
                        <UrText
                            text="사용하고 원하는 강의 바로 보기 ▼"
                            variant="title-m"
                        />
                    </div>
                    <div className="w-full">
                        <UrCoursesSection
                            itemSize={'sm'}
                            courses={popularCourses || []}
                        />
                    </div> */}
                    </div>
                </UrModal>
            )}

            <div
                className={`mobile:pt-[24px] tablet:pt-[40px] m-auto flex w-full max-w-[1440px] flex-1 flex-col gap-[80px] overflow-hidden px-[16px] pb-[80px]`}
            >
                <UrCoursesSection
                    popular={popularCourses || []}
                    courses={courses || []}
                    itemSize={'lg'}
                />
                <UrCoursesSection
                    courses={filteredRecommendedCourses || []}
                    title={'추천하는 콘텐츠'}
                    itemSize={
                        breakpoint === 'mobile' || breakpoint === 'tablet'
                            ? 'sm'
                            : 'md'
                    }
                    filterBar={
                        <UrCourseCategoriesFilterBar
                            categories={categories || []}
                            selectedCategoryId={selectedCategoryId}
                            onCategorySelected={handleCategorySelected}
                        />
                    }
                    more={true}
                />

                <div
                    className={`flex flex-row flex-wrap gap-x-[24px] gap-y-[8px]`}
                >
                    <UrMessageBanner
                        className={'flex-1'}
                        image={
                            <img
                                src={Banner1Image}
                                alt={'banner1'}
                                className={`aspect-auto h-full`}
                            />
                        }
                        mainText={'보고 싶은 콘텐츠가 있으신가요?'}
                        subText={
                            '여러분의 제안으로 새로운 콘텐츠가 만들어집니다.'
                        }
                        formLink="https://forms.gle/WMZ2Uabdb8qpPTiu8"
                    />
                    <UrMessageBanner
                        className={'flex-1'}
                        image={
                            <img
                                src={Banner2Image}
                                alt={'banner2'}
                                className={`aspect-auto h-full`}
                            />
                        }
                        mainText={'Un:Retired 강사모집!'}
                        subText={'50세 이상의 베테랑과 전문가 지식 순환 플렛폼'}
                        formLink="https://forms.gle/JTXjkWAykA2GjNJM8"
                    />
                </div>
                <UrCoursesSection
                    itemSize={'sm'}
                    courses={popularCourses || []}
                    title={'퇴근 후 이런 콘텐츠는 어때요?'}
                />
            </div>
        </div>
    )
}
