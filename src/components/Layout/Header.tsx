import React from 'react'
import { Bell, User } from 'lucide-react'

const Header: React.FC = () => {
  return (
    <header className='fixed top-0 right-0 left-[240px] h-16 bg-neutral-black border-b border-white/10 px-4 flex items-center justify-end'>
      <div className='flex items-center gap-4'>
        <button className='p-2 bg-white/5 rounded-full'>
          <Bell className='w-5 h-5 text-white' />
        </button>
        <button className='p-2 bg-white/5 rounded-full'>
          <User className='w-5 h-5 text-white' />
        </button>
      </div>
    </header>
  )
}

export default Header