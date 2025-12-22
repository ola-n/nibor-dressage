interface State {
  navigation: {
    state: unknown;
  };
}

export const getNavigationState = (state: State) => state.navigation?.state;

