import PostCard from './PostCard';
import Spinner from '../common/Spinner';

function PostList({ posts, loading, error }) {
  if (loading) return <Spinner label="게시글을 불러오는 중..." />;
  if (error) return <p className="py-12 text-center text-sm text-red-500">{error}</p>;
  if (posts.length === 0) {
    return <p className="py-12 text-center text-sm text-gray-400">등록된 게시글이 없습니다.</p>;
  }

  return (
    <div className="flex flex-col gap-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default PostList;
