import { useEffect, useState } from 'react'
import {
    getSearchKeywordsHistory,
    removeSearchKeywordHistory,
    saveSearchKeyword
} from '../hooks/useSearchKeywordHistory.ts'
import { SearchKeyword } from '../types/searchKeyword.ts'
import { UrText } from '@/components/unretired/UrText.tsx'
import UrIcon from '@/components/unretired/UrIcon.tsx'

const UrVolunteerSearchHistoryList = () => {
    const [keywordList, setKeywordList] = useState<SearchKeyword[]>(() =>
        getSearchKeywordsHistory()
    )

    useEffect(() => {
        saveSearchKeyword('김태욱')
        saveSearchKeyword('권기문')
    }, [])

    const handleRemoveKeyword = (keyword: string) => {
        removeSearchKeywordHistory(keyword)
        setKeywordList(getSearchKeywordsHistory()) // 삭제 후 바로 반영
    }
    return (
        <div className="border-ur-gray-scale-550 absolute top-full left-0 flex h-[320px] w-full translate-y-3 flex-col rounded-[10px] border-2 bg-white p-4">
            {keywordList.map((item, index) => (
                <div key={index} className="flex h-12 items-center gap-2">
                    <div
                        className="w-full"
                        // onClick={() => {}} 추후 검색어 클릭 시 검색 기능 추가 예정
                    >
                        <UrText
                            text={item.keyword}
                            variant="body-l"
                            className="w-full cursor-pointer hover:font-bold"
                        />
                    </div>

                    <UrIcon
                        name="close_icon"
                        forceReact={true}
                        color="#888888"
                        className="cursor-pointer"
                        onClick={() => handleRemoveKeyword(item.keyword)}
                    />
                </div>
            ))}
        </div>
    )
}

export default UrVolunteerSearchHistoryList
