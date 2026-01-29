// // PostDetails.tsx (обновлённый)
// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useGetPostQuery, useUpdatePostMutation } from "./api";

import { useGetPostQuery } from "./api";

// export const PostDetails = () => {
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();

//   const { data: post, isLoading, isError } = useGetPostQuery(id || "");
//   const [updatePost, { isLoading: isUpdating }] = useUpdatePostMutation();

//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");

//   // Заполняем форму при загрузке поста
//   useEffect(() => {
//     if (post) {
//       setTitle(post.title);
//       setContent(post.content);
//     }
//   }, [post]);

//   const handleSave = async () => {
//     if (!id || !title || !content) return;
//     try {
//       await updatePost({ id, title, content }).unwrap();
//       alert("Пост обновлён!");
//     } catch (err) {
//       console.error("Ошибка обновления", err);
//       alert("Не удалось обновить пост");
//     }
//   };

//   const handleCancel = () => {
//     navigate(-1); // назад
//   };

//   if (isLoading) return <p>Загрузка...</p>;
//   if (isError || !post) return <p>Пост не найден</p>;

//   return (
//     <div>
//       <h2>Редактировать пост</h2>
//       <input
//         type="text"
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//         placeholder="Заголовок"
//         style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
//       />
//       <textarea
//         value={content}
//         onChange={(e) => setContent(e.target.value)}
//         placeholder="Содержание"
//         rows={5}
//         style={{ width: "100%", marginBottom: "10px", padding: "8px" }}
//       />
//       <div>
//         <button onClick={handleSave} disabled={isUpdating}>
//           {isUpdating ? "Сохранение..." : "Сохранить"}
//         </button>
//         <button onClick={handleCancel} style={{ marginLeft: "10px" }}>
//           Отмена
//         </button>
//       </div>
//     </div>
//   );
// };
// Карточка одного поста
export const PostDetail = ({ id }: { id: string }) => {
  const { data: post, isFetching } = useGetPostQuery(id);

  if (!post) return <div>Пост {id} не найден</div>;

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      {isFetching && <span>🔄 Обновляется... </span>}
      <strong>{post.title}</strong>
      <p>{post.content}</p>
    </div>
  );
};
