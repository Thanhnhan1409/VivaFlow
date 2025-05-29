import { Playlist, Track } from "@/entities";
import { create } from "zustand";

interface ICurrentPlayListState {
  currentPlayListWithTracks: Track[];
  currentPlayList: Playlist;
  setCurrentPlayList: (currentPlayList: Playlist) => void;
  setCurrentPlayListWithTracks: (currentPlayListWithTracks: Track[]) => void; 
  addItemToCurrentPlayListWithTracks: (item: Track) => void;
  removeItemFromCurrentPlayListWithTracks: (item: number) => void;
}

const initialCurrentPlayListState: Pick<ICurrentPlayListState, "currentPlayListWithTracks"| "currentPlayList"> = {
  currentPlayListWithTracks: [],
  currentPlayList: {
    id: -1,
    name: "",
    description: "",
    coverImageUrl: "",
    ownerUserId: 0,
    createdAt: null,
    updatedAt: null,
    trackCount: 0
  },
};

export const useCurrentPlayListStore = create<ICurrentPlayListState>((set) => ({
  ...initialCurrentPlayListState,
  setCurrentPlayList: (currentPlayList: Playlist) => set(() => ({currentPlayList})),
  setCurrentPlayListWithTracks: (currentPlayListWithTracks: Track[]) => set(() => ({currentPlayListWithTracks})),
  addItemToCurrentPlayListWithTracks: (item: Track) => set((state) => ({
    currentPlayListWithTracks: [...state.currentPlayListWithTracks, item],
  })),
  removeItemFromCurrentPlayListWithTracks: (item: number) => set((state) => ({
    currentPlayListWithTracks: state.currentPlayListWithTracks.filter((track) => track.id !== item),
  })),
}));