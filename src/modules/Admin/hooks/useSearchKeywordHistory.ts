import { SearchKeyword } from '../types/searchKeyword'

const STORAGE_KEY = 'recent_keywords'
const MAX_KEYWORDS = 6 // 최대 6개의 검색어만 저장
const TTL = 1000 * 60 * 60 * 24 * 14 // 검색어를 최근 2주의 값만 불러와야함

/** 사용자가 검색함 keyword를 localStorage에 저장*/
export const saveSearchKeyword = (keyword: string) => {
    const now = Date.now()
    const raw = localStorage.getItem(STORAGE_KEY)

    let stored: SearchKeyword[] = []

    try {
        stored = raw ? JSON.parse(raw) : []
    } catch {
        // 저장된 값이 잘못된 경우 초기화
        stored = []
    }

    // 2주 초과된 키워드 제거
    stored = stored.filter((item) => now - item.savedAt <= TTL)

    // 중복 제거
    stored = stored.filter((item) => item.keyword !== keyword)

    // 맨 앞에 새 키워드 추가
    stored.unshift({ keyword, savedAt: now })

    // 최대 6개까지만 유지
    stored = stored.slice(0, MAX_KEYWORDS)

    // 다시 저장
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored))
}

/** 2주 이내의 유효한 검색 기록만 불러오기 */
export const getSearchKeywordsHistory = (): SearchKeyword[] => {
    const now = Date.now()
    const raw = localStorage.getItem(STORAGE_KEY)

    if (!raw) return []

    try {
        const parsed: SearchKeyword[] = JSON.parse(raw)

        // 2주 이내만 필터링
        const validKeywords = parsed.filter((item) => now - item.savedAt <= TTL)

        // 만약 만료된 데이터가 있다면 정리해서 다시 저장
        if (validKeywords.length !== parsed.length) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(validKeywords))
        }

        return validKeywords
    } catch {
        return []
    }
}

/** 특정 검색어(keyword) 하나 삭제 */
export const removeSearchKeywordHistory = (keyword: string) => {
    const now = Date.now()
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return

    try {
        const parsed: SearchKeyword[] = JSON.parse(raw)

        // 2주 이내 + 삭제할 keyword 제외
        const filtered = parsed.filter(
            (item) => now - item.savedAt <= TTL && item.keyword !== keyword
        )

        localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
    } catch {
        // 잘못된 데이터일 경우 아무 작업 안 함
    }
}
