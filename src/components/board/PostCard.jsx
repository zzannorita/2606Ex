import { Link } from 'react-router-dom';

function formatDate(value) {
  return new Date(value).toLocaleDateString('ko-KR', { year: 'numeric', month: '2-digit', day: '2-digit' });
}

function PostCard({ post }) {
  return (
    <Link
      to={`/board/${post.id}`}
      className="flex flex-col gap-2 rounded-lg border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md"
    >
      <h2 className="line-clamp-1 text-base font-semibold text-gray-900">{post.title}</h2>
      <p className="line-clamp-2 text-sm text-gray-600">{post.content}</p>
      <div className="flex items-center gap-3 text-xs text-gray-400">
        <span>{post.profiles?.nickname ?? '알 수 없음'}</span>
        <span>{formatDate(post.created_at)}</span>
        <span>조회 {post.view_count}</span>
        {post.post_likes?.length > 0 && (
          <span className="flex items-center gap-0.5 text-red-400">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3">
              <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
            </svg>
            {post.post_likes.length}
          </span>
        )}
      </div>
    </Link>
  );
}

export default PostCard;
