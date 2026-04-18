import { create } from 'zustand'

interface VerifyState {
  status: 'idle' | 'scanning' | 'success' | 'failed'
  progress: number
  currentPromptIndex: number
  setStatus: (status: VerifyState['status']) => void
  setProgress: (progress: number) => void
  nextPrompt: () => void
  reset: () => void
}

export const useVerifyStore = create<VerifyState>((set) => ({
  status: 'scanning',
  progress: 0,
  currentPromptIndex: 0,
  setStatus: (status) => set({ status }),
  setProgress: (progress) => set({ progress }),
  nextPrompt: () =>
    set((state) => ({
      currentPromptIndex: (state.currentPromptIndex + 1) % 4,
    })),
  reset: () =>
    set({ status: 'idle', progress: 0, currentPromptIndex: 0 }),
}))
