import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { faker } from "@faker-js/faker";

const photosApi = createApi({
  reducerPath: "photos",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3005" }),
  endpoints(builder) {
    return {
      fetchPhotos: builder.query({
        query: (album) => {
          return {
            url: "/photos",
            params: { albumId: album.id },
            method: "GET",
          };
        },
        providesTags: (result, error, album) => {
          const tags = result
            ? result.map((photo) => ({
                type: "Photo",
                id: photo.id,
              }))
            : [];
          tags.push({ type: "AlbumsPhotos", id: album.id });
          return tags;
        },
      }),
      addPhoto: builder.mutation({
        query: (album) => {
          return {
            url: "/photos",
            method: "POST",
            body: {
              albumId: album.id,
              url: faker.image.avatar(),
            },
          };
        },
        invalidatesTags: (result, error, album) => {
          return [{ type: "AlbumsPhotos", id: album.id }];
        },
      }),
      removePhoto: builder.mutation({
        query: (photo) => ({
          url: `/photos/${photo.id}`,
          method: "DELETE",
        }),
        invalidatesTags: (result, error, photo) => {
          return [{ type: "Photo", id: photo.id }];
        },
      }),
      removeAllPhotosByAlbum: builder.mutation({
        queryFn: async (album, { getState }, extraOptions, baseQuery) => {
          // First, fetch all photos for the album
          const photosResult = await baseQuery({
            url: `/photos`,
            params: { albumId: album.id },
            method: "GET",
          });

          if (photosResult.error) {
            return { error: photosResult.error };
          }

          const photos = photosResult.data;

          // Now, delete each photo
          for (const photo of photos) {
            await baseQuery({
              url: `/photos/${photo.id}`,
              method: "DELETE",
            });
          }

          return { data: photos };
        },
        invalidatesTags: (result, error, album) => {
          return [{ type: "AlbumsPhotos", id: album.id }];
        },
      }),
    };
  },
});

export const {
  useFetchPhotosQuery,
  useAddPhotoMutation,
  useRemovePhotoMutation,
  useRemoveAllPhotosByAlbumMutation,
} = photosApi;

export { photosApi };
