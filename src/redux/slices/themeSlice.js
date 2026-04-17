import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mode: 'dark',
}

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setMode: (state, { payload }) => {
      state.mode = payload
    }
  }
})

export const { setMode } = themeSlice.actions

export const selectMode = (state) => state.theme.mode

export default themeSlice.reducer