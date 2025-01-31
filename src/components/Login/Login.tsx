import React from 'react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const navigate = useNavigate()

  const handleNaverLogin = () => {
    onLogin()
    navigate('/main')
  }

  return (
    <div className='flex flex-col h-[calc(100vh-100px)]'>
      {/* 메인 컨텐츠 영역 */}
      <div className='flex-1 flex flex-col items-center justify-center gap-8'>
        {/* 로고 및 환영 메시지 */}
        <div className='flex flex-col items-center gap-6'>
          <div className='flex items-center gap-2'>
            <img 
              src="imgs/logo/LoginPage_Logo.png" 
              alt="Un:Retired" 
              className='w-[125px] h-[75px]'
            />
          <p className='text-[72px] fontFamily-pretendard font-bold'>Un:Retired</p>
          </div>
          <div className='flex flex-col items-center text-white gap-2'>
            <h1 className='text-[42px] fontFamily-pretendard font-bold'>강사센터에 오신 것을 환영합니다.</h1>
            <p className='text-[42px] fontFamily-pretendard font-bold'>로그인 후 이용해주세요.</p>
          </div>
        </div>

        {/* SNS 로그인 버튼 */}
        <div className='flex flex-col items-center gap-4 w-full max-w-[320px]'>
          <p className='text-white/50 text-14'>SNS로 간편하게 로그인하기</p>
          <div className='flex flex-row w-full gap-3'>
            <Button 
              className='w-full h-12 bg-[#00BF19] hover:bg-[#00BF19]/90 text-white'
              onClick={handleNaverLogin}
            >
              <img src="imgs/logo/Naver.png" alt="네이버" className='w-[16px] h-[16px] mr-2' />
              네이버 로그인
            </Button>
            <Button 
              className='w-full h-12 bg-[#FEE500] hover:bg-[#FEE500]/90 text-black'
            >
              <img src="imgs/logo/kakaologo.png" alt="카카오" className='w-[18px] h-[18px] mr-2' />
              카카오 로그인
            </Button>
          </div>
        </div>

        {/* 회원가입 링크 */}
        <div className='flex flex-col items-center gap-2'>
          <p className='text-white/50 text-14'>아직 Un:Retired의 회원이 아니라면?</p>
          <a href="#" className='text-14 text-white underline'>이메일로 회원가입하기</a>
        </div>
      </div>

    </div>
  )
}

export default Login
