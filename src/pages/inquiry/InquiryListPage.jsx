import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Button from '../../components/common/Button';
import { useAuth } from '../../hooks/useAuth';
import { fetchMyInquiries, fetchMyInquiry } from '../../services/inquiries';

function StatusBadge({ status }) {
  const isAnswered = status === 'answered';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isAnswered
          ? 'bg-green-100 text-green-700'
          : 'bg-yellow-100 text-yellow-700'
      }`}
    >
      {isAnswered ? '답변완료' : '대기중'}
    </span>
  );
}

function InquiryModal({ inquiry, onClose }) {
  if (!inquiry) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl flex flex-col gap-0 overflow-hidden">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="font-semibold text-gray-900">{inquiry.title}</h2>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">×</button>
        </div>
        <div className="px-6 py-4 flex flex-col gap-4">
          <div>
            <p className="text-xs text-gray-400 mb-1">문의 내용</p>
            <p className="text-sm text-gray-700 whitespace-pre-wrap">{inquiry.content}</p>
          </div>
          {inquiry.answer && (
            <div className="rounded-lg bg-blue-50 p-4">
              <p className="text-xs text-blue-500 font-medium mb-1">답변</p>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{inquiry.answer}</p>
              <p className="text-xs text-gray-400 mt-2">
                {new Date(inquiry.answered_at).toLocaleDateString('ko-KR')}
              </p>
            </div>
          )}
          {!inquiry.answer && (
            <p className="text-sm text-gray-400 text-center py-2">아직 답변이 등록되지 않았습니다.</p>
          )}
        </div>
        <div className="border-t px-6 py-4 flex justify-end">
          <Button type="button" onClick={onClose} className="bg-gray-100 text-gray-700 hover:bg-gray-200">
            닫기
          </Button>
        </div>
      </div>
    </div>
  );
}

function InquiryListPage() {
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  if (profile?.role === 'admin') {
    return <Navigate to="/admin/inquiries" replace />;
  }
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    fetchMyInquiries(user.id)
      .then(setInquiries)
      .finally(() => setLoading(false));
  }, [user]);

  async function handleRowClick(id) {
    setModalLoading(true);
    try {
      const data = await fetchMyInquiry(id);
      setSelected(data);
    } finally {
      setModalLoading(false);
    }
  }

  if (loading) return <div className="py-20 text-center text-sm text-gray-400">불러오는 중...</div>;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">내 문의</h1>
        <Button type="button" onClick={() => navigate('/inquiry')}>
          문의하기
        </Button>
      </div>

      {inquiries.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-200 py-16 text-center">
          <p className="text-sm text-gray-400">등록한 문의가 없습니다.</p>
          <button
            type="button"
            onClick={() => navigate('/inquiry')}
            className="mt-3 text-sm font-medium text-primary hover:underline"
          >
            첫 문의 등록하기
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">제목</th>
                <th className="px-4 py-3 text-center font-medium w-24">상태</th>
                <th className="px-4 py-3 text-right font-medium w-28">등록일</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {inquiries.map((inq) => (
                <tr
                  key={inq.id}
                  onClick={() => handleRowClick(inq.id)}
                  className="cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 text-gray-800">{inq.title}</td>
                  <td className="px-4 py-3 text-center">
                    <StatusBadge status={inq.status} />
                  </td>
                  <td className="px-4 py-3 text-right text-gray-400">
                    {new Date(inq.created_at).toLocaleDateString('ko-KR')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {modalLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20">
          <div className="rounded-lg bg-white px-6 py-4 text-sm text-gray-500 shadow-lg">불러오는 중...</div>
        </div>
      )}

      <InquiryModal inquiry={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export default InquiryListPage;
