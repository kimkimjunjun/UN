import React from 'react'

const NotFountPage: React.FC = () => {
    return (
        <div className="mt-[64px] flex h-full w-full flex-row px-[24px] py-[252px]">
            <div className="flex h-full w-full flex-col items-center justify-center gap-[24px]">
                <img
                    src="imgs/logo/not_found.png"
                    alt="logo"
                    className="h-[200px] w-[200px]"
                />
                <div className="title-L text-white-100">
                    서비스 준비중입니다.
                    <br />곧 만나뵈요!
                </div>
            </div>
        </div>
    )
}

export default NotFountPage
