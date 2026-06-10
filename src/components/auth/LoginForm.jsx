import { useState } from 'react';
import Button from '../common/Button';
import Input from '../common/Input';
import { signIn } from '../../services/auth';

function LoginForm({ onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function toKoreanError(message) {
    if (message === 'Invalid login credentials') return '이메일 또는 비밀번호가 올바르지 않습니다.';
    if (message === 'Email not confirmed') return '이메일 인증이 완료되지 않았습니다. 받은 메일함을 확인해 주세요.';
    if (message?.toLowerCase().includes('rate limit')) return '잠시 후 다시 시도해 주세요. (요청 횟수 초과)';
    return message;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await signIn({ email: email.trim(), password });
      onSuccess?.();
    } catch (err) {
      setError(toKoreanError(err.message));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        id="email"
        type="email"
        label="이메일"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        autoComplete="email"
      />
      <Input
        id="password"
        type="password"
        label="비밀번호"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        autoComplete="current-password"
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
      <Button type="submit" disabled={submitting} className="mt-2">
        {submitting ? '로그인 중...' : '로그인'}
      </Button>
    </form>
  );
}

export default LoginForm;
