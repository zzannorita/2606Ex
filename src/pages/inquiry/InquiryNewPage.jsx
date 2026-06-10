import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { useAuth } from '../../hooks/useAuth';
import { submitInquiry } from '../../services/inquiries';

function InquiryNewPage() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  if (profile?.role === 'admin') {
    return <Navigate to="/admin/inquiries" replace />;
  }

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const isLoggedIn = !!user;
  const displayName = profile?.nickname ?? '';
  const displayEmail = user?.email ?? '';

  function validate() {
    const next = {};
    if (!isLoggedIn && !name.trim()) next.name = '이름을 입력해주세요.';
    if (!isLoggedIn && !email.trim()) next.email = '이메일을 입력해주세요.';
    if (!title.trim()) next.title = '제목을 입력해주세요.';
    if (!content.trim()) next.content = '내용을 입력해주세요.';
    return next;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const fieldErrors = validate();
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      await submitInquiry({
        userId: user?.id ?? null,
        name: isLoggedIn ? displayName : name.trim(),
        email: isLoggedIn ? displayEmail : email.trim(),
        title: title.trim(),
        content: content.trim(),
      });
      setDone(true);
    } catch (err) {
      setErrors({ form: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 py-16 text-center">
        <div className="text-4xl">✓</div>
        <h1 className="text-2xl font-bold text-gray-900">문의가 접수되었습니다</h1>
        <p className="text-sm text-gray-500">
          담당자 확인 후 빠르게 답변드리겠습니다.
        </p>
        <div className="flex gap-3 mt-2">
          {isLoggedIn && (
            <Button type="button" onClick={() => navigate('/inquiries')}>
              내 문의 보기
            </Button>
          )}
          <Button type="button" onClick={() => navigate('/')} className="bg-gray-100 text-gray-700 hover:bg-gray-200">
            홈으로
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-lg flex-col gap-6 py-8">
      <h1 className="text-2xl font-bold text-gray-900">온라인 문의</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        {isLoggedIn ? (
          <div className="flex gap-4">
            <div className="flex-1 flex flex-col gap-1">
              <p className="text-sm font-medium text-gray-700">이름</p>
              <p className="h-11 flex items-center rounded-md border border-gray-200 bg-gray-50 px-3 text-sm text-gray-500">
                {displayName}
              </p>
            </div>
            <div className="flex-1 flex flex-col gap-1">
              <p className="text-sm font-medium text-gray-700">이메일</p>
              <p className="h-11 flex items-center rounded-md border border-gray-200 bg-gray-50 px-3 text-sm text-gray-500">
                {displayEmail}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex gap-4">
            <div className="flex-1">
              <Input
                id="name"
                label="이름"
                value={name}
                onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: undefined })); }}
                required
              />
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
            </div>
            <div className="flex-1">
              <Input
                id="email"
                type="email"
                label="이메일"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })); }}
                required
              />
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
            </div>
          </div>
        )}

        <div>
          <Input
            id="title"
            label="제목"
            value={title}
            onChange={(e) => { setTitle(e.target.value); setErrors((p) => ({ ...p, title: undefined })); }}
            required
            maxLength={100}
          />
          {errors.title && <p className="mt-1 text-sm text-red-500">{errors.title}</p>}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="content" className="text-sm font-medium text-gray-700">
            내용 <span className="text-red-400">*</span>
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => { setContent(e.target.value); setErrors((p) => ({ ...p, content: undefined })); }}
            rows={6}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
            placeholder="문의 내용을 입력해주세요."
          />
          {errors.content && <p className="mt-1 text-sm text-red-500">{errors.content}</p>}
        </div>

        {errors.form && <p className="text-sm text-red-500">{errors.form}</p>}

        <div className="flex justify-end">
          <Button type="submit" disabled={submitting}>
            {submitting ? '제출 중...' : '문의 제출'}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default InquiryNewPage;
