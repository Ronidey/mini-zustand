import { create } from "../lib/mini-zustand";

type initialState = {
  count: number;
  message: string;
  inc: (qty?: number) => void;
  dec: (qty?: number) => void;
  reset: () => void;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCounter = create<initialState>((set) => ({
  count: 0,
  message: "Hello!",
  inc: (qty: number = 1) => set((state) => ({ count: state.count + qty })),
  dec: (qty: number = 1) => set((state) => ({ count: state.count - qty })),
  reset: () => set({ count: 0 }),
}));

const Counter = () => {
  const count = useCounter((state) => state.count);
  const inc = useCounter((state) => state.inc);
  const dec = useCounter((state) => state.dec);
  const reset = useCounter((state) => state.reset);

  return (
    <div className="counter__wrapper">
      <div>
        <div className="counter__count">{count}</div>
        <div className="counter__btn-wrapper">
          <button className="counter__btn" onClick={() => inc()}>
            +1
          </button>
          <button className="counter__btn" onClick={() => dec()}>
            -1
          </button>
          <button className="counter__btn" onClick={() => reset()}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
