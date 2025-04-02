import { create } from "zustand";

interface ISongModalState {
  isOpenSongModal: boolean;
  setIsOpenSongModal: (isOpen: boolean) => void;
}

const initialSongModalState: Pick<ISongModalState, 'isOpenSongModal'> = {
  isOpenSongModal: false,
}

export const useSongModalStore = create<ISongModalState>((set) => ({
  ...initialSongModalState,
  isOpenSongModal: false,
  setIsOpenSongModal: (isOpenSongModal) => set(() => ({ isOpenSongModal })),
}));
