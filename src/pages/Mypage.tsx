import React, { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import Footer from "../components/layout/Footer";

const Mypage: React.FC = () => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [name, setName] = useState("권문현");
  const [email, setEmail] = useState("unretired@gmail.com");

  const handleNameEdit = () => {
    setIsEditingName(!isEditingName);
  };

  const handleEmailEdit = () => {
    setIsEditingEmail(!isEditingEmail);
  };

  const handleNameSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setIsEditingName(false);
    }
  };

  const handleEmailSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      setIsEditingEmail(false);
    }
  };

  return (
    <div className="p-8 pb-0 pr-0 flex flex-col min-h-screen">
      <div className="flex-grow mt-16 pr-8">
        <div className="grid grid-cols-6 gap-8 ">
          {/* 왼쪽 섹션 */}
          <div className="col-span-2">
            <h1 className="text-[34px] fontFamily-pretendard font-bold">
              마이페이지
            </h1>
          </div>

          {/* 오른쪽 섹션 */}
          <div className="col-span-4">
            <div className="flex flex-col p-4  rounded-lg">
              <p className="text-[25px] fontFamily-pretendard font-bold mb-4 text-start">
                프로필
              </p>
              <div className="flex">
                {/* 이름 섹션 */}
                <div className="flex flex-col items-start mr-8">
                  <div className="flex items-center mb-2 w-48">
                    <span className="text-[14px]">이름</span>
                    <img
                      src="/imgs/Icon/Vector.png"
                      alt="이름"
                      className="w-4 h-4 ml-4 cursor-pointer"
                      onClick={handleNameEdit}
                    />
                  </div>
                  {isEditingName ? (
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onKeyDown={handleNameSubmit}
                      className="text-[13px] bg-transparent border-b border-white/30 focus:outline-none"
                      autoFocus
                    />
                  ) : (
                    <span className="text-[13px] text-white-alpha-45">
                      {name}님
                    </span>
                  )}
                </div>
                {/* 이메일 섹션 */}
                <div className="flex flex-col items-start">
                  <div className="flex items-center mb-2">
                    <span className="text-[14px]">이메일</span>
                    <img
                      src="/imgs/Icon/Vector.png"
                      alt="이메일"
                      className="w-4 h-4 ml-4 cursor-pointer"
                      onClick={handleEmailEdit}
                    />
                  </div>
                  {isEditingEmail ? (
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onKeyDown={handleEmailSubmit}
                      className="text-[13px] bg-transparent border-b border-white/30 focus:outline-none"
                      autoFocus
                    />
                  ) : (
                    <span className="text-[13px] text-white-alpha-45">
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
                <AccordionContent>문서관리 내용</AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="bg-transparent">
                  커리큘럼 심사 상태
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex gap-1.5 overflow-x-auto">
                    {/* 검토하기 카드 */}
                    <div className="bg-brand-yellow rounded-lg p-2 min-w-[140px]">
                      <span className="text-black text-xs font-medium">
                        검토하기
                      </span>
                      <p className="text-black/50 text-[10px] mt-0.5">
                        (2-3주 소요)
                      </p>
                    </div>

                    {/* 운영진 검토중 카드 */}
                    <div className="bg-white/5 rounded-lg p-2 min-w-[140px]">
                      <span className="text-white text-xs font-medium">
                        운영진 검토중
                      </span>
                      <p className="text-white/50 text-[10px] mt-0.5">
                        (2-3주 소요)
                      </p>
                    </div>

                    {/* 1차 합격 카드 */}
                    <div className="bg-white/5 rounded-lg p-2 min-w-[140px]">
                      <span className="text-white text-xs font-medium">
                        1차 합격
                      </span>
                      <p className="text-white/50 text-[10px] mt-0.5">
                        (2-3주 소요)
                      </p>
                    </div>

                    {/* 오프라인 미팅 카드 */}
                    <div className="bg-white/5 rounded-lg p-2 min-w-[140px]">
                      <span className="text-white text-xs font-medium">
                        오프라인 미팅
                      </span>
                      <p className="text-white/50 text-[10px] mt-0.5">
                        (2-3주 소요)
                      </p>
                    </div>

                    {/* 촬영 계획중 카드 */}
                    <div className="bg-white/5 rounded-lg p-2 min-w-[140px]">
                      <span className="text-white text-xs font-medium">
                        촬영 계획중
                      </span>
                      <p className="text-white/50 text-[10px] mt-0.5">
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
                <AccordionContent>강사센터 가이드북 내용</AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mypage;
