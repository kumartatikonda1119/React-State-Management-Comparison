import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState.js";

const userSlice = createSlice({
  name: "user",
  initialState: initialState.user,
  reducers: {
    login: (state) => {
      state.isLoggedIn = true;
    },
    logout: (state) => {
      state.isLoggedIn = false;
    },
  },
});

export const { login, logout } = userSlice.actions;

export default userSlice.reducer;
