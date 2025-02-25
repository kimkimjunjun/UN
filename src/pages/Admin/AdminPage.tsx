import React from 'react';
import { useNavigate } from 'react-router-dom';


const AdminPage: React.FC = () => {

    const navigate = useNavigate();

    const applicants = Array(5).fill({
        title: '지원자 정보 열람하기',
        date: '2024. 09. 29'
    });

    const handleSpeechVolunteer = (category: string) => {
        if(category === '강연 지원자') {
            navigate('/admin/speech-volunteer');
        } else if(category === '강의 지원자') {
            navigate('/admin/lecture-volunteer');
        }
    }

    return (
        <div className="p-8 min-h-screen bg-neutral-black text-white flex items-center justify-center">
            <div className="w-full max-w-7xl">
                <h1 className="text-[34px] fontFamily-pretendard font-bold mb-4 text-start">관리자 페이지</h1>
                <p className="text-[20px] text-white/50 mb-8 text-start">지원 서류 검토</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {['강연 지원자', '강의 지원자'].map((category, index) => (
                        <div key={index} className="bg-neutral-dark-gray p-6 rounded-lg">
                            <h2 className="text-[24px] fontFamily-pretendard font-bold mb-4">{category}</h2>
                            <div className="space-y-2 ">
                                {applicants.map((applicant, idx) => (
                                    <div key={idx} className="flex justify-between items-center p-3 bg-black rounded-lg hover:bg-neutral-light-gray cursor-pointer transition-colors">
                                        <span className="text-[16px]">{applicant.title}</span>
                                        <span className="text-[14px] text-white/50">{applicant.date}</span>
                                    </div>
                                ))}
                            </div>
                            <button className="mt-4 text-white/50 hover:text-white transition-colors bg-transparent underline" onClick={() => handleSpeechVolunteer(category)}>모든 항목 보기</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminPage;
