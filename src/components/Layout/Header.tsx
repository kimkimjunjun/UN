import React, { useState } from 'react'
import { User } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

const Header: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [isAlarmActive, setIsAlarmActive] = useState(false)
  const [isUserActive, setIsUserActive] = useState(false)

  const handleAlarmClick = () => {
    setIsAlarmActive(!isAlarmActive)
    if (location.pathname !== '/alarm') {
      navigate('/alarm')
    } else {
      navigate('/main')
    }
  }

  const handleUserClick = () => {
    setIsUserActive(!isUserActive);
    if (location.pathname !== '/mypage') {
      navigate('/mypage');
    } else {
      navigate('/main');
    }
  };

  // 페이지가 /alarm일 때 자동으로 알람 활성화
  React.useEffect(() => {
    setIsAlarmActive(location.pathname === '/alarm')
  }, [location.pathname])

  return (
    <header className='fixed top-0 right-0 left-[240px] h-16 bg-neutral-black border-b border-white/10 px-4 flex items-center justify-end overflow-hidden z-50'>
      <div className='flex items-center gap-4'>
        <button 
          className='p-2 bg-transparent rounded-full transition-colors'
          onClick={handleAlarmClick}
        >
          <img 
            src="/imgs/Icon/알림.svg" 
            alt="알람" 
            className={`w-5 h-5 ${isAlarmActive ? 'brightness-200' : 'brightness-50'} transition-all`}
          />
        </button>
        <button 
          className='p-2 bg-transparent rounded-full transition-colors'
          onClick={handleUserClick}
        >
          <User 
            className={`w-5 h-5 ${isUserActive ? 'text-[#f8f8f8]' : 'text-[#828282]'} transition-colors`}
          />
        </button>
      </div>
    </header>
  )
}

export default Header