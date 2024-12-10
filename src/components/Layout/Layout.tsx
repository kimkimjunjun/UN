import React from 'react'
import Header from './Header'
import Sidebar from './Sidebar'

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className='min-h-screen bg-neutral-black text-white'>
      <Header />
      <Sidebar />
      <main className='ml-[240px] min-h-screen'>
        {children}
      </main>
    </div>
  )
}

export default Layout