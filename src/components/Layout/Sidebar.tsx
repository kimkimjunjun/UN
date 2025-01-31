import React, { useState, useEffect } from 'react'
import { ChevronRight } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import NotSaveModal from '../Modal/NotSaveModal'
import useSaveStore from '../../store/useSaveStore'

const Sidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState('');
  const [isNotSaveModalOpen, setIsNotSaveModalOpen] = useState(false);
  const [nextMenu, setNextMenu] = useState<string | null>(null);
  const { isSaved } = useSaveStore();

  const handleMenuClick = (menu: string) => {
    if (!isSaved) {
      setNextMenu(menu);
      setIsNotSaveModalOpen(true);
    } else {
      setActiveMenu(menu);
      navigate(`/${menu}`);
    }
  };

  const handleConfirmMenuChange = () => {
    if (nextMenu) {
      setActiveMenu(nextMenu);
      navigate(`/${nextMenu}`);
      setNextMenu(null);
    }
    setIsNotSaveModalOpen(false);
  };

  useEffect(() => {
    const path = location.pathname.split('/')[1];
    setActiveMenu(path);
  }, [location.pathname]);

  return (
    <aside className='fixed top-0 left-0 bottom-0 w-[240px] h-2/3 bg-neutral-black text-white'>
      {/* 로고 영역 */}
      <div
        className='h-16 flex items-center px-4 gap-2 border-b border-white/10 cursor-pointer hover:opacity-80 transition-opacity'
        onClick={() => handleMenuClick('main')}
      >
        <div className='flex items-center gap-2'>
          <img src="imgs/logo/LoginPage_Logo.png" alt="logo" className='w-10 h-6' />
          <span className='font-bold'>강사 센터</span>
        </div>
      </div>

      {/* 메뉴 영역 */}
      <nav className='py-2'>
        <div className='px-4 space-y-4'>
          {/* 메인 페이지 */}
          <div className='space-y-1'>
            <div
              className={`pl-4 rounded-md py-2 flex items-center justify-between cursor-pointer transition-colors ${activeMenu === 'main' ? 'bg-brand-blue' : 'hover:bg-white/5'
                }`}
              onClick={() => handleMenuClick('main')}
            >
              <span className='text-16'>메인 페이지</span>
            </div>
          </div>

          {/* 강의 관련 메뉴 */}
          <div className='space-y-1'>
            <div
              className={`pl-4 rounded-md py-2 flex items-center justify-between cursor-pointer transition-colors ${activeMenu === 'lecture' ? 'bg-brand-blue' : 'hover:bg-white/5'
                }`}
              onClick={() => handleMenuClick('lecture')}
            >
              <span className='text-16'>강연・강의</span>
              <ChevronRight className='w-4 h-4 text-white/50' />
            </div>
            <div className='pl-4 rounded-md py-2 flex items-center justify-between cursor-pointer hover:bg-white/5'>
              <span className='text-16'>성과 분석 (준비중)</span>
              <ChevronRight className='w-4 h-4 text-white/50' />
            </div>
            <div className='pl-4 rounded-md py-2 flex items-center justify-between cursor-pointer hover:bg-white/5'>
              <span className='text-16'>Un:retired 초대</span>
              <ChevronRight className='w-4 h-4 text-white/50' />
            </div>
          </div>

          {/* 주문/정산 관련 메뉴 */}
          <div className='space-y-1'>
            <div className='pl-4 rounded-md py-2 flex items-center justify-between cursor-pointer hover:bg-white/5'>
              <span className='text-16'>파일 요청 내역</span>
              <ChevronRight className='w-4 h-4 text-white/50' />
            </div>
            <div className='pl-4 rounded-md py-2 flex items-center justify-between cursor-pointer hover:bg-white/5'>
              <span className='text-16'>주문 및 배송 (준비중)</span>
              <ChevronRight className='w-4 h-4 text-white/50' />
            </div>
            <div className='pl-4 rounded-md py-2 flex items-center justify-between cursor-pointer hover:bg-white/5'>
              <span className='text-16'>클래스 정산 (준비중)</span>
              <ChevronRight className='w-4 h-4 text-white/50' />
            </div>
          </div>

          {/* 관리자 관련 메뉴 */}
          <div className='space-y-1'>
            <div className='pl-4 rounded-md py-2 flex items-center justify-between cursor-pointer hover:bg-white/5'>
              <span className='text-16'>강사 교육 센터</span>
              <ChevronRight className='w-4 h-4 text-white/50' />
            </div>
            <div className={`pl-4 rounded-md py-2 flex items-center justify-between cursor-pointer transition-colors ${activeMenu === 'admin' ? 'bg-brand-blue' : 'hover:bg-white/5'
                }`}
                onClick={() => handleMenuClick('admin')}
            >
              <span className='text-16'>관리자 페이지</span>
              <ChevronRight className='w-4 h-4 text-white/50' />
            </div>
          </div>
        </div>
      </nav>

      <NotSaveModal
        isOpen={isNotSaveModalOpen}
        onClose={() => setIsNotSaveModalOpen(false)}
        onConfirm={handleConfirmMenuChange}
      />
    </aside>
  )
}

export default Sidebar