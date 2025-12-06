import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface GameResult {
  date: string;
  result: string;
  userId?: string;
  boardSize?: string;
}

const initialState: GameResult[] = [];

const resultsSlice = createSlice({
  name: "results",
  initialState,
  reducers: {
    setResults(state, action: PayloadAction<GameResult[]>) {
      return action.payload;
    },
    addResult(state, action: PayloadAction<GameResult>) {
      state.push(action.payload);
      localStorage.setItem("results", JSON.stringify(state));
    },
    clearResults() {
      localStorage.removeItem("results");
      return [];
    },
  },
});

export const { setResults, addResult, clearResults } = resultsSlice.actions;
export default resultsSlice.reducer;
