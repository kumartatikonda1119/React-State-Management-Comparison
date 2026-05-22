import { createSlice } from "@reduxjs/toolkit";
import { initialState } from "../initialState.js";

const uiSlice = createSlice({
  name: "ui",
  initialState: initialState.ui,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    setNotification: (state, action) => {
      state.notification = {
        message: action.payload.message,
        type: action.payload.type,
      };
    },
    clearNotification: (state) => {
      state.notification = null;
    },
  },
});

export const { setTheme, setNotification, clearNotification } = uiSlice.actions;

export default uiSlice.reducer;
