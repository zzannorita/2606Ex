import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/common/Button';
import { useAuth } from '../../hooks/useAuth';
import { answerInquiry, fetchInquiryForAdmin } from '../../services/inquiries';

function AdminInquiryDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [inquiry, setInquiry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [answer, setAnswer] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchInquiryForAdmin(id)
      .then((data) => {
        setInquiry(data);
        if (data.answer) setAnswer(data.answer);
      })
      .catch(() => navigate('/admin/inquiries'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  async function handleAnswer(e) {
    e.preventDefault();
    if (!answer.trim()) {
      setError('답변 내용을 입력해주세요.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const updated = await answerInquiry(id, { answer: answer.trim(), answeredBy: user.id });
      setInquiry(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <div className="py-20 text-center text-sm text-gray-400">불러오는 중...</div>;
  if (!inquiry) return null;

  const isAnswered = inquiry.status === 'answered';

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 py-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate('/admin/inquiries')}
          className="text-sm text-gray-400 hover:text-gray-600"
        >
          ← 목록
        </button>
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
            isAnswered ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
          }`}
        >
          {isAnswered ? '답변완료' : '대기중'}
        </span>
      </div>

      {/* 문의 본문 */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 flex flex-col gap-4">
        <h1 className="text-xl font-bold text-gray-900">{inquiry.title}</h1>
        <div className="flex gap-6 text-sm text-gray-500 border-b pb-4">
          <span>작성자: <strong className="text-gray-700">{inquiry.name}</strong></span>
          <span>이메일: <strong className="text-gray-700">{inquiry.email}</strong></span>
          <span>{new Date(inquiry.created_at).toLocaleDateString('ko-KR')}</span>
        </div>
        <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{inquiry.content}</p>
      </div>

      {/* 답변 영역 */}
      <div className="rounded-lg border border-gray-200 bg-white p-6 flex flex-col gap-4">
        <h2 className="font-semibold text-gray-900">
          {isAnswered ? '등록된 답변' : '답변 등록'}
        </h2>

        {isAnswered ? (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{inquiry.answer}</p>
            <p className="text-xs text-gray-400">
              답변일: {new Date(inquiry.answered_at).toLocaleDateString('ko-KR')}
            </p>
            <div className="border-t pt-3">
              <p className="text-xs text-gray-400 mb-2">답변 수정</p>
              <form onSubmit={handleAnswer} className="flex flex-col gap-3">
                <textarea
                  value={answer}
                  onChange={(e) => { setAnswer(e.target.value); setError(''); }}
                  rows={5}
                  className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
                />
                {error && <p className="text-sm text-red-500">{error}</p>}
                <div className="flex justify-end">
                  <Button type="submit" disabled={submitting}>
                    {submitting ? '저장 중...' : '답변 수정'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <form onSubmit={handleAnswer} className="flex flex-col gap-3">
            <textarea
              value={answer}
              onChange={(e) => { setAnswer(e.target.value); setError(''); }}
              rows={6}
              placeholder="답변 내용을 입력하세요."
              className="rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <div className="flex justify-end">
              <Button type="submit" disabled={submitting}>
                {submitting ? '등록 중...' : '답변 등록'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default AdminInquiryDetailPage;
