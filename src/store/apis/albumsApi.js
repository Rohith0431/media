import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { faker } from "@faker-js/faker";

const albumsApi = createApi({
  reducerPath: "albums",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:3005",
  }),
  endpoints(builder) {
    return {
      fetchAlbums: builder.query({
        providesTags: (result, error, user) => {
          const tags = result
            ? result.map((album) => ({
                type: "Album",
                id: album.id,
              }))
            : [];
          tags.push({ type: "UsersAlbums", id: user.id });
          return tags;
        },
        query: (user) => ({
          url: "/albums",
          params: { userId: user.id },
          method: "GET",
        }),
      }),
      addAlbum: builder.mutation({
        query: (user) => ({
          url: "/albums",
          method: "POST",
          body: {
            userId: user.id,
            title: faker.commerce.productName(),
          },
        }),
        invalidatesTags: (result, error, user) => {
          return [{ type: "UsersAlbums", id: user.id }];
        },
      }),
      removeAlbum: builder.mutation({
        query: (album) => {
          console.log("Deleting album:", album);
          return {
            url: `/albums/${album.id}`,
            method: "DELETE",
          };
        },
        invalidatesTags: (result, error, album) => {
          return [{ type: "Album", id: album.id }];
        },
      }),
      removeAllAlbumsByUser: builder.mutation({
        queryFn: async (user, { getState }, extraOptions, baseQuery) => {
          // First, fetch all albums for the user
          const albumsResult = await baseQuery({
            url: `/albums`,
            params: { userId: user.id },
            method: "GET",
          });

          if (albumsResult.error) {
            return { error: albumsResult.error };
          }

          const albums = albumsResult.data || [];

          // Delete each album individually
          for (const album of albums) {
            await baseQuery({
              url: `/albums/${album.id}`,
              method: "DELETE",
            });
          }

          return { data: { deletedCount: albums.length } };
        },
        invalidatesTags: (result, error, user) => {
          return [{ type: "UsersAlbums", id: user.id }];
        },
      }),
    };
  },
});

export const {
  useFetchAlbumsQuery,
  useAddAlbumMutation,
  useRemoveAlbumMutation,
  useRemoveAllAlbumsByUserMutation,
} = albumsApi;
export { albumsApi };
