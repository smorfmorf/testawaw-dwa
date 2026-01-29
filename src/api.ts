// // api.ts
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// export interface Post {
//   id: string;
//   title: string;
//   content: string;
// }

// export const api = createApi({
//   baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3001/" }),
//   tagTypes: ["Posts"],
//   endpoints: (build) => ({
//     // ✅ Исправлено: теперь список предоставляет теги для каждого поста + LIST
//     getPosts: build.query<Post[], void>({
//       query: () => "posts",
//       providesTags: ["Posts"],
//     }),

//     addPost: build.mutation<Post, Partial<Post>>({
//       query: (body) => ({
//         url: `posts`,
//         method: "POST",
//         body,
//       }),
//       // ✅ При добавлении — инвалидируем только список
//       invalidatesTags: ["Posts"],
//     }),

//     // ✅ Уже правильно: предоставляет тег конкретного поста
//     getPost: build.query<Post, string>({
//       query: (id) => `posts/${id}`,
//       providesTags: ["Posts"],
//     }),

//     // 🔥 Добавим мутацию удаления
//     deletePost: build.mutation<void, string>({
//       query: (id) => ({
//         url: `posts/${id}`,
//         method: "DELETE",
//       }),
//       // ✅ Ключевое: инвалидируем именно этот пост → обновится и список, и его детали
//       invalidatesTags: ["Posts"],
//     }),

//     // 🔥 НОВАЯ МУТАЦИЯ: обновление поста
//     updatePost: build.mutation<Post, Pick<Post, "id"> & Partial<Post>>({
//       query: ({ id, ...patch }) => ({
//         url: `posts/${id}`,
//         method: "PATCH", // или PUT — зависит от твоего бэкенда
//         body: patch,
//       }),
//       invalidatesTags: ["Posts"], // ← инвалидируем всё
//     }),
//   }),
// });

// export const {
//   useUpdatePostMutation,
//   useGetPostsQuery,
//   useGetPostQuery,
//   useAddPostMutation,
//   useDeletePostMutation, // ← экспортируем
// } = api;
// api.ts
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
      providesTags: ["Posts"], // ← без id!
    }),
    getPost: build.query<Post, string>({
      query: (id) => `posts/${id}`,
      providesTags: ["Posts"], // ← без id!
    }),
    addPost: build.mutation<Post, Partial<Post>>({
      query: (body) => ({ url: `posts`, method: "POST", body }),
      invalidatesTags: ["Posts"], // ← инвалидируем всё
    }),
  }),
});

export const { useGetPostsQuery, useGetPostQuery, useAddPostMutation } = api;
