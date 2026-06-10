import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { fetchPostLikes, toggleLike } from '../../services/likes';

function HeartIcon({ filled }) {
  return filled ? (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  );
}

function LikeButton({ postId }) {
  const { session, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [count, setCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPostLikes(postId, user?.id).then(({ count, liked }) => {
      setCount(count);
      setLiked(liked);
    });
  }, [postId, user?.id]);

  async function handleClick() {
    if (!session) {
      navigate('/login', { state: { from: location } });
      return;
    }
    if (loading) return;
    setLoading(true);

    // 낙관적 업데이트
    setLiked((prev) => !prev);
    setCount((prev) => (liked ? prev - 1 : prev + 1));

    try {
      const { liked: newLiked, count: newCount } = await toggleLike(postId, user.id);
      setLiked(newLiked);
      setCount(newCount);
    } catch {
      // 실패 시 원상 복구
      setLiked(liked);
      setCount(count);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex justify-center py-2">
      <button
        type="button"
        onClick={handleClick}
        className={`group flex items-center gap-2 rounded-full border px-6 py-2.5 text-sm font-semibold transition-all active:scale-95 ${
          liked
            ? 'border-red-200 bg-red-50 text-red-500 hover:bg-red-100'
            : 'border-gray-200 bg-white text-gray-500 hover:border-red-200 hover:bg-red-50 hover:text-red-400'
        }`}
      >
        <span className={`transition-transform ${loading ? '' : 'group-active:scale-125'}`}>
          <HeartIcon filled={liked} />
        </span>
        <span>좋아요 {count > 0 && <strong>{count}</strong>}</span>
      </button>
    </div>
  );
}

export default LikeButton;
