import { useState } from 'react'
import { saveSearchKeyword } from './useSearchKeywordHistory'

interface useSearchProps {
    setCurrentPage?: (pageNum: number) => void
    setCurrentTab?: (str: string) => void
}
const useSearch = ({ setCurrentTab, setCurrentPage }: useSearchProps) => {
    const [text, setText] = useState('') // 검색 input
    const [searchQuery, setSearchQuery] = useState('') // 실제 검색어

    const [isFocused, setIsFocused] = useState(false) // 검색창 foucus 상태

    /** 검색 처리 함수 */
    const handleSearch = () => {
        if (!text) {
            setSearchQuery('')
            return
        }

        setSearchQuery(text)
        if (setCurrentPage) {
            setCurrentPage(1) // 새 검색은 1페이지로
        }
        if (setCurrentTab) {
            setCurrentTab('')
        }
        setIsFocused(false) // 포커스 해제
        saveSearchKeyword(text) // 검색어 저장
    }

    // 엔터 감지시 검색 처리
    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault()
            handleSearch()
        }
    }
    return {
        text,
        setText,
        searchQuery,
        setSearchQuery,
        isFocused,
        setIsFocused,
        handleSearch,
        onKeyDown
    }
}

export default useSearch
