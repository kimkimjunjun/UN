import React from 'react'
import { useNavigate } from 'react-router-dom'

const AdminPage: React.FC = () => {
    const navigate = useNavigate()

    const applicants = Array(5).fill({
        title: '지원자 정보 열람하기',
        date: '2024. 09. 29'
    })

    const handleSpeechVolunteer = (category: string) => {
        if (category === '강연 지원자') {
            navigate('/admin/speech-volunteer')
        } else if (category === '강의 지원자') {
            navigate('/admin/lecture-volunteer')
        }
    }

    return (
        <div className="bg-neutral-black flex min-h-screen items-center justify-center p-8 text-white">
            <div className="w-full max-w-7xl">
                <h1 className="fontFamily-pretendard mb-4 text-start text-[34px] font-bold">
                    관리자 페이지
                </h1>
                <p className="mb-8 text-start text-[20px] text-white/50">
                    지원 서류 검토
                </p>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {['강연 지원자', '강의 지원자'].map((category, index) => (
                        <div
                            key={index}
                            className="bg-neutral-dark-gray rounded-lg p-6"
                        >
                            <h2 className="fontFamily-pretendard mb-4 text-[24px] font-bold">
                                {category}
                            </h2>
                            <div className="space-y-2">
                                {applicants.map((applicant, idx) => (
                                    <div
                                        key={idx}
                                        className="hover:bg-neutral-light-gray flex cursor-pointer items-center justify-between rounded-lg bg-black p-3 transition-colors"
                                    >
                                        <span className="text-[16px]">
                                            {applicant.title}
                                        </span>
                                        <span className="text-[14px] text-white/50">
                                            {applicant.date}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <button
                                className="mt-4 bg-transparent text-white/50 underline transition-colors hover:text-white"
                                onClick={() => handleSpeechVolunteer(category)}
                            >
                                모든 항목 보기
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default AdminPage
