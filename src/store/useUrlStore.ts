import { create } from 'zustand'

interface UrlState {
    urls: string[]
    addUrl: (url: string) => void
    removeUrl: (index: number) => void
}

const useUrlStore = create<UrlState>((set) => ({
    urls: [],
    addUrl: (url: string) => set((state) => ({ urls: [...state.urls, url] })),
    removeUrl: (index: number) =>
        set((state) => ({
            urls: state.urls.filter((_, i) => i !== index)
        }))
}))

export default useUrlStore
