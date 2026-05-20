import { createSlice } from '@reduxjs/toolkit';

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState: [],
  reducers: {
    addShow: (state, action) => {
      const exists = state.find((s) => s.id === action.payload.id);
      if (!exists) {
        state.push({
          ...action.payload,
          notes: '',
          progress: action.payload.progress || 0,
          totalEpisodes: action.payload.totalEpisodes || 0,
        });
      }
    },
    updateProgress: (state, action) => {
      const show = state.find((s) => s.id === action.payload.id);
      if (show) {
        show.progress = action.payload.progress;
      }
    },
    updateNotes: (state, action) => {
      const show = state.find((s) => s.id === action.payload.id);
      if (show) {
        show.notes = action.payload.notes;
      }
    },
    removeShow: (state, action) => {
      return state.filter((s) => s.id !== action.payload.id);
    },
    setEntireWatchlist: (_, action) => {
      return action.payload;
    },
  },
});

export const {
  addShow,
  updateProgress,
  updateNotes,
  removeShow,
  setEntireWatchlist,
} = watchlistSlice.actions;

export default watchlistSlice.reducer;
