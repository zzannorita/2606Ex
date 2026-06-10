import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePosts } from '../../hooks/usePosts';
import PostList from '../../components/board/PostList';
import Pagination from '../../components/board/Pagination';
import Button from '../../components/common/Button';
import { useAuth } from '../../hooks/useAuth';

function BoardListPage() {
  const [page, setPage] = useState(1);
  const { posts, count, pageSize, loading, error } = usePosts(page);
  const { session } = useAuth();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">게시판</h1>
        {session && (
          <Link to="/board/write">
            <Button>글쓰기</Button>
          </Link>
        )}
      </div>
      <PostList posts={posts} loading={loading} error={error} />
      <Pagination page={page} count={count} pageSize={pageSize} onChange={setPage} />
    </div>
  );
}

export default BoardListPage;
