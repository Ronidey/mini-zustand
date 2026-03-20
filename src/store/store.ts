import { create } from "../lib/mini-zustand";

export type User = {
  name: string;
  gender: string;
};

type InitialState = {
  usersList: User[];
  count: number;
  search: string;
  increment: (qty: number) => void;
  decrement: (qty: number) => void;
  reset: () => void;
};

export const useStore = create<InitialState>((set) => ({
  usersList: [],
  count: 0,
  search: "",
  increment: (qty: number) =>
    set((state) => ({ ...state, count: state.count + qty })),
  decrement: (qty: number) =>
    set((state) => ({ ...state, count: state.count - qty })),
  reset: () => set({ count: 0 }, false),
}));
