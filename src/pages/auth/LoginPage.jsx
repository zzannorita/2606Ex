import { Link, useLocation, useNavigate } from 'react-router-dom';
import LoginForm from '../../components/auth/LoginForm';

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname ?? '/board';

  return (
    <div className="mx-auto flex max-w-sm flex-col gap-6">
      <h1 className="text-2xl font-bold text-gray-900">로그인</h1>
      <LoginForm onSuccess={() => navigate(from, { replace: true })} />
      <p className="text-center text-sm text-gray-500">
        아직 계정이 없으신가요?{' '}
        <Link to="/register" className="font-medium text-primary hover:underline">
          회원가입
        </Link>
      </p>
    </div>
  );
}

export default LoginPage;
