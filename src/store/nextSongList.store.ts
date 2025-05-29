import { Track } from "@/entities";
import { create } from "zustand";

interface INextSongListState {
  nextSongList: Track[];
  setNextSongList: (nextSongList: Track[]) => void;
}

const initialNextSongListState: Pick<INextSongListState, "nextSongList"> = {
  nextSongList: [],
};

export const useNextSongListStore = create<INextSongListState>((set) => ({
  ...initialNextSongListState,
  setNextSongList: (nextSongList) => set(() => ({ nextSongList })),
}));
