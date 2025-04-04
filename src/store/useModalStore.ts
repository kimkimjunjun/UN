import { create } from 'zustand'

interface ModalState {
    isMarketingModalOpen: boolean
    setIsMarketingModalOpen: (isOpen: boolean) => void
}

const useModalStore = create<ModalState>((set) => ({
    isMarketingModalOpen: false,
    setIsMarketingModalOpen: (isOpen) => set({ isMarketingModalOpen: isOpen })
}))

export default useModalStore
