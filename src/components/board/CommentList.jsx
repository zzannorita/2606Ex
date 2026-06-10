import { useAuth } from '../../hooks/useAuth';
import Spinner from '../common/Spinner';

function formatDate(value) {
  return new Date(value).toLocaleString('ko-KR', { dateStyle: 'short', timeStyle: 'short' });
}

function CommentList({ comments, loading, error, onDelete }) {
  const { user } = useAuth();

  if (loading) return <Spinner label="댓글을 불러오는 중..." />;
  if (error) return <p className="text-sm text-red-500">{error}</p>;
  if (comments.length === 0) {
    return <p className="py-6 text-sm text-gray-400">첫 댓글을 남겨 보세요.</p>;
  }

  return (
    <ul className="flex flex-col divide-y divide-gray-100">
      {comments.map((comment) => (
        <li key={comment.id} className="flex items-start justify-between gap-4 py-3">
          <div>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span className="font-medium text-gray-700">{comment.profiles?.nickname ?? '알 수 없음'}</span>
              <span>{formatDate(comment.created_at)}</span>
            </div>
            <p className="mt-1 whitespace-pre-wrap text-sm text-gray-800">{comment.content}</p>
          </div>
          {user?.id === comment.user_id && (
            <button
              type="button"
              onClick={() => onDelete(comment.id)}
              className="shrink-0 text-xs text-gray-400 hover:text-red-500"
            >
              삭제
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

export default CommentList;
