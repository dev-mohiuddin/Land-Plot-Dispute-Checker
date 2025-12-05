import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

export const landApi = createApi({
  reducerPath: 'landApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_URL}/api/v1`,
    credentials: 'include',
  }),
  endpoints: (builder) => ({
    searchLand: builder.query({
      query: (query) => `/land/search?query=${query}`,
    }),
    getLandById: builder.query({
      query: (id) => `/land/${id}`,
    }),
    verifyLand: builder.mutation({
      query: (id) => ({
        url: `/land/${id}/verify`,
        method: 'POST',
      }),
    }),
    getLandDisputes: builder.query({
      query: (id) => `/land/${id}/disputes`,
    }),
    generateReport: builder.mutation({
      query: (id) => ({
        url: `/land/${id}/report`,
        method: 'POST',
      }),
    }),
    getUserReports: builder.query({
      query: () => '/users/reports',
    }),
    getSearchHistory: builder.query({
      query: () => '/users/search-history',
    }),
  }),
});

export const {
  useSearchLandQuery,
  useGetLandByIdQuery,
  useVerifyLandMutation,
  useGetLandDisputesQuery,
  useGenerateReportMutation,
  useGetUserReportsQuery,
  useGetSearchHistoryQuery,
} = landApi;