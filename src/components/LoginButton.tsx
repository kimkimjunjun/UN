import React from 'react'

import { Button } from '@/components/ui/button'

interface LoginButtonProps {
    icon: React.ReactNode
    label?: string
    onClick: () => void
}

const LoginButton: React.FC<LoginButtonProps> = ({ icon, label, onClick }) => {
    return (
        <Button
            variant="outline"
            className="flex h-[50px] w-full items-center justify-center gap-2 rounded-lg border border-gray-300 transition duration-200 hover:bg-gray-100"
            onClick={onClick}
        >
            {icon}
            {label && <span className="text-base font-semibold">{label}</span>}
        </Button>
    )
}

export default LoginButton
