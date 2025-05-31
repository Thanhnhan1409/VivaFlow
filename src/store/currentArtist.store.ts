import { Album, Artist } from "@/entities";
import { create } from "zustand";

interface ICurrentArtistState {
  currentArtist: Artist;
  currentAlbumsWithArtist: Album[];
  setCurrentAlbumsWithArtist: (albums: Album[]) => void;
  setCurrentArtist: (currentArtist: Artist) => void;
}

const initialICurrentArtistStateState: Pick<ICurrentArtistState, "currentArtist" | "currentAlbumsWithArtist"> = {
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
  currentAlbumsWithArtist: [],
};

export const useCurrentArtistStore = create<ICurrentArtistState>((set) => ({
  ...initialICurrentArtistStateState,
  setCurrentArtist: (currentArtist) => set(() => ({ currentArtist})),
  setCurrentAlbumsWithArtist: (currentAlbumsWithArtist) => set(() => ({ currentAlbumsWithArtist })),
}));