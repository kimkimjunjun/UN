import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import useSaveStore from '../../store/useSaveStore'
import UrIcon from '../unretired/UrIcon'
import Sidebar from './Sidebar'

const Header: React.FC = ({ isMenuOpen, setIsMenuOpen, toggleDrawer }) => {
    const navigate = useNavigate()
    const location = useLocation()
    const [isAlarmActive, setIsAlarmActive] = useState(false)
    const [isUserActive, setIsUserActive] = useState(false)
    const [activeMenu, setActiveMenu] = useState('')
    const [isNotSaveModalOpen, setIsNotSaveModalOpen] = useState(false)
    const [nextMenu, setNextMenu] = useState<string | null>(null)
    const { isSaved } = useSaveStore()

    const handleAlarmClick = () => {
        setIsAlarmActive(!isAlarmActive)
        if (location.pathname !== '/alarm') {
            navigate('/alarm')
        } else {
            navigate('/main')
        }
    }

    const handleUserClick = () => {
        setIsUserActive(!isUserActive)
        if (location.pathname !== '/mypage') {
            navigate('/mypage')
        } else {
            navigate('/main')
        }
    }

    // 페이지가 /alarm일 때 자동으로 알람 활성화
    useEffect(() => {
        setIsAlarmActive(location.pathname === '/alarm')
    }, [location.pathname])

    useEffect(() => {
        const path = location.pathname.split('/')[1]
        setActiveMenu(path)
    }, [location.pathname])

    return (
        <>
            <div className="flex h-screen w-full flex-col bg-white">
                <header className="flex items-center justify-between bg-white p-4 shadow-md">
                    <div className="flex items-center gap-2">
                        <UrIcon
                            icon="menu"
                            onClick={toggleDrawer}
                            className="cursor-pointer"
                        />
                        <h1 className="text-2xl font-bold">Header</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <UrIcon
                            icon={isAlarmActive ? 'alarm-active' : 'alarm'}
                            onClick={handleAlarmClick}
                            className={`cursor-pointer ${
                                isAlarmActive ? 'text-blue-500' : ''
                            }`}
                        />
                        <UrIcon
                            icon={isUserActive ? 'user-active' : 'user'}
                            onClick={handleUserClick}
                            className={`cursor-pointer ${
                                isUserActive ? 'text-blue-500' : ''
                            }`}
                        />
                    </div>
                </header>
                <Sidebar isOpen={isMenuOpen} toggleDrawer={toggleDrawer} />
            </div>
            <div className="flex-grow bg-gray-100 p-4">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-xl font-bold">Main Content</h2>
                    <button
                        onClick={() => {
                            if (isSaved) {
                                navigate('/save')
                            } else {
                                setIsNotSaveModalOpen(true)
                            }
                        }}
                        className="rounded bg-blue-500 px-4 py-2 text-white"
                    >
                        Save
                    </button>
                </div>
                {/* Main content goes here */}
                <div className="rounded bg-white p-4 shadow-md">
                    <p>This is the main content area.</p>
                </div>
                {/* Not Save Modal */}
                {isNotSaveModalOpen && (
                    <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black">
                        <div className="rounded bg-white p-4 shadow-md">
                            <h3 className="text-lg font-bold">Warning</h3>
                            <p>
                                You have unsaved changes. Do you want to
                                proceed?
                            </p>
                            <div className="mt-4 flex justify-end">
                                <button
                                    onClick={() => setIsNotSaveModalOpen(false)}
                                    className="mr-2 rounded bg-gray-300 px-4 py-2"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        setIsNotSaveModalOpen(false)
                                        navigate('/save')
                                    }}
                                    className="rounded bg-blue-500 px-4 py-2 text-white"
                                >
                                    Proceed
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

export default Header
