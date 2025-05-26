import { Artist, Track } from "@/entities";
import { create } from "zustand";

interface IRecommendationState {
  recommendedTracks: Track[],
  recommendedArtists: Artist[],
  setRecommendedTracks: (recommendedTracks: Track[]) => void,
  setRecommendedArtists: (recommendedArtists: Artist[]) => void,
}

const initialRecommendationSystemState: Pick<IRecommendationState, "recommendedTracks" | "recommendedArtists"> = {
  recommendedTracks: [],
  recommendedArtists: [],
};

export const useRecommendationSystemStore = create<IRecommendationState>((set) => ({
  ...initialRecommendationSystemState,
  setRecommendedTracks: (recommendedTracks) => set(() => ({ recommendedTracks })),
  setRecommendedArtists: (recommendedArtists) => set(() => ({ recommendedArtists })),
}));