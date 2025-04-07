import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import NotSaveModal from '../Modal/NotSaveModal'
import useSaveStore from '../../store/useSaveStore'
import UrIcon from '../unretired/UrIcon'

const Sidebar: React.FC = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const [activeMenu, setActiveMenu] = useState('')
    const [isNotSaveModalOpen, setIsNotSaveModalOpen] = useState(false)
    const [nextMenu, setNextMenu] = useState<string | null>(null)
    const { isSaved } = useSaveStore()

    const handleMenuClick = (menu: string) => {
        if (!isSaved) {
            setNextMenu(menu)
            setIsNotSaveModalOpen(true)
        } else {
            setActiveMenu(menu)
            navigate(`/${menu}`)
        }
    }

    const handleConfirmMenuChange = () => {
        if (nextMenu) {
            setActiveMenu(nextMenu)
            navigate(`/${nextMenu}`)
            setNextMenu(null)
        }
        setIsNotSaveModalOpen(false)
    }

    useEffect(() => {
        const path = location.pathname.split('/')[1]
        setActiveMenu(path)
    }, [location.pathname])

    const getMenuStyle = (menu: string) => {
        return {
            backgroundColor: activeMenu === menu ? 'blue-2' : 'transparent',
            '&.Mui-selected': {
                backgroundColor: 'blue-2',
                '&:hover': {
                    backgroundColor: '#3348CBE6'
                }
            },
            '&:hover': {
                backgroundColor: 'transparent'
            }
        }
    }

    return (
        <>
            <div className="flex h-screen w-full flex-col bg-white">
                <header className="flex items-center justify-between bg-white p-4 shadow-md">
                    <h1 className="text-2xl font-bold">Sidebar</h1>
                </header>
                <nav className="flex flex-col items-start space-y-2 p-4">
                    <UrIcon
                        icon="home"
                        onClick={() => handleMenuClick('home')}
                        style={getMenuStyle('home')}
                    />
                    <UrIcon
                        icon="alarm"
                        onClick={() => handleMenuClick('alarm')}
                        style={getMenuStyle('alarm')}
                    />
                    <UrIcon
                        icon="mypage"
                        onClick={() => handleMenuClick('mypage')}
                        style={getMenuStyle('mypage')}
                    />
                </nav>
                <footer className="flex items-center justify-center bg-white p-4 shadow-md">
                    <p className="text-gray-500">© 2023 Your Company</p>
                </footer>
            </div>
            <NotSaveModal
                isOpen={isNotSaveModalOpen}
                onClose={() => setIsNotSaveModalOpen(false)}
                onConfirm={handleConfirmMenuChange}
            />
        </>
    )
}

export default Sidebar
