import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_URL}/api/v1`,
    credentials: 'include',
  }),
  endpoints: (builder) => ({
    register: builder.mutation({
      query: (credentials) => ({
        url: '/auth/register',
        method: 'POST',
        body: credentials,
      }),
    }),
    login: builder.mutation({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
    }),
    googleSync: builder.mutation({
      query: (data) => ({
        url: '/auth/google-sync',
        method: 'POST',
        body: data,
      }),
    }),
    getProfile: builder.query({
      query: () => '/users/profile',
    }),
    getSession: builder.query({
      query: () => '/auth/session',
    }),
  }),
});

export const { useRegisterMutation, useLoginMutation, useGoogleSyncMutation, useGetProfileQuery, useGetSessionQuery } = authApi;
