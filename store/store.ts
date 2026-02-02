import { configureStore } from "@reduxjs/toolkit";
import payslipsReducer from "./payslipsSlice";

export const store = configureStore({
  reducer: {
    payslips: payslipsReducer,
  },
  // We disable serializability check because bundled assets (require)
  // might be interpreted as numbers/objects that RTK sometimes warns about,
  // although usually numbers are fine. We keep it standard but aware.
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
