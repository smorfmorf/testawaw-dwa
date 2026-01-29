// // App.tsx
// import React, { useState } from "react";
// import {
//   useGetPostsQuery,
//   useAddPostMutation,
//   useDeletePostMutation, // ← импортируем
//   type Post,
// } from "./api";
// import { Link } from "react-router-dom";

// export const App = () => {
//   const { data: posts, isLoading, isError } = useGetPostsQuery();
//   const [addPost, { isLoading: isAdding }] = useAddPostMutation();
//   const [deletePost] = useDeletePostMutation(); // ← хук удаления

//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");

//   const handleAddPost = async () => {
//     if (!title || !content) return;
//     try {
//       await addPost({ title, content }).unwrap();
//       setTitle("");
//       setContent("");
//     } catch (err) {
//       console.error("Ошибка добавления поста", err);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if (window.confirm("Удалить пост?")) {
//       try {
//         await deletePost(id).unwrap();
//       } catch (err) {
//         console.error("Ошибка удаления", err);
//       }
//     }
//   };

//   if (isLoading) return <p>Загрузка...</p>;
//   if (isError) return <p>Ошибка загрузки постов</p>;

//   return (
//     <div>
//       <h2>Список постов</h2>
//       <ul>
//         {posts?.map((post) => (
//           <li key={post.id}>
//             <Link to={`/posts/${post.id}`}>
//               <h3>{post.title}</h3>
//             </Link>
//             {/* Кнопка удаления */}
//             <button onClick={() => handleDelete(post.id)}>Удалить</button>
//           </li>
//         ))}
//       </ul>

//       <h3>Добавить пост</h3>
//       <input
//         type="text"
//         placeholder="Заголовок"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />
//       <textarea
//         placeholder="Содержание"
//         value={content}
//         onChange={(e) => setContent(e.target.value)}
//       />
//       <button onClick={handleAddPost} disabled={isAdding}>
//         {isAdding ? "Добавление..." : "Добавить"}
//       </button>
//     </div>
//   );
// };

// AppWithDetails.tsx
import React from "react";
import { useGetPostsQuery, useAddPostMutation, useGetPostQuery } from "./api";
import { PostDetail } from "./PostDetail";
import { Link } from "react-router-dom";

// Форма добавления
const AddPostForm = () => {
  const [title, setTitle] = React.useState("");
  const [content, setContent] = React.useState("");
  const [addPost] = useAddPostMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title && content) {
      await addPost({ title, content });
      setTitle("");
      setContent("");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Заголовок"
        required
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Содержание"
        required
      />
      <button type="submit">Добавить пост</button>
    </form>
  );
};

// Основной компонент
export const App = () => {
  const { data: posts = [] } = useGetPostsQuery();

  // Возьмём первые 3 поста для демонстрации
  const recentPostIds = posts.slice(0, 10).map((p) => p.id);

  return (
    <div>
      <h2>Добавить пост</h2>
      <AddPostForm />

      <h2>Список постов</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>

      <h2>Детали последних 3 постов</h2>
      {recentPostIds.map((id) => (
        <Link to={`/posts/${id}`}>
          <PostDetail key={id} idx={id} />
        </Link>
      ))}
    </div>
  );
};
