import React, { useState } from 'react'
import UrIcon from '@/components/unretired/UrIcon'
import { IoMdClose } from 'react-icons/io'

type UrTooltipProps = {
    children: React.ReactNode // The element that triggers the tooltip
    content: React.ReactNode // The content to display inside the tooltip
    className?: string // Optional class for the tooltip container
    // Remove open and onClose props
    // open: boolean;
    // onClose: () => void;
}

export const UrTooltip: React.FC<UrTooltipProps> = ({
    children,
    content,
    className
    // Remove open and onClose from destructuring
    // open,
    // onClose
}) => {
    // Restore internal state for visibility
    const [isVisible, setIsVisible] = useState(false)

    // Restore hover handlers
    const handleMouseEnter = () => {
        setIsVisible(true)
    }

    const handleMouseLeave = () => {
        setIsVisible(false)
    }

    // Remove handleCloseClick
    // const handleCloseClick = () => {
    //   onClose();
    // };

    return (
        <div
            className="relative inline-block"
            // Restore hover handlers
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {children}
            {/* Use internal state to control visibility */}
            {isVisible && (
                <div
                    className={`border-ur-gray-scale-400 absolute z-50 flex w-fit flex-row gap-[12px] rounded-[12px] border-[1px] bg-white p-[16px] px-[16px] py-[12px] ${className || ''}`}
                    style={{
                        top: '100%',
                        left: '50%',
                        transform: 'translateX(-100%)',
                        marginTop: '5px'
                    }}
                >
                    <div>{content}</div>
                </div>
            )}
        </div>
    )
}
