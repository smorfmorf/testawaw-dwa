import { useParams } from "react-router-dom";
import { useGetPostQuery } from "./api";

interface Props {
  idx?: string;
}

export const PostDetail: React.FC<Props> = ({ idx }) => {
  const { id } = useParams<{ id: string }>();
  const { data: post, isFetching } = useGetPostQuery(id || String(idx));

  if (!post) return <div>Пост {id} не найден</div>;

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
      {isFetching && <span>🔄 Обновляется... </span>}
      <strong>{post.title}</strong>
      <p>{post.content}</p>
    </div>
  );
};
