import { createSlice } from '@reduxjs/toolkit';

const savedSlice = createSlice({
  name: 'saved',
  initialState: {
    items: (() => {
      try {
        const saved = localStorage.getItem('foodfacts-saved');
        return saved ? JSON.parse(saved) : [];
      } catch {
        return [];
      }
    })(),
  },
  reducers: {
    addItem: (state, action) => {
      // No duplicates by code
      const exists = state.items.some(item => item.code === action.payload.code);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter(item => item.code !== action.payload);
    },
  },
});

export const { addItem, removeItem } = savedSlice.actions;
export default savedSlice.reducer;
