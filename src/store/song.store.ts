import { Lyrics, Track } from "@/entities";
import { create } from "zustand";

interface ISongModalState {
  isOpenSongModal: boolean;
  currentSong: Track;
  currentLyrics: Lyrics;
  setIsOpenSongModal: (isOpen: boolean) => void;
  setCurrentSong: (currentSong: Track) => void;
  setCurrentLyrics: (currentLyrics: Lyrics) => void;
}

const initialSongModalState: Pick<ISongModalState, 'isOpenSongModal'> = {
  isOpenSongModal: false,
}

export const useSongModalStore = create<ISongModalState>((set) => ({
  ...initialSongModalState,
  isOpenSongModal: false,
  currentLyrics: {
    id: 0,
    trackId: 0,
    content: "",
    createdAt: 0,
    updatedAt: 0,
    track: undefined
  },
  currentSong: {
    id: 0,
    title: "",
    artistNames: "",
    spotifyTrackId: "",
    mainArtistId: 0,
    listenCount: 0,
    albumId: 0,
    audioId: null,
    temp_popularity: 0,
    previewAudioUrl: ""
  },
  setIsOpenSongModal: (isOpenSongModal) => set(() => ({ isOpenSongModal })),
  setCurrentSong: (currentSong) => set(() => ({ currentSong })),
  setCurrentLyrics: (currentLyrics) => set(() => ({ currentLyrics })),
}));
