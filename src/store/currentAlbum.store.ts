import { Album } from "@/entities";
import { create } from "zustand";

interface ICurrentAlbumState {
  currentAlbum: Album;
  setCurrentAlbum: (currentAlbum: Album) => void;
}

const initialICurrentAlbumStateState: Pick<ICurrentAlbumState, "currentAlbum"> = {
  currentAlbum: {
    id: 0,
    spotifyAlbumId: "",
    title: "",
    artistId: 0,
    coverImageUrl: null,
    albumGroup: null,
    albumType: null,
    releasedAt: null,
    createdAt: null,
    updatedAt: null,
    temp_popularity: 0
  }
};

export const useCurrentAlbumStore = create<ICurrentAlbumState>((set) => ({
  ...initialICurrentAlbumStateState,
  setCurrentAlbum: (currentAlbum) => set(() => ({ currentAlbum}))
}));