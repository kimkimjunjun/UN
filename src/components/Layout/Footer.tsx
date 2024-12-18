import React from 'react'

const Footer: React.FC = () => {
    return (
        <div className="w-full h-auto flex items-end">
            <div className="w-full px-4 border-t border-white/10">
                <div className="flex justify-between py-2">
                    <div className="text-13 text-white/50">
                        <span>Un:Retired</span>
                        <span className="ml-2">text</span>
                    </div>
                    <div className="flex gap-4 text-13 text-white/50">
                        <a href="#" className="hover:text-white">크리에이터 이용 약관</a>
                        <span>|</span>
                        <a href="#" className="hover:text-white">채용 및 대외 협력</a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer