import { create } from "zustand";

interface IRecentlyTracksState {
  listenedTracks: number;
  recentlyTracks: string[]; //spotifyTrackIds
  setRecentlyTracks: (trackId: string) => void;
  setListenedTracks: () => void;
}

const MAX_RECENTLY_TRACKS = 6;

const initialRecentlyTracksState: Pick<IRecentlyTracksState, "recentlyTracks" | "listenedTracks"> = {
  recentlyTracks: [],
  listenedTracks: 0,
};

export const useRecentlyTracksStore = create<IRecentlyTracksState>((set) => ({
  ...initialRecentlyTracksState,
  setListenedTracks: () =>
    set((state) => {
      const next = state.listenedTracks + 1;
      return { listenedTracks: next > 6 ? 0 : next };
    }),
    setRecentlyTracks: (trackId: string) =>
      set((state) => {
        const filtered = state.recentlyTracks.filter((id) => id !== trackId);
        const updated = [...filtered, trackId];
        const trimmed = updated.slice(-MAX_RECENTLY_TRACKS);
        return { recentlyTracks: trimmed };
      }),
  
}));