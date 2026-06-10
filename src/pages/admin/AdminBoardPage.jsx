import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchAllPosts, adminDeletePost } from '../../services/admin';

function AdminBoardPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetchAllPosts().then(setPosts).finally(() => setLoading(false));
  }, []);

  async function handleDelete(post) {
    if (!window.confirm(`"${post.title}" 게시글을 삭제할까요?\n이 작업은 되돌릴 수 없습니다.`)) return;
    setDeleting(post.id);
    try {
      await adminDeletePost(post.id);
      setPosts((prev) => prev.filter((p) => p.id !== post.id));
    } catch (err) {
      alert(err.message);
    } finally {
      setDeleting(null);
    }
  }

  if (loading) return <p className="py-20 text-center text-sm text-gray-400">불러오는 중...</p>;

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-gray-500">총 <strong>{posts.length}</strong>개의 게시글</p>

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-xs text-gray-500">
            <tr>
              <th className="px-4 py-3 text-left font-medium">제목</th>
              <th className="px-4 py-3 text-left font-medium w-28">작성자</th>
              <th className="px-4 py-3 text-center font-medium w-20">좋아요</th>
              <th className="px-4 py-3 text-center font-medium w-20">조회</th>
              <th className="px-4 py-3 text-center font-medium w-28">작성일</th>
              <th className="px-4 py-3 text-center font-medium w-20">관리</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {posts.length === 0 && (
              <tr>
                <td colSpan={6} className="py-16 text-center text-sm text-gray-400">게시글이 없습니다.</td>
              </tr>
            )}
            {posts.map((post) => (
              <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <Link to={`/board/${post.id}`} className="font-medium text-gray-900 hover:text-primary hover:underline line-clamp-1">
                    {post.title}
                  </Link>
                </td>
                <td className="px-4 py-3 text-gray-500">{post.profiles?.nickname ?? '(알 수 없음)'}</td>
                <td className="px-4 py-3 text-center text-gray-500">{post.post_likes?.length ?? 0}</td>
                <td className="px-4 py-3 text-center text-gray-500">{post.view_count ?? 0}</td>
                <td className="px-4 py-3 text-center text-gray-400">
                  {new Date(post.created_at).toLocaleDateString('ko-KR')}
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    type="button"
                    onClick={() => handleDelete(post)}
                    disabled={deleting === post.id}
                    className="rounded-md px-3 py-1 text-xs font-medium bg-red-50 text-red-600 hover:bg-red-100 disabled:opacity-50 transition-colors"
                  >
                    {deleting === post.id ? '삭제 중...' : '삭제'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminBoardPage;
