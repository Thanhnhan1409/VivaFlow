import { Lyrics, Track } from "@/entities";
import { create } from "zustand";

interface ISongModalState {
  isOpenSongModal: boolean;
  currentTrackId: number;
  currentSong: Track;
  currentLyrics: Lyrics;
  relatedList: Track[];
  setIsOpenSongModal: (isOpen: boolean) => void;
  setCurrentSong: (currentSong: Track) => void;
  setCurrentLyrics: (currentLyrics: Lyrics) => void;
  setRelatedList: (relatedList: Track[]) => void;
  setCurrentTrackId: (currentTrackId: number) => void;
}

const initialSongModalState: Pick<ISongModalState, 'isOpenSongModal'| 'relatedList' | 'currentTrackId'> = {
  isOpenSongModal: false,
  relatedList: [],
  currentTrackId: 0,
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
    previewAudioUrl: "",
    audioUrl: "",
    fullUrl: ""
  },
  setIsOpenSongModal: (isOpenSongModal) => set(() => ({ isOpenSongModal })),
  setCurrentSong: (currentSong) => set(() => ({ currentSong })),
  setCurrentLyrics: (currentLyrics) => set(() => ({ currentLyrics })),
  setRelatedList: (relatedList) => set(() => ({ relatedList })),
  setCurrentTrackId: (currentTrackId) => set(() => ({ currentTrackId })),
}));
