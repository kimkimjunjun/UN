import React from 'react'
import NotFoundImage from '@/assets/images/not_found.svg'
import { UrText } from '@/components/unretired/UrText'

const NotFountPage: React.FC = () => {
    return (
        <div className="flex h-full w-full flex-row">
            <div className="flex h-full w-full flex-col items-center justify-center gap-[24px]">
                <img
                    src={NotFoundImage}
                    alt="logo"
                    className="h-[200px] w-[200px]"
                />
                <div className="text-ur-grey-1 dark:text-ur-white flex flex-col items-center justify-center">
                    <UrText variant="title-s" text="서비스 준비중입니다." />
                    <UrText variant="title-s" text="곧 만나뵈요!" />
                </div>
            </div>
        </div>
    )
}

export default NotFountPage
