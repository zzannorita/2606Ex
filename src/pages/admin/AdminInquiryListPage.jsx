import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAllInquiries } from '../../services/inquiries';

function StatusBadge({ status }) {
  const isAnswered = status === 'answered';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isAnswered ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
      }`}
    >
      {isAnswered ? '답변완료' : '대기중'}
    </span>
  );
}

function AdminInquiryListPage() {
  const navigate = useNavigate();
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchAllInquiries()
      .then(setInquiries)
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all'
    ? inquiries
    : inquiries.filter((i) => i.status === filter);

  const pendingCount = inquiries.filter((i) => i.status === 'pending').length;

  if (loading) return <div className="py-20 text-center text-sm text-gray-400">불러오는 중...</div>;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 py-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">문의 관리</h1>
          {pendingCount > 0 && (
            <p className="mt-1 text-sm text-yellow-600">
              미답변 문의 <strong>{pendingCount}건</strong>이 있습니다.
            </p>
          )}
        </div>
        <div className="flex gap-2">
          {['all', 'pending', 'answered'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f === 'all' ? '전체' : f === 'pending' ? '대기중' : '답변완료'}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-200 py-16 text-center">
          <p className="text-sm text-gray-400">해당하는 문의가 없습니다.</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500">
              <tr>
                <th className="px-4 py-3 text-left font-medium">제목</th>
                <th className="px-4 py-3 text-left font-medium w-28">작성자</th>
                <th className="px-4 py-3 text-center font-medium w-24">상태</th>
                <th className="px-4 py-3 text-right font-medium w-28">등록일</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filtered.map((inq) => (
                <tr
                  key={inq.id}
                  onClick={() => navigate(`/admin/inquiries/${inq.id}`)}
                  className="cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-3 text-gray-800">{inq.title}</td>
                  <td className="px-4 py-3 text-gray-500">
                    <div>{inq.name}</div>
                    <div className="text-xs text-gray-400">{inq.email}</div>
                  </td>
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
    </div>
  );
}

export default AdminInquiryListPage;
