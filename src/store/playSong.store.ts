import { create } from "zustand";

interface IPlaySongState {
  isPlay: boolean;
  setIsPlay: (isPlay: boolean) => void;
}

const initialPlaySongState: Pick<IPlaySongState, "isPlay"> = {
  isPlay: false,
};

export const usePlaySongStore = create<IPlaySongState>((set) => ({
  ...initialPlaySongState,
  isPlay: false,
  setIsPlay: (isPlay) => set(() => ({ isPlay })),
}));