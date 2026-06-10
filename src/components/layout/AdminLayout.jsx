import { NavLink, Outlet } from 'react-router-dom';

const NAV = [
  { to: '/admin', label: '대시보드', end: true },
  { to: '/admin/users', label: '회원 관리' },
  { to: '/admin/board', label: '게시글 관리' },
  { to: '/admin/inquiries', label: '문의 관리' },
];

function AdminLayout() {
  return (
    <div className="mx-auto max-w-5xl py-8 px-4">
      <div className="mb-6 flex items-center gap-2">
        <span className="rounded bg-primary px-2 py-0.5 text-xs font-bold text-white">ADMIN</span>
        <h1 className="text-xl font-bold text-gray-900">관리자 페이지</h1>
      </div>

      {/* 서브 네비게이션 */}
      <nav className="mb-8 flex gap-1 rounded-lg border border-gray-200 bg-gray-50 p-1">
        {NAV.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex-1 rounded-md px-4 py-2 text-center text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <Outlet />
    </div>
  );
}

export default AdminLayout;
