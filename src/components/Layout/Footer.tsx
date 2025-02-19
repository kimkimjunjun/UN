import React from "react";

const Footer: React.FC = () => {
  return (
    <div className='flex items-end w-full h-auto'>
      <div className='w-full bg-grey-3 py-[40px]'>
        <div className='p-[24px] flex flex-row justify-between'>
          <img
            src='imgs/logo/logo_symbol2.png'
            alt='logo2'
            className='w-[146px] h-[23px]'
          />
          <div className='flex flex-row gap-[24px] text-[#828282] title-XS'>
            <span className='hover:text-white'>크리에이터 이용 약관</span>
            <span className='hover:text-white'>채용 및 대외 협력</span>
          </div>
        </div>
        <div className='px-[24px] py-[12px] flex flex-row'>
          <div className='gap-[8px] flex flex-col text-grey-2 body-S'>
            <div className='flex flex-row gap-[16px]'>
              <span>주식회사 0000000</span>
              <span>대표 000</span>
              <span>주소가 들어갑니다 주소를 넣어주세요.</span>
            </div>
            <div className='flex flex-row gap-[16px]'>
              <span>대표전화 : 대표전화번호가 들어갑니다</span>
              <span>이메일 : 이메일 주소가 들어갑니다</span>
            </div>
            <div className='flex flex-row gap-[16px]'>
              <span>사업자등록번호 : 사업자 등록번호가들어갑니다 </span>
              <span>통신판매업신고 : 통신판매업신고번호가 들어갑니다</span>
            </div>
            <div className='flex flex-row gap-[16px]'>
              <span>©Un:Retired All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
