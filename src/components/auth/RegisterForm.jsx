import { useState } from 'react';
import Button from '../common/Button';
import Input from '../common/Input';
import { signUp } from '../../services/auth';
import { checkNicknameAvailable } from '../../services/profiles';

function RegisterForm({ onSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [nickname, setNickname] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const next = {};
    const trimmedNickname = nickname.trim();
    const trimmedEmail = email.trim();

    if (!trimmedNickname) {
      next.nickname = '닉네임을 입력해주세요.';
    } else if (trimmedNickname.length < 2) {
      next.nickname = '닉네임은 2자 이상이어야 합니다.';
    } else if (trimmedNickname.length > 20) {
      next.nickname = '닉네임은 20자 이하여야 합니다.';
    }

    if (!trimmedEmail) {
      next.email = '이메일을 입력해주세요.';
    }

    if (!password) {
      next.password = '비밀번호를 입력해주세요.';
    } else if (password.length < 6) {
      next.password = '비밀번호는 6자 이상이어야 합니다.';
    }

    if (!passwordConfirm) {
      next.passwordConfirm = '비밀번호 확인을 입력해주세요.';
    } else if (password !== passwordConfirm) {
      next.passwordConfirm = '비밀번호가 일치하지 않습니다.';
    }

    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const fieldErrors = validate();
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const available = await checkNicknameAvailable(nickname.trim());
      if (!available) {
        setErrors({ nickname: '이미 사용 중인 닉네임입니다.' });
        return;
      }

      await signUp({ email: email.trim(), password, nickname: nickname.trim() });
      onSuccess?.();
    } catch (err) {
      if (err.message === 'User already registered' || err.message?.includes('already registered')) {
        setErrors({ email: '이미 가입된 이메일입니다.' });
      } else if (err.message?.toLowerCase().includes('rate limit')) {
        setErrors({ form: '잠시 후 다시 시도해 주세요. (요청 횟수 초과)' });
      } else {
        setErrors({ form: err.message });
      }
    } finally {
      setSubmitting(false);
    }
  }

  function handleNicknameChange(e) {
    setNickname(e.target.value);
    if (errors.nickname) setErrors((prev) => ({ ...prev, nickname: undefined }));
  }

  function handleEmailChange(e) {
    setEmail(e.target.value);
    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
  }

  function handlePasswordChange(e) {
    setPassword(e.target.value);
    if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
  }

  function handlePasswordConfirmChange(e) {
    setPasswordConfirm(e.target.value);
    if (errors.passwordConfirm) setErrors((prev) => ({ ...prev, passwordConfirm: undefined }));
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div>
        <Input
          id="nickname"
          type="text"
          label="닉네임"
          value={nickname}
          onChange={handleNicknameChange}
          required
          maxLength={20}
        />
        {errors.nickname && <p className="mt-1 text-sm text-red-500">{errors.nickname}</p>}
      </div>

      <div>
        <Input
          id="email"
          type="email"
          label="이메일"
          value={email}
          onChange={handleEmailChange}
          required
          autoComplete="email"
        />
        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
      </div>

      <div>
        <Input
          id="password"
          type="password"
          label="비밀번호"
          value={password}
          onChange={handlePasswordChange}
          required
          autoComplete="new-password"
        />
        {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password}</p>}
      </div>

      <div>
        <Input
          id="passwordConfirm"
          type="password"
          label="비밀번호 확인"
          value={passwordConfirm}
          onChange={handlePasswordConfirmChange}
          required
          autoComplete="new-password"
        />
        {errors.passwordConfirm && (
          <p className="mt-1 text-sm text-red-500">{errors.passwordConfirm}</p>
        )}
      </div>

      {errors.form && <p className="text-sm text-red-500">{errors.form}</p>}

      <Button type="submit" disabled={submitting} className="mt-2">
        {submitting ? '가입 중...' : '회원가입'}
      </Button>
    </form>
  );
}

export default RegisterForm;
