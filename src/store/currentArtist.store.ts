import { Artist } from "@/entities";
import { create } from "zustand";

interface ICurrentArtistState {
  currentArtist: Artist;
  setCurrentArtist: (currentArtist: Artist) => void;
}

const initialICurrentArtistStateState: Pick<ICurrentArtistState, "currentArtist"> = {
  currentArtist: {
    id: 0,
    spotifyArtistId: null,
    name: "",
    introduction: null,
    userId: null,
    avatarImageUrl: null,
    createdAt: null,
    updatedAt: null,
    temp_popularity: 0
  },
};

export const useCurrentArtistStore = create<ICurrentArtistState>((set) => ({
  ...initialICurrentArtistStateState,
  setCurrentArtist: (currentArtist) => set(() => ({ currentArtist}))
}));