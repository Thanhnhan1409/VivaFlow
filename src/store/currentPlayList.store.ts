import { Track } from "@/entities";
import { create } from "zustand";

interface ICurrentPlayListState {
  currentPlayList: Track[];
  setCurrentPlayList: (currentPlayList: Track[]) => void; 
  addItemToCurrentPlayList: (item: Track) => void;
  removeItemFromCurrentPlayList: (item: number) => void;
}

const initialCurrentPlayListState: Pick<ICurrentPlayListState, "currentPlayList"> = {
  currentPlayList: [],
};

export const useCurrentPlayListStore = create<ICurrentPlayListState>((set) => ({
  ...initialCurrentPlayListState,
  setCurrentPlayList: (currentPlayList: Track[]) => set(() => ({currentPlayList})),
  addItemToCurrentPlayList: (item: Track) => set((state) => ({
    currentPlayList: [...state.currentPlayList, item],
  })),
  removeItemFromCurrentPlayList: (item: number) => set((state) => ({
    currentPlayList: state.currentPlayList.filter((track) => track.id !== item),
  })),
}));