import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: { ids: [] },
  reducers: {
    toggleFavorite(state, action) {
      const id = action.payload;
      state.ids = state.ids.includes(id) ? state.ids.filter((x) => x !== id) : [...state.ids, id];
    },
    hydrateFavorites(state, action) { if (action.payload) state.ids = action.payload.ids || []; },
  },
});

export const { toggleFavorite, hydrateFavorites } = favoritesSlice.actions;
export const selectFavoriteIds = (state) => state.favorites.ids;
export default favoritesSlice.reducer;
