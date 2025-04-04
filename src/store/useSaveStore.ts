import { create } from 'zustand'

interface SaveState {
    isSaved: boolean
    setIsSaved: (saved: boolean) => void
}

const useSaveStore = create<SaveState>((set) => ({
    isSaved: true,
    setIsSaved: (saved) => set({ isSaved: saved })
}))

export default useSaveStore
