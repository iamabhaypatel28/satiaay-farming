import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedMushroom: null,
  selectedCategory: "all",
  searchQuery: "",
  filters: {
    difficulty: [],
    category: [],
    season: [],
  },
};

const mushroomSlice = createSlice({
  name: "mushroom",
  initialState,
  reducers: {
    setSelectedMushroom: (state, action) => {
      state.selectedMushroom = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
      state.searchQuery = "";
    },
  },
});

export const {
  setSelectedMushroom,
  setSelectedCategory,
  setSearchQuery,
  setFilters,
  resetFilters,
} = mushroomSlice.actions;

// Selectors
export const selectMushroom = (state) => state.mushroom.selectedMushroom;
export const selectCategory = (state) => state.mushroom.selectedCategory;
export const selectSearchQuery = (state) => state.mushroom.searchQuery;
export const selectFilters = (state) => state.mushroom.filters;

export default mushroomSlice.reducer;
