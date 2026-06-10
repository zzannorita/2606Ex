import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { signOut } from '../../services/auth';

function Header() {
  const { session, profile } = useAuth();
  const navigate = useNavigate();
  const isAdmin = profile?.role === 'admin';

  async function handleLogout() {
    await signOut();
    navigate('/');
  }

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-[60px] max-w-5xl items-center justify-between px-4">
        <Link to="/" className="text-lg font-bold text-primary">
          이클립스
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link to="/board" className="text-gray-600 hover:text-primary">
            게시판
          </Link>
          {!isAdmin && (
            <Link to="/inquiry" className="text-gray-600 hover:text-primary">
              문의하기
            </Link>
          )}
          {session ? (
            <>
              {isAdmin && (
                <Link to="/admin" className="font-medium text-primary hover:underline">
                  관리자
                </Link>
              )}
              <Link to="/mypage" className="text-gray-600 hover:text-primary">
                {profile?.nickname ?? '마이페이지'}
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="text-gray-600 hover:text-primary"
              >
                로그아웃
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-600 hover:text-primary">
                로그인
              </Link>
              <Link to="/register" className="text-gray-600 hover:text-primary">
                회원가입
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Header;
