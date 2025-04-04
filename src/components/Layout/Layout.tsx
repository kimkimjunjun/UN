import React, { useState } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import Footer from './Footer'

interface LayoutProps {
    children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleDrawer =
        (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
            if (
                event &&
                event.type === 'keydown' &&
                ((event as React.KeyboardEvent).key === 'Tab' ||
                    (event as React.KeyboardEvent).key === 'Shift')
            ) {
                return
            }

            setIsMenuOpen(open)
        }

    return (
        <>
            <div className="flex h-screen w-full flex-col bg-white">
                <Header
                    isMenuOpen={isMenuOpen}
                    setIsMenuOpen={setIsMenuOpen}
                    toggleDrawer={toggleDrawer}
                />
                <Sidebar isMenuOpen={isMenuOpen} toggleDrawer={toggleDrawer} />
                <main className="flex-grow p-8">{children}</main>
                <Footer />
            </div>
        </>
    )
}

export default Layout
