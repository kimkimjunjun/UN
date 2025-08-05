import { UrAdminSideBar } from '@/components/unretired/UrAdminSideBar'
import UrIcon from '@/components/unretired/UrIcon'
import { UrText } from '@/components/unretired/UrText'
import { UrTextField } from '@/components/unretired/UrTextField'
import { useBreakpoint } from '@/hooks/useBreakpoint'
import { useCallback, useState } from 'react'

export const mockData = [
    {
        name: '최윤정',
        role: '강사',
        email: 'unretired@gmail.com',
        joinDate: '25.01.01',
        suspensionStatus: '-'
    },
    {
        name: '최윤정',
        role: '수강생',
        email: 'unretired@gmail.com',
        joinDate: '25.01.01',
        suspensionStatus: '25.03.31'
    },
    {
        name: '최윤정',
        role: '수강생',
        email: 'unretired@gmail.com',
        joinDate: '25.01.01',
        suspensionStatus: '영구정지'
    }
]

export const AdminMemberInformationPage = () => {
    const [text, setText] = useState('')
    const breakpoint = useBreakpoint()
    const isMobile = breakpoint === 'mobile'
    const memberList = mockData

    const renderTableRows = useCallback(() => {
        // if (isLoading) {
        //     return (
        //         <tr>
        //             <td colSpan={6} className={'py-8 text-center'}>
        //                 <UrLoadingSpinner className={'h-fit'} />
        //             </td>
        //         </tr>
        //     )
        // }
        // if (error) {
        //     return (
        //         <tr>
        //             <td colSpan={6} className={'py-8 text-center'}>
        //                 <UrText text={'오류가 발생 했습니다'} />
        //             </td>
        //         </tr>
        //     )
        // }
        if (!memberList) {
            return <></>
        }
        if (memberList.length <= 0)
            return (
                <tr>
                    <td colSpan={5} className={'py-8 text-center'}>
                        <UrText text={'결제 내역이 없습니다'} />
                    </td>
                </tr>
            )

        return (
            <>
                {memberList.map((member, index) => (
                    <tr key={index}>
                        <td className="border-ur-gray-scale-300 border-r px-4 py-4">
                            {member.name}
                        </td>
                        <td className="border-ur-gray-scale-300 border-r px-4 py-4">
                            {member.role}
                        </td>
                        <td className="border-ur-gray-scale-300 border-r px-4 py-4">
                            {member.email}
                        </td>
                        <td className="border-ur-gray-scale-300 border-r px-4 py-4">
                            {member.joinDate}
                        </td>
                        <td className="border-ur-gray-scale-300 border-r px-4 py-4">
                            {member.suspensionStatus}
                        </td>
                    </tr>
                ))}
            </>
        )
    }, [memberList])

    // TODO: 반응형 디자인은 수정이 용이하도록 임의 지정, 디자인 나오면 디자인에 맞게 수정 필요
    return (
        <div className="flex w-full flex-row">
            <UrAdminSideBar />
            <div
                className={`flex-1 ${
                    isMobile ? 'px-4 py-4' : 'px-[110px] py-[24px]'
                }`}
            >
                <div
                    className={`flex justify-between ${
                        isMobile ? 'flex-col gap-4' : 'flex-row'
                    }`}
                >
                    <UrText
                        text="회원 정보 관리"
                        variant={isMobile ? 'title-s' : 'title-l'}
                    />
                    <UrTextField
                        placeholder={'검색어를 입력해주세요.'}
                        placeholderStyle="text-ur-grey-2"
                        value={text}
                        type="text"
                        onChange={(value) => setText(value)}
                        trailing={
                            <UrIcon
                                name={'search_icon'}
                                color="#AAAAAA"
                                forceReact={true}
                            />
                        }
                        className={isMobile ? 'max-w-full' : 'max-w-[480px]'}
                    />
                </div>
                <div className="mt-[40px]">
                    <div className="border-ur-gray-scale-500 overflow-x-auto rounded-md border-[1px]">
                        <table className="divide-ur-gray-scale-500 min-w-full divide-y">
                            <thead className="bg-ur-gray-scale-200">
                                <tr className={'text-nowrap'}>
                                    <th className="border-ur-gray-scale-300 text-ur-gray-scale-900 border-r px-4 py-4 text-left font-medium tracking-wider uppercase">
                                        이름
                                    </th>
                                    <th className="border-ur-gray-scale-300 text-ur-gray-scale-900 border-r px-4 py-4 text-left font-medium tracking-wider uppercase">
                                        상태
                                    </th>
                                    <th className="border-ur-gray-scale-300 text-ur-gray-scale-900 border-r px-4 py-4 text-left font-medium tracking-wider uppercase">
                                        이메일
                                    </th>
                                    <th className="border-ur-gray-scale-300 text-ur-gray-scale-900 border-r px-4 py-4 text-left font-medium tracking-wider uppercase">
                                        가입일
                                    </th>
                                    <th className="border-ur-gray-scale-300 text-ur-gray-scale-900 border-r px-4 py-4 text-left font-medium tracking-wider uppercase">
                                        이용 정지 상태
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-ur-gray-scale-200 w-full divide-y">
                                {renderTableRows()}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
