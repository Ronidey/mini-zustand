/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";

type SetState<T> = {
  _(
    partial: T | Partial<T> | ((state: T) => T | Partial<T>),
    replace?: false,
  ): void;
  _(partial: T | ((state: T) => T), replace: true): void;
}["_"];

interface StoreApi<T> {
  subscribe: (arg: () => void) => () => void;
  getState: () => T;
  getInitialState: () => T;
  setState: SetState<T>;
}

type ReadOnlyStoreApi<T> = Pick<
  StoreApi<T>,
  "getState" | "getInitialState" | "subscribe"
>;

export type StateCreator<T> = (
  set: StoreApi<T>["setState"],
  api: StoreApi<T>,
) => T;

function createStore<TState>(createState: StateCreator<TState>) {
  type Listener = () => void;
  let state: TState;
  const listeners = new Set<Listener>();

  const subscribe: StoreApi<TState>["subscribe"] = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  };

  const getState: StoreApi<TState>["getState"] = () => state;

  const getInitialState: StoreApi<TState>["getInitialState"] = () =>
    initialState;

  const setState: StoreApi<TState>["setState"] = (partial, replace) => {
    const nextState =
      typeof partial === "function"
        ? (partial as (state: TState) => TState | Partial<TState>)(state)
        : partial;

    if (!Object.is(state, nextState)) {
      state =
        (replace ?? (typeof nextState !== "object" || nextState === null))
          ? (nextState as TState)
          : Object.assign({}, state, nextState);

      listeners.forEach((l) => l());
    }
  };

  const api = {
    subscribe,
    getState,
    getInitialState,
    setState,
  };

  const initialState = (state = createState(setState, api));

  return api;
}

function identity<T>(arg: T) {
  return arg;
}

function useStore<T, U>(
  api: ReadOnlyStoreApi<T>,
  selector: (state: T) => U = identity as any,
) {
  const slice = React.useSyncExternalStore(
    api.subscribe,
    React.useCallback(() => selector(api.getState()), [api, selector]),
  );

  React.useDebugValue(slice);

  return slice;
}

type UseBoundStore<TState> = {
  <U>(selector: (state: TState) => U): U;
} & StoreApi<TState>;

export function create<TState>(
  createState: StateCreator<TState>,
): UseBoundStore<TState> {
  const api = createStore(createState);
  const useBoundStore = (<U>(
    selector: (state: TState) => U = identity as any,
  ) => useStore(api, selector)) as UseBoundStore<TState>;

  Object.assign(useBoundStore, api);

  return useBoundStore;
}
