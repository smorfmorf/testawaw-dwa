import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Post {
  id: string;
  title: string;
  content: string;
}

export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3001/" }),
  tagTypes: ["Posts"],
  endpoints: (build) => ({
    // ✅ Список: предоставляет теги каждого поста + LIST
    getPosts: build.query<Post[], void>({
      query: () => "posts",
      //   providesTags: (result) =>
      //     result
      //       ? [
      //           ...result.map(({ id }) => ({ type: "Posts" as const, id })),
      //           { type: "Posts", id: "LIST" },
      //         ]
      //       : [{ type: "Posts", id: "LIST" }],
      providesTags: ["Posts"], // ← без id!
    }),
    getPost: build.query<Post, string>({
      query: (id) => `posts/${id}`,
      //   providesTags: (result, error, id) => [{ type: "Posts", id }],
      providesTags: ["Posts"], // ← без id!
    }),
    addPost: build.mutation<Post, Partial<Post>>({
      query: (body) => ({ url: `posts`, method: "POST", body }),
      //   invalidatesTags: [{ type: "Posts", id: "LIST" }],
      invalidatesTags: ["Posts"], // ← инвалидируем всё
    }),
  }),
});

export const { useGetPostsQuery, useGetPostQuery, useAddPostMutation } = api;
