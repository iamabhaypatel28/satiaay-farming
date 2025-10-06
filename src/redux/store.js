import { configureStore } from "@reduxjs/toolkit";
import mushroomReducer from "./features/mushroomSlice";

export const store = configureStore({
  reducer: {
    mushroom: mushroomReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});

export default store;
