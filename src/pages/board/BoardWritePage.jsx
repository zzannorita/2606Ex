import { useNavigate } from 'react-router-dom';
import PostEditor from '../../components/board/PostEditor';
import { useAuth } from '../../hooks/useAuth';
import { createPost } from '../../services/posts';

function BoardWritePage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit({ title, content }) {
    const post = await createPost({ userId: user.id, title, content });
    navigate(`/board/${post.id}`, { replace: true });
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="text-2xl font-bold text-gray-900">글쓰기</h1>
      <PostEditor submitLabel="등록" onSubmit={handleSubmit} />
    </div>
  );
}

export default BoardWritePage;
