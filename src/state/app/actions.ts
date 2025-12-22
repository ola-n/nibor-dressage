import { Action } from '../types';
import { TOGGLE_DARKMODE } from './types';

export const toggleDarkMode = (isDarkMode: boolean): Action => ({
  type: TOGGLE_DARKMODE,
  payload: { isDarkMode },
});

