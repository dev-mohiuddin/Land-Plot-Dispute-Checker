import { configureStore } from '@reduxjs/toolkit';
import { authApi } from './services/authApi';
import { landApi } from './services/landApi';
import authReducer from './features/authSlice';
import searchReducer from './features/searchSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    search: searchReducer,
    [authApi.reducerPath]: authApi.reducer,
    [landApi.reducerPath]: landApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware, landApi.middleware),
});
