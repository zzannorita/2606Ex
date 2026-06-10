import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import RegisterForm from '../../components/auth/RegisterForm';

function RegisterPage() {
  const navigate = useNavigate();
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="mx-auto flex max-w-sm flex-col items-center gap-4 text-center">
        <h1 className="text-2xl font-bold text-gray-900">회원가입 완료</h1>
        <p className="text-sm text-gray-600">
          가입이 완료되었습니다. 이메일 인증이 필요한 경우 받은 메일함을 확인해 주세요.
        </p>
        <button
          type="button"
          onClick={() => navigate('/login')}
          className="font-medium text-primary hover:underline"
        >
          로그인 페이지로 이동
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-sm flex-col gap-6">
      <h1 className="text-2xl font-bold text-gray-900">회원가입</h1>
      <RegisterForm onSuccess={() => setDone(true)} />
      <p className="text-center text-sm text-gray-500">
        이미 계정이 있으신가요?{' '}
        <Link to="/login" className="font-medium text-primary hover:underline">
          로그인
        </Link>
      </p>
    </div>
  );
}

export default RegisterPage;
