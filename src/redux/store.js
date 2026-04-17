import { configureStore } from "@reduxjs/toolkit";
import themeSlice from '@/redux/slices/themeSlice'
import { createWrapper } from "next-redux-wrapper";
import { apiSlice } from "./apiSlice";

const makeStore = () => {
  const store = configureStore({
    reducer: {
      theme: themeSlice,
      [apiSlice.reducerPath]: apiSlice.reducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware)
  })

  return store
}

export const storeWrapper = createWrapper(makeStore)