import { Track } from "@/entities";
import { create } from "zustand";

interface ISongModalState {
  isOpenSongModal: boolean;
  currentSong: Track;
  setIsOpenSongModal: (isOpen: boolean) => void;
  setCurrentSong: (currentSong: Track) => void; 
}

const initialSongModalState: Pick<ISongModalState, 'isOpenSongModal'> = {
  isOpenSongModal: false,
}

export const useSongModalStore = create<ISongModalState>((set) => ({
  ...initialSongModalState,
  isOpenSongModal: false,
  currentSong: {
    id: 0,
    title: "",
    artistNames: "",
    spotifyTrackId: "",
    mainArtistId: 0,
    listenCount: 0,
    albumId: 0,
    audioId: null,
    temp_popularity: 0
  },
  setIsOpenSongModal: (isOpenSongModal) => set(() => ({ isOpenSongModal })),
  setCurrentSong: (currentSong) => set(() => ({ currentSong })),
}));
