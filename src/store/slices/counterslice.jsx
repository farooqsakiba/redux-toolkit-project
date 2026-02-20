import { createSlice } from "@reduxjs/toolkit";

const changeTheNumber = createSlice({
  name: "counter",
  initialState: 0,
  reducers: {
    increment(state, action) {
      return state + 1;
    },
    decrement(state, action) {
      return state - 1;
    },
  },
});

// 👇 Export actions
export const { increment, decrement } = changeTheNumber.actions;

// 👇 Export reducer
export default changeTheNumber.reducer;
