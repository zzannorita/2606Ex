import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { fetchAllUsers, setUserRole } from '../../services/admin';

function RoleBadge({ role }) {
  const isAdmin = role === 'admin';
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
      isAdmin ? 'bg-primary-light text-primary' : 'bg-gray-100 text-gray-600'
    }`}>
      {isAdmin ? 'admin' : 'user'}
    </span>
  );
}

function AdminUserListPage() {
  const { user: me } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [changing, setChanging] = useState(null);

  useEffect(() => {
    fetchAllUsers().then(setUsers).finally(() => setLoading(false));
  }, []);

  async function handleRoleToggle(target) {
    const newRole = target.role === 'admin' ? 'user' : 'admin';

    // 마지막 관리자 강등 방지
    if (newRole === 'user') {
      const adminCount = users.filter((u) => u.role === 'admin').length;
      if (adminCount <= 1) {
        alert('최소 한 명의 관리자가 필요합니다. 다른 관리자를 먼저 지정해 주세요.');
        return;
      }
    }

    if (!window.confirm(`${target.nickname}님의 역할을 '${newRole}'로 변경할까요?`)) return;

    setChanging(target.id);
    try {
      await setUserRole(target.id, newRole);
      setUsers((prev) => prev.map((u) => u.id === target.id ? { ...u, role: newRole } : u));
    } catch (err) {
      alert(err.message);
    } finally {
      setChanging(null);
    }
  }

  if (loading) return <p className="py-20 text-center text-sm text-gray-400">불러오는 중...</p>;

  const adminCount = users.filter((u) => u.role === 'admin').length;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">총 <strong>{users.length}</strong>명 · 관리자 <strong>{adminCount}</strong>명</p>
      </div>

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-xs text-gray-500">
            <tr>
              <th className="px-4 py-3 text-left font-medium">닉네임</th>
              <th className="px-4 py-3 text-left font-medium">이메일</th>
              <th className="px-4 py-3 text-center font-medium w-24">역할</th>
              <th className="px-4 py-3 text-center font-medium w-28">가입일</th>
              <th className="px-4 py-3 text-center font-medium w-28">역할 변경</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {users.map((u) => {
              const isSelf = u.id === me?.id;
              const isLastAdmin = u.role === 'admin' && adminCount <= 1;
              const cannotChange = isSelf || isLastAdmin;
              return (
                <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {u.nickname}
                    {isSelf && <span className="ml-2 text-xs text-gray-400">(나)</span>}
                  </td>
                  <td className="px-4 py-3 text-gray-500">{u.email}</td>
                  <td className="px-4 py-3 text-center"><RoleBadge role={u.role} /></td>
                  <td className="px-4 py-3 text-center text-gray-400">
                    {new Date(u.created_at).toLocaleDateString('ko-KR')}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      type="button"
                      onClick={() => handleRoleToggle(u)}
                      disabled={cannotChange || changing === u.id}
                      className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                        cannotChange
                          ? 'cursor-not-allowed bg-gray-100 text-gray-300'
                          : u.role === 'admin'
                          ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          : 'bg-primary-light text-primary hover:bg-blue-100'
                      }`}
                    >
                      {changing === u.id ? '변경 중...' : u.role === 'admin' ? '→ user' : '→ admin'}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminUserListPage;
