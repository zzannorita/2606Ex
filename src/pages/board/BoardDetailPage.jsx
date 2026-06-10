import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Spinner from '../../components/common/Spinner';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import CommentList from '../../components/board/CommentList';
import CommentForm from '../../components/board/CommentForm';
import LikeButton from '../../components/board/LikeButton';
import { useAuth } from '../../hooks/useAuth';
import { useComments } from '../../hooks/useComments';
import { deletePost, fetchPost, increaseViewCount } from '../../services/posts';
import { createComment, deleteComment } from '../../services/comments';

function formatDate(value) {
  return new Date(value).toLocaleString('ko-KR', { dateStyle: 'long', timeStyle: 'short' });
}

function BoardDetailPage() {
  const { id } = useParams();
  const { session, user } = useAuth();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const viewCounted = useRef(false);

  const { comments, setComments, loading: commentsLoading, error: commentsError } = useComments(id);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    viewCounted.current = false;

    fetchPost(id)
      .then((data) => {
        if (!active) return;
        setPost(data);
        if (!viewCounted.current) {
          viewCounted.current = true;
          increaseViewCount(id, data.view_count).catch(() => {});
        }
      })
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, [id]);

  async function handleDelete() {
    await deletePost(id);
    navigate('/board', { replace: true });
  }

  async function handleCommentSubmit(content) {
    const comment = await createComment({ postId: id, userId: user.id, content });
    setComments((prev) => [...prev, comment]);
  }

  async function handleCommentDelete(commentId) {
    await deleteComment(commentId);
    setComments((prev) => prev.filter((comment) => comment.id !== commentId));
  }

  if (loading) return <Spinner label="게시글을 불러오는 중..." />;
  if (error) return <p className="py-12 text-center text-sm text-red-500">{error}</p>;
  if (!post) return null;

  const isAuthor = user?.id === post.user_id;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-8">
      <article className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6">
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-xl font-bold text-gray-900">{post.title}</h1>
          {isAuthor && (
            <div className="flex shrink-0 gap-2">
              <Link to={`/board/${id}/edit`}>
                <Button variant="ghost">수정</Button>
              </Link>
              <Button variant="danger" onClick={() => setConfirmOpen(true)}>
                삭제
              </Button>
            </div>
          )}
        </div>
        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span className="font-medium text-gray-600">{post.profiles?.nickname ?? '알 수 없음'}</span>
          <span>{formatDate(post.created_at)}</span>
          <span>조회 {post.view_count}</span>
        </div>
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-800">{post.content}</p>
        <div className="border-t border-gray-100 pt-4">
          <LikeButton postId={post.id} />
        </div>
      </article>

      <section className="flex flex-col gap-4">
        <h2 className="text-base font-semibold text-gray-900">댓글 {comments.length}</h2>
        <CommentList
          comments={comments}
          loading={commentsLoading}
          error={commentsError}
          onDelete={handleCommentDelete}
        />
        {session ? (
          <CommentForm onSubmit={handleCommentSubmit} />
        ) : (
          <p className="rounded-md bg-gray-50 p-4 text-center text-sm text-gray-500">
            댓글을 작성하려면{' '}
            <Link to="/login" state={{ from: { pathname: `/board/${id}` } }} className="font-medium text-primary hover:underline">
              로그인
            </Link>
            이 필요합니다.
          </p>
        )}
      </section>

      <Modal open={confirmOpen} title="게시글 삭제" onClose={() => setConfirmOpen(false)}>
        <p className="text-sm text-gray-600">정말로 이 게시글을 삭제하시겠습니까? 작성된 댓글도 함께 삭제됩니다.</p>
        <Button variant="danger" className="mt-4 w-full" onClick={handleDelete}>
          삭제 확인
        </Button>
      </Modal>
    </div>
  );
}

export default BoardDetailPage;
