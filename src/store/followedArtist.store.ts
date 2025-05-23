import { Artist } from "@/entities";
import { create } from "zustand";

interface IFollowedArtistState {
  artists: Artist[];
  setArtists: (artists: Artist[]) => void;
}

const initialFollowedArtistState: Pick<IFollowedArtistState, "artists"> = {
  artists: [],
};

export const useFollowedArtistStore = create<IFollowedArtistState>((set) => ({
  ...initialFollowedArtistState,
  setArtists: (artists) => set(() => ({ artists })),
}));