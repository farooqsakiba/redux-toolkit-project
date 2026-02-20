import { configureStore } from "@reduxjs/toolkit";
import changeTheNumber from "./slices/counterslice";
// import userSlice from "./slices/UserSlice";
import useReducer from "./slices/thunkSlice";
const store = configureStore({
  reducer: { 
    counter: changeTheNumber,
    // users: userSlice,
    users: useReducer
  },
});

export default store;
