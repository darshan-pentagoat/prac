import { apiSlice } from "../apiSlice"


const userApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => {
        return {
          url: '/posts',
        }
      },
      providesTags: ['Post']
    })
  })
})

export const { useGetUsersQuery } = userApi