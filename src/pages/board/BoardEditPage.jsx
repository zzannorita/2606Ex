import { useEffect, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import PostEditor from '../../components/board/PostEditor';
import Spinner from '../../components/common/Spinner';
import { useAuth } from '../../hooks/useAuth';
import { fetchPost, updatePost } from '../../services/posts';

function BoardEditPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetchPost(id)
      .then((data) => active && setPost(data))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <Spinner label="게시글을 불러오는 중..." />;
  if (error) return <p className="py-12 text-center text-sm text-red-500">{error}</p>;
  if (!post) return null;
  if (post.user_id !== user?.id) return <Navigate to={`/board/${id}`} replace />;

  async function handleSubmit({ title, content }) {
    await updatePost(id, { title, content });
    navigate(`/board/${id}`, { replace: true });
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="text-2xl font-bold text-gray-900">게시글 수정</h1>
      <PostEditor
        initialTitle={post.title}
        initialContent={post.content}
        submitLabel="수정"
        onSubmit={handleSubmit}
      />
    </div>
  );
}

export default BoardEditPage;
