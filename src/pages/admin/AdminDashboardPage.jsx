import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchDashboard } from '../../services/admin';

function StatCard({ label, value, sub, to, color }) {
  const content = (
    <div className={`rounded-xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-md ${to ? 'cursor-pointer' : ''}`}>
      <p className="text-sm text-gray-500">{label}</p>
      <p className={`mt-2 text-4xl font-extrabold ${color ?? 'text-gray-900'}`}>{value ?? '-'}</p>
      {sub && <p className="mt-1 text-xs text-gray-400">{sub}</p>}
    </div>
  );
  return to ? <Link to={to}>{content}</Link> : content;
}

function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard()
      .then(setStats)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="py-20 text-center text-sm text-gray-400">불러오는 중...</p>;

  return (
    <div className="flex flex-col gap-8">
      {/* 주요 지표 */}
      <section>
        <h2 className="mb-4 text-sm font-semibold text-gray-500 uppercase tracking-wide">운영 현황</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard label="총 회원" value={stats?.user_count} to="/admin/users" color="text-primary" />
          <StatCard label="총 게시글" value={stats?.post_count} to="/admin/board" color="text-gray-900" />
          <StatCard label="댓글" value={stats?.comment_count} color="text-gray-900" />
          <StatCard
            label="미답변 문의"
            value={stats?.pending_inquiry_count}
            sub={`전체 ${stats?.total_inquiry_count ?? 0}건`}
            to="/admin/inquiries"
            color={stats?.pending_inquiry_count > 0 ? 'text-yellow-500' : 'text-gray-900'}
          />
        </div>
      </section>

      {/* 바로가기 */}
      <section>
        <h2 className="mb-4 text-sm font-semibold text-gray-500 uppercase tracking-wide">빠른 이동</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { to: '/admin/users', icon: '👥', title: '회원 관리', desc: '회원 목록 조회 및 역할(admin/user) 변경' },
            { to: '/admin/board', icon: '📋', title: '게시글 관리', desc: '전체 게시글 조회 및 부적절한 게시글 삭제' },
            { to: '/admin/inquiries', icon: '💬', title: '문의 관리', desc: '문의 내역 확인 및 답변 등록' },
          ].map((item) => (
            <Link key={item.to} to={item.to}
              className="flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 hover:border-primary/40 hover:shadow-md transition-all">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="font-semibold text-gray-900">{item.title}</p>
                <p className="mt-0.5 text-xs text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AdminDashboardPage;
