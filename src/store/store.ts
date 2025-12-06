import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import resultsReducer from "./resultsSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    results: resultsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
