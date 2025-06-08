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
    track: undefined,
  },
  currentSong: {
    albumId: 1140,
    artistNames: "Kendrick Lamar",
    audioId: 2696,
    coverImageUrl: "https://i.scdn.co/image/ab67616d0000b2738b52c6b9bc4e43d873869699",
    fullUrl: "https://res.cloudinary.com/doxcb6lhc/video/upload/v1748588596/SPOTDOWNLOADER.COM_HUMBLE._hckghk.mp3",
    id: 1336,
    listenCount: 0,
    mainArtistId: 356,
    previewAudioUrl: "",
    spotifyTrackId: "7KXjTSCq5nL1LoYtL7XAwS",
    title: "HUMBLE.",
    audioUrl: "",
    temp_popularity: 0,
  },
  setIsOpenSongModal: (isOpenSongModal) => set(() => ({ isOpenSongModal })),
  setCurrentSong: (currentSong) => set(() => ({ currentSong })),
  setCurrentLyrics: (currentLyrics) => set(() => ({ currentLyrics })),
  setRelatedList: (relatedList) => set(() => ({ relatedList })),
  setCurrentTrackId: (currentTrackId) => set(() => ({ currentTrackId })),
}));
