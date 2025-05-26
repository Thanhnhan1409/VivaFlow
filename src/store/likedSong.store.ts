import { create } from "zustand";

interface ILikedSongState {
  likedTrackIdList: number[];
  setLikedTrackIdList: (likedTrackIdList: number[]) => void;
}

const initialLikedSongState: Pick<ILikedSongState, "likedTrackIdList"> = {
  likedTrackIdList: [],
};

export const useLikedSongStore = create<ILikedSongState>((set) => ({
  ...initialLikedSongState,
  setLikedTrackIdList: (likedTrackIdList) => set(() => ({ likedTrackIdList })),
}));