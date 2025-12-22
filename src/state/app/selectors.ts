interface State {
  app: {
    state: unknown;
  };
}

export const getAppState = (state: State) => state.app?.state;

