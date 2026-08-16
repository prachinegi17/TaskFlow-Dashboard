import { configureStore } from "@reduxjs/toolkit";
import { tasksApiSlice } from "../features/tasks/tasksApiSlice";

/**
 * The app has no "manual" slices of state - every piece of data (tasks,
 * loading flags, errors) is owned by RTK Query's generated reducer, so
 * the store just needs to mount that reducer under its reducerPath and
 * add its middleware (which powers caching, polling, invalidation, etc).
 */
export const store = configureStore({
  reducer: {
    [tasksApiSlice.reducerPath]: tasksApiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(tasksApiSlice.middleware),
});
