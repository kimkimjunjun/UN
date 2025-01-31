import React from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import Footer from './Footer';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className='min-h-screen bg-neutral-black text-white'>
      <Header />
      <Sidebar />
      <main className='ml-[240px] h-full'>
        {children}
      </main>
      <Footer />
    </div>
  )
}

export default Layout