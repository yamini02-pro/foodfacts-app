import { configureStore } from '@reduxjs/toolkit';
import savedReducer from './savedSlice.js';

const store = configureStore({
  reducer: {
    saved: savedReducer,
  },
});

store.subscribe(() => {
  try {
    const state = store.getState();
    localStorage.setItem('foodfacts-saved', JSON.stringify(state.saved.items));
  } catch (e) {
    // Ignore quota exceeded, private mode, etc.
  }
});

export default store;
