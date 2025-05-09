import { create } from "zustand";

interface ILoadingCommonState {
  isLoading: boolean;
  setIsLoading: (isLoading: boolean) => void;
}

const initialLoadingCommonState: Pick<ILoadingCommonState, "isLoading"> = {
  isLoading: false,
};

export const useLoadingCommonStore = create<ILoadingCommonState>((set) => ({
  ...initialLoadingCommonState,
  isLoading: false,
  setIsLoading: (isLoading) => set(() => ({ isLoading })),
}));