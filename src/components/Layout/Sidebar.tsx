import React from 'react'
import { ChevronRight } from 'lucide-react'

const Sidebar: React.FC = () => {
  const menuItems = [
    { id: 1, title: '메인 페이지', isActive: true },
    { id: 2, title: '강의・정책', hasArrow: true },
    { id: 3, title: '성과 분석 (준비중)', hasArrow: true },
    { id: 4, title: 'Un:retired 조대', hasArrow: true },
    { id: 5, title: '파일 요청 내역', hasArrow: true },
    { id: 6, title: '주문 및 배송 (준비중)', hasArrow: true },
    { id: 7, title: '클래스 정산 (준비중)', hasArrow: true },
    { id: 8, title: '강사 교육 센터', hasArrow: true },
    { id: 9, title: '관리자 페이지', hasArrow: true },
  ]

  return (
    <aside className='fixed top-0 left-0 bottom-0 w-[240px] bg-neutral-black text-white'>
      {/* 로고 영역 */}
      <div className='h-16 flex items-center px-4 gap-2 border-b border-white/10'>
        <div className='flex items-center gap-2'>
          <img src="/logo.png" alt="logo" className='w-8 h-8' />
          <span className='font-bold'>강사 센터</span>
        </div>
      </div>

      {/* 메뉴 영역 */}
      <nav className='py-2'>
        {menuItems.map((item) => (
          <div 
            key={item.id} 
            className={`px-4 py-2 flex items-center justify-between cursor-pointer
              ${item.isActive ? 'bg-brand-blue' : 'hover:bg-white/5'}`}
          >
            <span className='text-14'>{item.title}</span>
            {item.hasArrow && <ChevronRight className='w-4 h-4 text-white/50' />}
          </div>
        ))}
      </nav>

      {/* 하단 영역 */}
      <div className='absolute bottom-0 w-full border-t border-white/10'>
        <div className='flex justify-between px-4 py-2 text-13 text-white/50'>
          <span>Un:Retired</span>
          <span>text</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar