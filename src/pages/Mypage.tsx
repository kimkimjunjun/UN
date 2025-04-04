import React, { useState } from 'react'
import {
    Accordion,
    AccordionItem,
    AccordionTrigger,
    AccordionContent
} from '@/components/ui/accordion'

const Mypage: React.FC = () => {
    const [isEditingName, setIsEditingName] = useState(false)
    const [isEditingEmail, setIsEditingEmail] = useState(false)
    const [name, setName] = useState('권문현')
    const [email, setEmail] = useState('unretired@gmail.com')

    const handleNameEdit = () => {
        setIsEditingName(!isEditingName)
    }

    const handleEmailEdit = () => {
        setIsEditingEmail(!isEditingEmail)
    }

    const handleNameSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            setIsEditingName(false)
        }
    }

    const handleEmailSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            setIsEditingEmail(false)
        }
    }

    return (
        <div className="flex min-h-screen flex-col p-8 pr-0 pb-0">
            <div className="mt-16 flex-grow pr-8">
                <div className="grid grid-cols-6 gap-8">
                    {/* 왼쪽 섹션 */}
                    <div className="col-span-2">
                        <h1 className="fontFamily-pretendard text-[34px] font-bold">
                            마이페이지
                        </h1>
                    </div>

                    {/* 오른쪽 섹션 */}
                    <div className="col-span-4">
                        <div className="flex flex-col rounded-lg p-4">
                            <p className="fontFamily-pretendard mb-4 text-start text-[25px] font-bold">
                                프로필
                            </p>
                            <div className="flex">
                                {/* 이름 섹션 */}
                                <div className="mr-8 flex flex-col items-start">
                                    <div className="mb-2 flex w-48 items-center">
                                        <span className="text-[14px]">
                                            이름
                                        </span>
                                        <img
                                            src="/imgs/Icon/Vector.png"
                                            alt="이름"
                                            className="ml-4 h-4 w-4 cursor-pointer"
                                            onClick={handleNameEdit}
                                        />
                                    </div>
                                    {isEditingName ? (
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) =>
                                                setName(e.target.value)
                                            }
                                            onKeyDown={handleNameSubmit}
                                            className="border-b border-white/30 bg-transparent text-[13px] focus:outline-none"
                                            autoFocus
                                        />
                                    ) : (
                                        <span className="text-white-alpha-45 text-[13px]">
                                            {name}님
                                        </span>
                                    )}
                                </div>
                                {/* 이메일 섹션 */}
                                <div className="flex flex-col items-start">
                                    <div className="mb-2 flex items-center">
                                        <span className="text-[14px]">
                                            이메일
                                        </span>
                                        <img
                                            src="/imgs/Icon/Vector.png"
                                            alt="이메일"
                                            className="ml-4 h-4 w-4 cursor-pointer"
                                            onClick={handleEmailEdit}
                                        />
                                    </div>
                                    {isEditingEmail ? (
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) =>
                                                setEmail(e.target.value)
                                            }
                                            onKeyDown={handleEmailSubmit}
                                            className="border-b border-white/30 bg-transparent text-[13px] focus:outline-none"
                                            autoFocus
                                        />
                                    ) : (
                                        <span className="text-white-alpha-45 text-[13px]">
                                            {email}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* 아코디언 섹션 */}
                        <Accordion
                            type="single"
                            collapsible
                            className="mt-4 bg-transparent"
                        >
                            <AccordionItem value="item-1">
                                <AccordionTrigger className="bg-transparent">
                                    1:1 문의
                                </AccordionTrigger>
                                <AccordionContent>문의 내용</AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-2">
                                <AccordionTrigger className="bg-transparent">
                                    FAQ
                                </AccordionTrigger>
                                <AccordionContent>FAQ 내용</AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-3">
                                <AccordionTrigger className="bg-transparent">
                                    서류 및 문서관리
                                </AccordionTrigger>
                                <AccordionContent>
                                    문서관리 내용
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-4">
                                <AccordionTrigger className="bg-transparent">
                                    커리큘럼 심사 상태
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="flex gap-1.5 overflow-x-auto">
                                        {/* 검토하기 카드 */}
                                        <div className="bg-brand-yellow min-w-[140px] rounded-lg p-2">
                                            <span className="text-xs font-medium text-black">
                                                검토하기
                                            </span>
                                            <p className="mt-0.5 text-[10px] text-black/50">
                                                (2-3주 소요)
                                            </p>
                                        </div>

                                        {/* 운영진 검토중 카드 */}
                                        <div className="min-w-[140px] rounded-lg bg-white/5 p-2">
                                            <span className="text-xs font-medium text-white">
                                                운영진 검토중
                                            </span>
                                            <p className="mt-0.5 text-[10px] text-white/50">
                                                (2-3주 소요)
                                            </p>
                                        </div>

                                        {/* 1차 합격 카드 */}
                                        <div className="min-w-[140px] rounded-lg bg-white/5 p-2">
                                            <span className="text-xs font-medium text-white">
                                                1차 합격
                                            </span>
                                            <p className="mt-0.5 text-[10px] text-white/50">
                                                (2-3주 소요)
                                            </p>
                                        </div>

                                        {/* 오프라인 미팅 카드 */}
                                        <div className="min-w-[140px] rounded-lg bg-white/5 p-2">
                                            <span className="text-xs font-medium text-white">
                                                오프라인 미팅
                                            </span>
                                            <p className="mt-0.5 text-[10px] text-white/50">
                                                (2-3주 소요)
                                            </p>
                                        </div>

                                        {/* 촬영 계획중 카드 */}
                                        <div className="min-w-[140px] rounded-lg bg-white/5 p-2">
                                            <span className="text-xs font-medium text-white">
                                                촬영 계획중
                                            </span>
                                            <p className="mt-0.5 text-[10px] text-white/50">
                                                (2-3주 소요)
                                            </p>
                                        </div>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-5">
                                <AccordionTrigger className="bg-transparent">
                                    강사센터 가이드북
                                </AccordionTrigger>
                                <AccordionContent>
                                    강사센터 가이드북 내용
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Mypage
